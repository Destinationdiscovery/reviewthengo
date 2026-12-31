// src/lib/claim-pack/docx.ts
var CRC_TABLE = (() => {
  const table = [];
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 3988292384 ^ c >>> 1 : c >>> 1;
    table.push(c >>> 0);
  }
  return table;
})();
function crc32(bytes) {
  let crc = 4294967295;
  for (const byte of bytes) {
    crc = CRC_TABLE[(crc ^ byte) & 255] ^ crc >>> 8;
  }
  return (crc ^ 4294967295) >>> 0;
}
function zipStored(entries) {
  const encoder = new TextEncoder();
  const chunks = [];
  const central = [];
  let offset = 0;
  const u16 = (value) => new Uint8Array([value & 255, value >>> 8 & 255]);
  const u32 = (value) => new Uint8Array([
    value & 255,
    value >>> 8 & 255,
    value >>> 16 & 255,
    value >>> 24 & 255
  ]);
  const concat = (parts) => {
    const total = parts.reduce((sum, part) => sum + part.length, 0);
    const out = new Uint8Array(total);
    let at = 0;
    for (const part of parts) {
      out.set(part, at);
      at += part.length;
    }
    return out;
  };
  for (const entry of entries) {
    const nameBytes = encoder.encode(entry.name);
    const crc = crc32(entry.data);
    const local = concat([
      u32(67324752),
      // local file header signature
      u16(20),
      // version needed
      u16(2048),
      // UTF-8 file names
      u16(0),
      // stored, no compression
      u16(0),
      u16(0),
      // mod time, mod date
      u32(crc),
      u32(entry.data.length),
      u32(entry.data.length),
      u16(nameBytes.length),
      u16(0),
      // extra field length
      nameBytes
    ]);
    chunks.push(local, entry.data);
    central.push(
      concat([
        u32(33639248),
        // central directory signature
        u16(20),
        u16(20),
        u16(2048),
        u16(0),
        u16(0),
        u16(0),
        u32(crc),
        u32(entry.data.length),
        u32(entry.data.length),
        u16(nameBytes.length),
        u16(0),
        u16(0),
        u16(0),
        u16(0),
        // extra, comment, disk, internal attrs
        u32(0),
        // external attrs
        u32(offset),
        nameBytes
      ])
    );
    offset += local.length + entry.data.length;
  }
  const centralBytes = concat(central);
  const end = concat([
    u32(101010256),
    // end of central directory signature
    u16(0),
    u16(0),
    u16(entries.length),
    u16(entries.length),
    u32(centralBytes.length),
    u32(offset),
    u16(0)
    // comment length
  ]);
  return concat([...chunks, centralBytes, end]);
}
function escapeXml(text2) {
  return text2.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function paragraphXml(text2, style) {
  const styleXml = style ? `<w:pPr><w:pStyle w:val="${style}"/></w:pPr>` : "";
  return `<w:p>${styleXml}<w:r><w:t xml:space="preserve">${escapeXml(text2)}</w:t></w:r></w:p>`;
}
function blockXml(block) {
  switch (block.kind) {
    case "heading":
      return paragraphXml(
        block.text,
        block.level === 1 ? "Heading1" : "Heading2"
      );
    case "paragraph":
      return paragraphXml(block.text);
    case "bullets":
      return block.items.map((item) => paragraphXml(`\u2022 ${item}`, "ListBullet")).join("");
    case "checklist":
      return block.items.map((item) => paragraphXml(`[ ] ${item}`)).join("");
  }
}
var CONTENT_TYPES = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/><Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/></Types>`;
var RELS = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/></Relationships>`;
var DOCUMENT_RELS = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`;
var STYLES = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:pPr><w:spacing w:after="160" w:line="300" w:lineRule="auto"/></w:pPr><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri"/><w:sz w:val="22"/></w:rPr></w:style><w:style w:type="paragraph" w:styleId="Heading1"><w:name w:val="heading 1"/><w:basedOn w:val="Normal"/><w:pPr><w:spacing w:before="240" w:after="160"/><w:outlineLvl w:val="0"/></w:pPr><w:rPr><w:b/><w:sz w:val="34"/></w:rPr></w:style><w:style w:type="paragraph" w:styleId="Heading2"><w:name w:val="heading 2"/><w:basedOn w:val="Normal"/><w:pPr><w:spacing w:before="240" w:after="120"/><w:outlineLvl w:val="1"/></w:pPr><w:rPr><w:b/><w:sz w:val="26"/></w:rPr></w:style><w:style w:type="paragraph" w:styleId="ListBullet"><w:name w:val="List Bullet"/><w:basedOn w:val="Normal"/><w:pPr><w:ind w:left="360" w:hanging="180"/></w:pPr></w:style></w:styles>`;
function renderDocx(documents, title) {
  const encoder = new TextEncoder();
  const body = documents.map((doc, index) => {
    const pageBreak = index > 0 ? `<w:p><w:r><w:br w:type="page"/></w:r></w:p>` : "";
    return pageBreak + doc.blocks.map(blockXml).join("");
  }).join("");
  const documentXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>${body}<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1134"/></w:sectPr></w:body></w:document>`;
  const coreXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/"><dc:title>${escapeXml(title)}</dc:title><dc:creator>ReviewThenGo</dc:creator></cp:coreProperties>`;
  return zipStored([
    { name: "[Content_Types].xml", data: encoder.encode(CONTENT_TYPES) },
    { name: "_rels/.rels", data: encoder.encode(RELS) },
    { name: "word/document.xml", data: encoder.encode(documentXml) },
    {
      name: "word/_rels/document.xml.rels",
      data: encoder.encode(DOCUMENT_RELS)
    },
    { name: "word/styles.xml", data: encoder.encode(STYLES) },
    { name: "docProps/core.xml", data: encoder.encode(coreXml) }
  ]);
}

// src/lib/checker.ts
var DISCLAIMER_LINE = "General information only, not legal advice. The airline decides your claim.";
var RULE_NAME = {
  ca: "Canada Air Passenger Protection Regulations (APPR)",
  eu: "EU Regulation 261/2004 (EU261)",
  uk: "UK Regulation 261/2004 as retained in UK law (UK261)",
  us: "US Department of Transportation (DOT) Automatic Refund Rule"
};
function formatDate(iso) {
  const d = /* @__PURE__ */ new Date(`${iso}T12:00:00`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-CA", {
    year: "numeric",
    month: "long",
    day: "numeric"
  });
}
function addYears(iso, years) {
  const d = /* @__PURE__ */ new Date(`${iso}T12:00:00`);
  d.setFullYear(d.getFullYear() + years);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}
function isPast(iso, today) {
  return iso < today;
}
function todayIso() {
  const d = /* @__PURE__ */ new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}
function eligibleResult(input, amount, deadline, condition, nextStep, amountValue = null, amountCurrency = null) {
  return {
    eligible: true,
    headline: "You may be eligible",
    sentence: `Based on the information you entered, you may be eligible for ${amount}, with a deadline of ${deadline} to submit.`,
    rule: RULE_NAME[input.country],
    condition,
    deadline,
    nextStep,
    pack: input.country,
    amountValue,
    amountCurrency
  };
}
function notEligibleResult(input, reason, nextStep) {
  return {
    eligible: false,
    headline: "Sorry, it appears you are not eligible",
    sentence: `Sorry, it appears you are not eligible based on the information you entered. Reason: ${reason}`,
    rule: RULE_NAME[input.country],
    condition: reason,
    deadline: "No deadline applies if you do not appear to be eligible.",
    nextStep,
    pack: input.country,
    amountValue: null,
    amountCurrency: null
  };
}
function unclearResult(input, missing, deadline, missingField = null) {
  const conditional = conditionalAmountFor(input);
  return {
    eligible: "unclear",
    headline: "Need more information",
    sentence: "We cannot tell yet if you may be eligible based on the information you entered.",
    rule: RULE_NAME[input.country],
    condition: `What we still need: ${missing}`,
    deadline,
    nextStep: "Add the missing information and run the checker again.",
    pack: input.country,
    amountValue: null,
    amountCurrency: null,
    conditionalAmount: conditional,
    missingField
  };
}
function conditionalAmountFor(input) {
  if (input.country === "ca") {
    if (input.issue !== "bumped" && input.notice === "over14") return null;
    if (input.issue === "bumped") {
      return input.delay === "unsure" || input.delay === "notravel" ? "$900 to $2,400, depending on how late you arrived" : CA_DENIED[input.delay];
    }
    if (input.acceptedRebooking === false || input.delay === "notravel") {
      return input.size === "large" ? "$400 (large airline)" : input.size === "small" ? "$125 (small airline)" : "$400 for a large airline, $125 for a small airline";
    }
    if (input.delay === "under3") return null;
    if (input.delay === "unsure") {
      return input.size === "large" ? "$400 to $1,000 (large airline), depending on how late you arrived" : input.size === "small" ? "$125 to $500 (small airline), depending on how late you arrived" : "$125 to $1,000, depending on airline size and how late you arrived";
    }
    const [large, small] = CA_AMOUNTS[input.delay];
    return input.size === "large" ? `${large} (large airline)` : input.size === "small" ? `${small} (small airline)` : `${large} for a large airline, ${small} for a small airline`;
  }
  if (input.country === "eu" || input.country === "uk") {
    if (input.issue === "cancel" && input.notice === "over14") return null;
    if (input.issue === "delay" && input.delay === "under3") return null;
    const amounts = input.country === "eu" ? EU_AMOUNTS : UK_AMOUNTS;
    if (input.distance === "unsure") {
      return input.country === "eu" ? "250 to 600 euros, depending on flight distance" : "220 to 520 pounds, depending on flight distance";
    }
    if (input.country === "eu" && input.distance === "long") {
      if (input.intraRegion === true) return "400 euros";
      if (input.intraRegion === null || input.intraRegion === void 0)
        return "400 euros if both airports were inside the EU, otherwise 600 euros (300 euros if you arrived 3 to 4 hours late)";
      if (input.delay === "3to4" || input.delay === "3to6") return "300 euros";
      if (input.delay === "unsure")
        return "300 euros if you arrived 3 to 4 hours late, 600 euros if later";
    }
    if (input.country === "uk" && input.distance === "long") {
      if (input.delay === "3to4" || input.delay === "3to6") return "260 pounds";
      if (input.delay === "unsure")
        return "260 pounds if you arrived 3 to 4 hours late, 520 pounds if later";
    }
    return amounts[input.distance];
  }
  if (input.issue === "bumped")
    return "200% of your one-way fare, up to $1,075, or 400% up to $2,150, depending on the flight and how late substitute transport got you there";
  if (input.issue === "cancel") {
    const price = input.ticketPrice.trim();
    return price ? `a refund of $${price}` : "a refund of the price of the unused part of your ticket";
  }
  return null;
}
var CA_AMOUNTS = {
  "3to4": ["$400", "$125"],
  "4to6": ["$400", "$125"],
  "3to6": ["$400", "$125"],
  "6to9": ["$700", "$250"],
  "9plus": ["$1,000", "$500"]
};
var CA_AMOUNTS_NUM = {
  "3to4": [400, 125],
  "4to6": [400, 125],
  "3to6": [400, 125],
  "6to9": [700, 250],
  "9plus": [1e3, 500]
};
var CA_DENIED = {
  under3: "$900",
  "3to4": "$900",
  "4to6": "$900",
  "3to6": "$900",
  "6to9": "$1,800",
  "9plus": "$2,400"
};
var CA_DENIED_NUM = {
  under3: 900,
  "3to4": 900,
  "4to6": 900,
  "3to6": 900,
  "6to9": 1800,
  "9plus": 2400
};
var EU_AMOUNTS = {
  short: "250 euros",
  medium: "400 euros",
  long: "600 euros"
};
var EU_AMOUNTS_NUM = {
  short: 250,
  medium: 400,
  long: 600
};
var UK_AMOUNTS = {
  short: "220 pounds",
  medium: "350 pounds",
  long: "520 pounds"
};
var UK_AMOUNTS_NUM = {
  short: 220,
  medium: 350,
  long: 520
};
function canada(input, today) {
  const deadlineDate = addYears(input.flightDate, 1);
  const deadline = `${formatDate(deadlineDate)} (1 year from your flight date, the airline has 30 days to reply)`;
  const nextStep = "Send a written claim to the airline that operated your flight. Read the free guide to file it yourself.";
  const rerun = "Check your arrival time and the reason the airline gave. If that information changes, run the checker again.";
  if (isPast(deadlineDate, today)) {
    return notEligibleResult(
      input,
      `The 1 year deadline to claim passed on ${formatDate(deadlineDate)}.`,
      rerun
    );
  }
  if (input.issue !== "bumped" && input.delay === "under3" && input.acceptedRebooking !== false) {
    return notEligibleResult(input, "Your flight arrived less than 3 hours late.", rerun);
  }
  if (input.cause === "outside" || input.cause === "safety") {
    return notEligibleResult(
      input,
      input.cause === "outside" ? "The cause was outside the airline's control, such as weather. APPR compensation is not payable for that category, although rebooking, care, or a refund may still apply." : "The cause was within the airline's control but required for safety. APPR compensation is not payable for that category, although rebooking and care may still apply.",
      rerun
    );
  }
  if (input.cause === "unsure" || input.cause === void 0) {
    return unclearResult(
      input,
      "The APPR cause category the airline gave: within its control, within its control but required for safety, or outside its control such as weather. Compensation depends on that category.",
      deadline,
      "cause"
    );
  }
  if (input.delay === "unsure" && input.acceptedRebooking !== false && !(input.issue !== "bumped" && input.notice === "over14")) {
    return unclearResult(
      input,
      "How late you arrived at your final destination. APPR compensation starts at 3 hours late, and the amount depends on the delay band.",
      deadline,
      "delay"
    );
  }
  if (input.issue === "bumped") {
    return eligibleResult(
      input,
      CA_DENIED[input.delay],
      deadline,
      "You were denied boarding, you checked in on time, and the airline could not get you to your destination on time.",
      nextStep,
      CA_DENIED_NUM[input.delay],
      "CAD"
    );
  }
  if (input.notice === "over14") {
    return notEligibleResult(input, "You were informed more than 14 days before departure, so APPR inconvenience compensation is not payable. Rebooking or a refund may still apply.", rerun);
  }
  if (input.notice === "unsure" || input.notice === void 0) {
    return unclearResult(input, "When the airline informed you of the delay or cancellation. APPR compensation requires notice 14 days or less before departure, so exactly 14 days still counts.", deadline, "notice");
  }
  if (input.acceptedRebooking === false || input.delay === "notravel") {
    const flat = input.size === "small" ? "$125 (small airline)" : input.size === "large" ? "$400 (large airline)" : "$400 for a large airline, $125 for a small airline";
    return eligibleResult(input, flat, deadline, "The disruption was within the airline's control and not required for safety, you were informed 14 days or less before departure, and you chose a refund instead of rebooking. APPR sets this flat minimum instead of the arrival delay band.", nextStep, input.size === "large" ? 400 : input.size === "small" ? 125 : null, input.size === "unsure" ? null : "CAD");
  }
  if (input.delay === "under3") {
    return notEligibleResult(
      input,
      "Your flight arrived less than 3 hours late.",
      rerun
    );
  }
  const [large, small] = CA_AMOUNTS[input.delay];
  const [largeNum, smallNum] = CA_AMOUNTS_NUM[input.delay];
  const amount = input.size === "large" ? `${large} (large airline)` : input.size === "small" ? `${small} (small airline)` : `${large} for a large airline, ${small} for a small airline`;
  const amountValue = input.size === "large" ? largeNum : input.size === "small" ? smallNum : null;
  return eligibleResult(
    input,
    amount,
    deadline,
    "Your flight was 3 hours or more late at your final destination, and the delay or cancellation was within the airline's control and not needed for safety.",
    nextStep,
    amountValue,
    amountValue === null ? null : "CAD"
  );
}
function europe(input, today) {
  const safestDate = addYears(input.flightDate, 2);
  const deadline = isPast(safestDate, today) ? `${formatDate(safestDate)} was the safest earliest date (2 years from your flight date, the earliest national limit in the usual 2 to 6 year range) and it has passed, so file with the airline immediately in case your country allows longer; the 9 month request rule from October 23, 2027 does not mean you should wait and does not extend any deadline` : `${formatDate(safestDate)} (the safest earliest date: 2 years from your flight date, the earliest national limit in the usual 2 to 6 year range, so act by then even if your country may allow longer; file with the airline now, and the 9 month request rule from October 23, 2027 does not mean you should wait and does not extend this date)`;
  const nextStep = "Send a written claim to the airline. Read the free guide to file it yourself.";
  const rerun = "Check your arrival time, notice period, and the reason the airline gave. If that information changes, run the checker again.";
  if (input.issue === "cancel" && input.notice === "over14") {
    return notEligibleResult(
      input,
      "You were told 14 days or more before the cancellation.",
      rerun
    );
  }
  if (input.issue === "delay" && input.delay === "under3") {
    return notEligibleResult(
      input,
      "Your flight arrived less than 3 hours late.",
      rerun
    );
  }
  if (input.issue === "cancel" && input.reroute === "exception") {
    return notEligibleResult(input, "The rerouting offered met the EU261 timing exception for the notice you were given, so cancellation compensation is generally not payable. Care, rebooking, or a refund may still apply.", rerun);
  }
  if (input.issue === "cancel" && input.notice !== "over14" && (input.reroute === "unsure" || input.reroute === void 0)) {
    return unclearResult(input, "Whether any rerouting departed and arrived inside the EU261 exception times for your notice period. That timing can remove cancellation compensation.", deadline, "reroute");
  }
  if (input.distance === "unsure") {
    return unclearResult(input, "Your flight distance: up to 1,500 km, 1,500 to 3,500 km, or over 3,500 km. The EU261 amount depends on distance.", deadline, "distance");
  }
  if (input.delay === "unsure" && (input.issue === "delay" || input.distance === "long")) {
    return unclearResult(input, "How late you arrived at your final destination. EU261 compensation starts at 3 hours late, and on a flight over 3,500 km the amount depends on whether you arrived 3 to 4 hours late or later.", deadline, "delay");
  }
  if (input.distance === "long" && (input.intraRegion === null || input.intraRegion === void 0)) {
    return unclearResult(input, "Whether both airports were inside the EU. A flight over 3,500 km wholly inside the EU pays 400 euros, not 600.", deadline, "intraRegion");
  }
  const intraLong = input.distance === "long" && input.intraRegion === true;
  const halfPay = !intraLong && input.distance === "long" && (input.delay === "3to4" || input.delay === "3to6");
  const amount = intraLong ? "400 euros" : halfPay ? "300 euros" : EU_AMOUNTS[input.distance];
  const amountValue = intraLong ? 400 : halfPay ? 300 : EU_AMOUNTS_NUM[input.distance];
  return eligibleResult(
    input,
    amount,
    deadline,
    "You arrived 3 hours or more late at your final destination, or your flight was cancelled with less than 14 days notice, or you were denied boarding, and it was not caused by an extraordinary circumstance such as severe weather or an air traffic control strike.",
    nextStep,
    amountValue,
    "EUR"
  );
}
function uk(input, today) {
  const deadlineDate = addYears(input.flightDate, 6);
  const deadline = `file with the airline as soon as possible; ${formatDate(deadlineDate)} is only the 6 year court limit in England, Wales, and Northern Ireland (5 years in Scotland), not an airline filing deadline`;
  const nextStep = "Send a written claim to the airline. If it refuses or does not reply within 8 weeks, use its dispute scheme or contact the Civil Aviation Authority. Read the free guide to file it yourself.";
  const rerun = "Check your arrival time, notice period, and the reason the airline gave. If that information changes, run the checker again.";
  if (isPast(deadlineDate, today)) {
    return notEligibleResult(
      input,
      `The 6 year deadline to claim passed on ${formatDate(deadlineDate)}.`,
      rerun
    );
  }
  if (input.issue === "cancel" && input.notice === "over14") {
    return notEligibleResult(
      input,
      "You were told 14 days or more before the cancellation.",
      rerun
    );
  }
  if (input.issue === "delay" && input.delay === "under3") {
    return notEligibleResult(
      input,
      "Your flight arrived less than 3 hours late.",
      rerun
    );
  }
  if (input.issue === "cancel" && input.reroute === "exception") {
    return notEligibleResult(input, "The rerouting offered met the UK261 timing exception for the notice you were given, so cancellation compensation is generally not payable. Care, rebooking, or a refund may still apply.", rerun);
  }
  if (input.issue === "cancel" && input.notice !== "over14" && (input.reroute === "unsure" || input.reroute === void 0)) {
    return unclearResult(input, "Whether any rerouting departed and arrived inside the UK261 exception times for your notice period. That timing can remove cancellation compensation.", deadline, "reroute");
  }
  if (input.distance === "unsure") {
    return unclearResult(input, "Your flight distance: up to 1,500 km, 1,500 to 3,500 km, or over 3,500 km. The UK261 amount depends on distance.", deadline, "distance");
  }
  if (input.delay === "unsure" && (input.issue === "delay" || input.distance === "long")) {
    return unclearResult(input, "How late you arrived at your final destination. UK261 compensation starts at 3 hours late, and on a flight over 3,500 km the amount depends on whether you arrived 3 to 4 hours late or later.", deadline, "delay");
  }
  const halfPay = input.distance === "long" && (input.delay === "3to4" || input.delay === "3to6");
  const amount = halfPay ? "260 pounds" : UK_AMOUNTS[input.distance];
  const amountValue = halfPay ? 260 : UK_AMOUNTS_NUM[input.distance];
  return eligibleResult(
    input,
    amount,
    deadline,
    "You arrived 3 hours or more late at your final destination, or your flight was cancelled with less than 14 days notice, or you were denied boarding, and it was not caused by an extraordinary circumstance such as severe weather or an air traffic control strike.",
    nextStep,
    amountValue,
    "GBP"
  );
}
function usa(input) {
  const rerun = "Check whether you accepted a rebooking or voucher, and how big the change was. If that information changes, run the checker again.";
  const refundDeadline = "no claim deadline, the refund is automatic and due within 7 business days if you paid by card, and within 20 calendar days if you paid another way";
  if (input.issue === "bumped") {
    if (!input.usTrip || input.usTrip === "unsure" || !input.deniedDelay || input.deniedDelay === "unsure") {
      return unclearResult(input, "Whether the flight was domestic or international, and how late substitute transport got you there: under 1 hour, 1 to 2, 2 to 4, or over 4 hours. DOT denied boarding pay depends on both.", "no separate submit deadline, the airline must pay denied boarding compensation at the airport", "usTrip");
    }
    if (input.deniedDelay === "under1") {
      return notEligibleResult(input, "Substitute transport got you there under 1 hour late, so DOT denied boarding compensation is not payable.", rerun);
    }
    const fourHundred = input.usTrip === "domestic" ? input.deniedDelay !== "1to2" : input.deniedDelay === "4plus";
    const amount2 = fourHundred ? "400% of your one-way fare, up to $2,150" : "200% of your one-way fare, up to $1,075";
    return eligibleResult(
      input,
      amount2,
      "no separate submit deadline, the airline must pay denied boarding compensation at the airport",
      "You were involuntarily denied boarding on an oversold flight leaving the USA, and you checked in on time.",
      "Ask the airline in writing for the denied boarding compensation and the written statement of your rights. Read the free guide to file it yourself."
    );
  }
  if (input.issue === "delay") {
    return notEligibleResult(
      input,
      "The USA has no fixed delay payment. You may be eligible for a refund only if the flight was cancelled or significantly changed and you chose not to travel.",
      rerun
    );
  }
  if (input.acceptedRebooking === null) {
    return unclearResult(
      input,
      "Whether you accepted a rebooking, credit, or voucher, and the price of the unused part of your ticket.",
      refundDeadline,
      "acceptedRebooking"
    );
  }
  if (input.acceptedRebooking) {
    return notEligibleResult(
      input,
      "You accepted the rebooking, credit, or voucher.",
      rerun
    );
  }
  const price = input.ticketPrice.trim();
  const amount = price ? `a refund of $${price}` : "a refund of the price of the unused part of your ticket";
  return eligibleResult(
    input,
    amount,
    refundDeadline,
    "Your flight was cancelled for any reason, or it was changed by a lot, and you chose not to travel and did not accept a rebooking, credit, or voucher. A big change means 3 hours or more early or late on a domestic flight, 6 hours or more on an international flight, a different airport, an added connection, or a downgrade.",
    "Tell the airline in writing that you do not accept the rebooking or voucher and want a refund to your original payment method. Read the free guide to file it yourself."
  );
}
function checkFlight(input, today = todayIso()) {
  if (!input.flightDate) {
    const deadline = input.country === "ca" ? "If you may be eligible, claim with the airline within 1 year of your flight date. Do not wait." : input.country === "uk" ? "If you may be eligible, you have 6 years in England, Wales, and Northern Ireland, and 5 years in Scotland. Do not wait." : input.country === "eu" ? "If you may be eligible, act within 2 years of your flight date to be safe: that is the earliest national limit in the usual 2 to 6 year range. The 9 month request rule from October 23, 2027 does not mean you should wait and does not extend your deadline. Do not wait." : "If you may be eligible, the refund is automatic and due within 7 business days by card, or 20 calendar days by another payment method. Do not wait.";
    return unclearResult(
      input,
      "Your flight date, so we can work out the deadline.",
      deadline,
      "flightDate"
    );
  }
  switch (input.country) {
    case "ca":
      return canada(input, today);
    case "eu":
      return europe(input, today);
    case "uk":
      return uk(input, today);
    case "us":
      return usa(input);
  }
}

// src/lib/claim-pack/airlines.ts
var AIRLINE_DIRECTORY_CHECKED = "December 20, 2026";
var AIRLINE_CLAIM_ROUTES = [
  // Canada and USA
  { name: "Air Canada", code: "AC", aliases: ["aircanada"], url: "https://www.aircanada.com/pa/en/aco/home/fly/flight-information/flight-disruptions.html", note: "Flight disruptions page: check eligibility and submit a claim for long delays, cancellations and denied boarding.", postal: "Air Canada - Customer Relations, P.O. Box 64239, RPO Thorncliffe, Calgary, AB, Canada T2K 6J7" },
  { name: "WestJet", code: "WS", aliases: ["west jet"], url: "https://www.westjet.com/en-ca/interruptions", note: "Flight interruptions and passenger rights hub: submit a claim for delayed or cancelled flights, and expense reimbursement." },
  { name: "Porter Airlines", code: "PD", aliases: ["porter"], url: "https://www.flyporter.com/en-ca/customer-service/help-contact/claims", note: "Compensation and reimbursement: check eligibility and submit a claim for delay compensation, expenses or a refund.", postal: "Customer Relations, Porter Airlines Inc., Billy Bishop Toronto City Airport, Toronto, Ontario, Canada M5V 1A1" },
  { name: "Air Transat", code: "TS", aliases: ["transat"], url: "https://www.airtransat.com/en-US/forms/claim-for-flight-delay", note: "Claim for flight disruption form." },
  { name: "American Airlines", code: "AA", aliases: ["american"], url: "https://www.aa.com/web/i18n/customer-service/contact-american/customer-relations.html?locale=en_FR", note: "Customer Relations form for past travel concerns and claims." },
  { name: "Delta Air Lines", code: "DL", aliases: ["delta"], url: "https://www.delta.com/us/en/need-help/overview", note: "Help Center: use the Comment and Complaint form for post-travel complaints and compensation claims." },
  { name: "United Airlines", code: "UA", aliases: ["united"], url: "https://www.united.com/en/US/customer-care", note: "United Customer Care form for a recent trip complaint or claim." },
  { name: "Southwest Airlines", code: "WN", aliases: ["southwest"], url: "https://support.southwest.com/helpcenter/request-reimbursement-or-voucher", note: "Request reimbursement or voucher for controllable cancellations, long delays and expenses.", postal: "Southwest Airlines, P.O. Box 36647-1CR, Dallas, Texas 75235, USA" },
  { name: "JetBlue", code: "B6", aliases: ["jet blue"], url: "https://www.jetblue.com/customer-assurance/customer-service-plan", note: "Customer Service Plan page with flight disruption compensation and Canada APPR / Europe EC261 claim links." },
  { name: "Alaska Airlines", code: "AS", aliases: ["alaska"], url: "https://www.alaskaair.com/feedback/general-comments", note: "Guest feedback and comments form; choose the complaint or refund category and upload documents.", postal: "Alaska Airlines Customer Care, P.O. Box 68900 - SEAGT, Seattle, WA 98168-0900, USA" },
  // UK and Ireland
  { name: "British Airways", code: "BA", aliases: ["british airways", "ba"], url: "https://www.britishairways.com/travel/feedbackclaims/public/en_gb/case?caseType=eu261-cancelled-compensation", note: "Feedback and Claims Portal for EU261 / UK261 compensation; start with your booking reference.", postal: "British Airways, Customer Relations (S506), PO Box 1126, Uxbridge, UB8 9XS, United Kingdom" },
  { name: "Virgin Atlantic", code: "VS", aliases: ["virgin"], url: "https://help.virginatlantic.com/content/dam/documents/Compensation_booklet_FEB2025.pdf", note: "Official compensation and assistance booklet; it directs you to Virgin Atlantic's online compensation claim form." },
  { name: "Ryanair", code: "FR", aliases: [], url: "https://help.ryanair.com/hc/en-ie/sections/12488602662545", note: "EU261 passenger rights help section, linking to the compensation and expenses forms." },
  { name: "easyJet", code: "U2", aliases: ["easy jet"], url: "https://www.easyjet.com/claim/en/eu261", note: "Compensation claims portal for delayed or cancelled flights and denied boarding." },
  { name: "Aer Lingus", code: "EI", aliases: [], url: "https://www.aerlingus.com/app/support/forms/flight-disruption-compensation-form", note: "Flight disruption compensation claim form for cancellations and delays over 3 hours on arrival." },
  { name: "Norwegian", code: "DY", aliases: ["norwegian air"], url: "https://www.norwegian.com/en/help-contact/claims/", note: "Claims hub: choose delay or cancellation, then submit and track your claim." },
  { name: "Wizz Air", code: "W6", aliases: ["wizz"], url: "https://www.wizzair.com/en-gb/information-and-services/compliments-and-complaints", note: "Compliments and complaints page leading to the claim form; sign-in may be required." },
  { name: "Jet2", code: "LS", aliases: ["jet 2"], url: "https://www.jet2holidays.com/eu261-customer-information", note: "EU261 customer information page linking to the Jet2 delays and disruptions claim form." },
  { name: "TUI Airways", code: "BY", aliases: ["tui", "thomson"], url: "https://www.tui.co.uk/destinations/contact-us/flight-delays", note: "Flight delay claim form for TUI flights." },
  { name: "Loganair", code: "LM", aliases: [], url: "https://www.loganair.co.uk/compensation/", note: "Flight compensation and baggage claims page with the online claim form." },
  // Europe
  { name: "Lufthansa", code: "LH", aliases: [], url: "https://www.lufthansa.com/de/en/fast-compensation", note: "Compensation page for flight delay and cancellation.", postal: "Lufthansa Customer Relations, 1400 RXR Plaza, West Tower, Uniondale, NY 11556, USA (North America mail)" },
  { name: "Air France", code: "AF", aliases: [], url: "https://wwws.airfrance.fr/en/information/legal/reclamation", note: "Claims hub: submit a claim or track an existing claim for an Air France flight." },
  { name: "KLM", code: "KL", aliases: ["klm royal dutch"], url: "https://rwanda.klm.com/information/refund-compensation/compensation", note: "Compensation and reimbursement for cancelled, delayed or rebooked flights, with the request compensation link.", postal: "Air France - KLM, PO Box 105, New York, NY 10018-9998, USA" },
  { name: "Iberia", code: "IB", aliases: [], url: "https://www.iberia.com/es/claims-receipts/", note: "Claims and receipts hub with cancelled-flight and delayed-flight forms." },
  { name: "TAP Air Portugal", code: "TP", aliases: ["tap", "tap portugal"], url: "https://www.flytap.com/en-fr/help/delays-cancellations", note: "Delays and cancellations page linking to the complaints form for compensation." },
  { name: "SWISS", code: "LX", aliases: ["swiss international", "swiss air"], url: "https://www.swiss.com/us/en/customer-support/feedback", note: "Customer support feedback: flight disruption compensation and expense reimbursement." },
  { name: "Austrian Airlines", code: "OS", aliases: ["austrian"], url: "https://www.austrian.com/xx/en/footer-pages/help-and-contact/application-for-compensation-in-the-event-of-flight-irregularities.html", note: "Direct compensation application form for delays, cancellations, missed connections and denied boarding." },
  { name: "Brussels Airlines", code: "SN", aliases: ["brussels"], url: "https://www.brusselsairlines.com/gb/en/contact/feedback", note: "Feedback hub: choose delay, cancellation or denied boarding to reach the right form." },
  { name: "SAS Scandinavian Airlines", code: "SK", aliases: ["sas", "scandinavian"], url: "https://www.flysas.com/en/support-information/claims", note: "Claims selector for EU261 compensation and flight disruption expenses." },
  { name: "Finnair", code: "AY", aliases: [], url: "https://www.finnair.com/ca-en/customer-care-and-contact-information/contact-and-request-forms/feedback-and-compensation", note: "Feedback and compensation form for flight disruption claims." },
  // Wider network
  { name: "Aeromexico", code: "AM", aliases: ["aero mexico"], url: "https://aeromexico.com/en-us/contact-us", note: "Official contact hub; use the Customer Service section for a compensation claim or complaint." },
  { name: "Turkish Airlines", code: "TK", aliases: ["turkish"], url: "https://feedback.turkishairlines.com/en/feedback-form", note: "Feedback and complaints form, with tracking for previous feedback." },
  { name: "Emirates", code: "EK", aliases: [], url: "https://www.emirates.com/english/help/forms/complaint/", note: "Feedback and complaints form for a flight already taken.", postal: "Customer Affairs Department, Emirates, P.O. Box 686, Dubai, United Arab Emirates" },
  { name: "Qatar Airways", code: "QR", aliases: ["qatar"], url: "https://www.qatarairways.com/en/help.html#feedback", note: "Help page: use Feedback and Concerns for a claim or complaint.", postal: "Qatar Airways Customer Care, P.O. Box 22550, Doha, Qatar" },
  { name: "Etihad Airways", code: "EY", aliases: ["etihad"], url: "https://www.etihad.com/en-bh/help/share-feedback", note: "Complaints and feedback hub: raise a complaint and check its status.", postal: "Attn. Manager Guest Relations, Etihad Airways, PO Box 35566, Khalifa City, Abu Dhabi, United Arab Emirates" },
  { name: "LOT Polish Airlines", code: "LO", aliases: ["lot", "lot polish"], url: "https://www.lot.com/gb/en/help-center/contact/forms/form-claim-after-departure", note: "Claim after departure form; attachments allowed." },
  { name: "Air Europa", code: "UX", aliases: [], url: "https://customerservice.aireuropa.com/complaints/ot/en/complaints-compliments", note: "Claims and compliments portal: make a claim and check its status." },
  { name: "Vueling", code: "VY", aliases: [], url: "https://www.vueling.com/en/customer-services/assistants/compensation", note: "Compensation assistant for overbooking, delay or cancellation." },
  { name: "Eurowings", code: "EW", aliases: [], url: "https://www.eurowings.com/en/4u/online-service-for-the-right-to-compensation.html", note: "Claim tool to request compensation under EU Regulation 261/2004.", postal: "Eurowings Customer Relations, Waldstra\xDFe 249, 51147 Cologne, Germany" },
  { name: "Icelandair", code: "FI", aliases: [], url: "https://www.icelandair.com/support/flight-disruptions/", note: "Compensation and claims page with the claim submission form." },
  { name: "Aegean Airlines", code: "A3", aliases: ["aegean"], url: "https://en.aegeanair.com/contact/", note: "Contact center: use Help and Feedback / the contact form for a compensation claim." }
];
function normalize(value) {
  return value.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}
function matchAirlineClaimRoute(airline, flightNumber) {
  const entered = normalize(airline);
  const enteredCompact = entered.replace(/ /g, "");
  const flightPrefix = flightNumber.trim().toUpperCase().match(/^[A-Z0-9]{2}/)?.[0];
  for (const route of AIRLINE_CLAIM_ROUTES) {
    const names = [route.name, ...route.aliases].map(normalize);
    if (names.some(
      (name) => name === entered || name.replace(/ /g, "") === enteredCompact || name.length >= 4 && entered.includes(name)
    )) {
      return route;
    }
    if (enteredCompact === route.code.toLowerCase()) return route;
  }
  if (flightPrefix) {
    const byCode = AIRLINE_CLAIM_ROUTES.find(
      (route) => route.code === flightPrefix
    );
    if (byCode) return byCode;
  }
  return null;
}

// src/lib/claim-pack/documents.ts
var h1 = (text2) => ({ kind: "heading", level: 1, text: text2 });
var h2 = (text2) => ({ kind: "heading", level: 2, text: text2 });
var p = (text2) => ({ kind: "paragraph", text: text2 });
var bullets = (items) => ({ kind: "bullets", items });
var checklist = (items) => ({
  kind: "checklist",
  items
});
function plainText(blocks) {
  return blocks.map((block) => {
    switch (block.kind) {
      case "heading":
      case "paragraph":
        return block.text;
      case "bullets":
        return block.items.map((item) => `- ${item}`).join("\n");
      case "checklist":
        return block.items.map((item) => `[ ] ${item}`).join("\n");
    }
  }).join("\n\n");
}
function makeDoc(id, title, fileStem, blocks) {
  const withFooter = [
    ...blocks,
    h2("About this pack"),
    p(
      `${DISCLAIMER_LINE} This pack is general information, not legal advice, and it does not create a lawyer client relationship. ReviewThenGo is not a law firm, not a claims company, and not a travel agency, and it does not file your claim for you. No amount in this pack is promised. Rules change, so check the official regulation and your airline tariff before you file.`
    )
  ];
  return {
    id,
    title,
    fileStem,
    blocks: withFooter,
    plainText: plainText(withFooter)
  };
}
function senderBlock(ctx) {
  const { passenger } = ctx.input;
  const lines = [passenger.fullName];
  if (passenger.address) lines.push(passenger.address);
  const contact = [passenger.email, passenger.phone].filter(Boolean).join(" \xB7 ");
  if (contact) lines.push(contact);
  lines.push(ctx.letterDateLabel);
  return lines.map((line) => p(line));
}
function flightLine(ctx) {
  const { input } = ctx;
  const parts = [
    `flight ${input.flightNumber}`,
    `from ${input.departure} to ${input.arrival}`,
    `on ${ctx.flightDateLabel}`
  ];
  if (input.bookingReference)
    parts.push(`booking reference ${input.bookingReference}`);
  if (input.ticketNumber) parts.push(`ticket number ${input.ticketNumber}`);
  return parts.join(", ");
}
function whatHappened(ctx) {
  const { input } = ctx;
  let text2 = `What happened: ${ctx.issueLabel}.`;
  if (input.scheduledArrival && input.actualArrival) {
    text2 += ` I was scheduled to arrive at ${input.arrival} at ${input.scheduledArrival} and actually arrived at ${input.actualArrival}.`;
  } else if (input.actualArrival) {
    text2 += ` I actually arrived at ${input.arrival} at ${input.actualArrival}.`;
  }
  text2 += input.airlineReason ? ` The reason given by the airline at the time was: "${input.airlineReason}"` : " No reason was given by the airline at the time.";
  return text2;
}
function amountSentence(ctx) {
  const perPassenger = ctx.passengerCount > 1 ? `${ctx.amountLabel} per passenger, for ${ctx.passengerCount} passengers` : ctx.amountLabel;
  const total = ctx.totalLabel ? `, a total of ${ctx.totalLabel}` : "";
  return `Based on the information above, I believe I may be eligible under ${ctx.rules.ruleName}. The amount the rule sets for this flight is ${perPassenger}${total}. My deadline to submit this claim is ${ctx.deadlineLabel}.`;
}
function enclosures(ctx) {
  const docs = [
    "booking confirmation",
    "boarding passes",
    "the disruption notice",
    "my record of the actual arrival time"
  ];
  if (ctx.input.expenses?.length) {
    const list = ctx.input.expenses.map((expense) => `${expense.description} (${expense.amount})`).join(", ");
    docs.push(`receipts for out of pocket expenses: ${list}`);
  }
  return `I am enclosing copies of: ${docs.join(", ")}. Delete anything in this list that you are not enclosing, and add anything else you are sending. Never send your only original of anything.`;
}
function whereToSend(ctx) {
  const route = matchAirlineClaimRoute(ctx.input.airline, ctx.input.flightNumber);
  if (route) {
    return [
      h2("Where to send it"),
      p(
        `Send this claim to ${route.name} through its official page: ${route.url} ${route.note} Paste or upload this letter there and keep the same facts and amounts in both. If the form gives you a reference number, write it on the deadline sheet in this pack.`
      ),
      ...route.postal ? [p(`By post instead: ${route.postal}. Keep proof of posting and a copy of everything you send.`)] : [],
      p(
        `Link checked ${AIRLINE_DIRECTORY_CHECKED} on the airline's own website. Before you type anything, check the address bar shows the airline's own site, not a claims company lookalike. Filing direct with the airline is free. The full airline directory is at the end of the deadline sheet in this pack.`
      )
    ];
  }
  return [
    h2("Where to send it"),
    p(
      `We could not match "${ctx.input.airline}" to an airline in our directory, so send this letter to the airline that operated your flight through the customer relations or claims page on its own official website, by email, or by post to its customer relations address. If the airline gives you its own claim form, use that form as well or instead, and keep the same facts and amounts in both.`
    ),
    p(
      `The full airline directory, with official claim pages checked ${AIRLINE_DIRECTORY_CHECKED}, is at the end of the deadline sheet in this pack. Filing direct with the airline is free; check the address bar shows the airline's own site before you type anything.`
    )
  ];
}
function airlineDirectory() {
  return [
    h2("Appendix: airline claims directory"),
    p(
      `Official customer relations and compensation claim pages on each airline's own website, checked ${AIRLINE_DIRECTORY_CHECKED}. Use the page for the airline that operated your flight. If a link has moved, search the airline's own site for claims, compensation, passenger rights or customer relations. Never pay a third party to file for you, and check the address bar before typing bank or booking details.`
    ),
    bullets(
      AIRLINE_CLAIM_ROUTES.map(
        (route) => `${route.name} (${route.code}): ${route.url}` + (route.postal ? ` Postal: ${route.postal}.` : "")
      )
    )
  ];
}
function claimLetter(ctx) {
  const { input } = ctx;
  return makeDoc(
    "claim-letter",
    "Personalised claim letter",
    "01-claim-letter",
    [
      h1("Personalised claim letter"),
      p(
        "Send this letter to the airline that operated your flight, in writing, through its customer relations or claims page, by email, or by post. Check every detail against your booking before you send it, and delete any sentence that does not fit your flight. If the airline gives you its own claim form, use that form as well or instead, and keep the same facts and amounts in both."
      ),
      ...whereToSend(ctx),
      ...senderBlock(ctx),
      p(`To: ${input.airline}, Customer Relations / Claims Department`),
      p(`Subject: Claim for flight compensation, ${flightLine(ctx)}`),
      p(`Dear ${input.airline} team,`),
      p(
        `I am writing about ${flightLine(ctx)}. The passengers on this booking claiming are ${ctx.passengerNames.join(", ")}.`
      ),
      p(whatHappened(ctx)),
      p(amountSentence(ctx)),
      ...input.expenses?.length ? [p(`I also claim my out of pocket expenses listed in the enclosures (${input.expenses.map((e) => `${e.description}: ${e.amount}`).join("; ")}), to the extent the rule and receipts support them. Please itemise any expense you refuse.`)] : [],
      p(
        `Please pay this amount in money to ${input.paymentMethod ?? "the original payment method"}, or reply in writing explaining why you believe compensation does not apply, including the specific cause, the category you rely on, and the evidence for it.`
      ),
      p(enclosures(ctx)),
      p(
        "Please confirm receipt of this claim and give me a reference number. I understand the airline decides the claim, and I am asking for a written decision."
      ),
      p("Yours faithfully,"),
      p(input.passenger.fullName)
    ]
  );
}
function escalationLetter1(ctx) {
  const { input, rules } = ctx;
  return makeDoc(
    "escalation-letter-1",
    "Escalation letter 1: no reply or first follow-up",
    "02-escalation-letter-1",
    [
      h1("Escalation letter 1: no reply or first follow-up"),
      p(
        `Use this letter if the airline has not replied within the time for your rule (${rules.airlineReplyWait}), or if its first reply does not answer your claim. Fill in the dates and reference number in square brackets before you send it, and keep proof of the date you sent it.`
      ),
      ...senderBlock(ctx),
      p(`To: ${input.airline}, Customer Relations / Claims Department`),
      p(
        `Subject: Follow-up on claim for flight compensation, ${flightLine(ctx)}, your reference [reference number, if you were given one]`
      ),
      p(`Dear ${input.airline} team,`),
      p(
        `I sent a written claim on [date you sent the claim letter] about ${flightLine(ctx)}. ${whatHappened(ctx)}`
      ),
      p(amountSentence(ctx)),
      p(
        "I have not received a payment or a written explanation that answers the claim. [Delete this sentence and describe the reply instead if the airline did reply: quote its reason back in its own words.]"
      ),
      p(
        "Please pay the amount above in money, or reply in writing with the specific cause, the category you rely on, and the evidence for it. A general statement is not evidence."
      ),
      p(
        `If I do not hear from you by [date you choose, for example 14 days after this letter], I will take the next step for my rule, which is a complaint to ${rules.regulatorName}.`
      ),
      p("Yours faithfully,"),
      p(input.passenger.fullName)
    ]
  );
}
function escalationLetter2(ctx) {
  const { input, rules } = ctx;
  return makeDoc(
    "escalation-letter-2",
    "Escalation letter 2: final letter before the regulator",
    "03-escalation-letter-2",
    [
      h1("Escalation letter 2: final letter before the regulator"),
      p(
        "Use this letter after escalation letter 1, when the airline has refused, offered less than the rule sets, offered a voucher instead of money, or still has not replied. Quote the airline's reason back to it in its own words. Then send the regulator complaint pack if the answer does not change."
      ),
      ...senderBlock(ctx),
      p(`To: ${input.airline}, Customer Relations / Claims Department`),
      p(
        `Subject: Final letter before regulator complaint, ${flightLine(ctx)}, your reference [reference number]`
      ),
      p(`Dear ${input.airline} team,`),
      p(
        `I claimed in writing on [date of claim letter] and followed up on [date of escalation letter 1] about ${flightLine(ctx)}.`
      ),
      p(
        `Your reply said: "[quote the airline's reason in its own words, with the date of its reply, or write: you have not replied]".`
      ),
      p(amountSentence(ctx)),
      p(
        "That reply does not settle the claim. [Keep the sentence that fits and delete the rest: It does not state the specific cause or the evidence for it. / It offers less than the amount the rule sets. / It offers a voucher instead of money, and I am asking for payment in money. / The delay is measured at my final destination, on arrival, not at departure, and my arrival time is in my first letter.]"
      ),
      p(
        `Please reconsider and pay the amount above in money by [date you choose, for example 14 days after this letter], or confirm in writing that this is your final response. After that date I will complain to ${rules.regulatorName} and enclose this correspondence.`
      ),
      p("Yours faithfully,"),
      p(input.passenger.fullName)
    ]
  );
}
function regulatorComplaint(ctx) {
  const { input, rules } = ctx;
  return makeDoc(
    "regulator-complaint",
    `Regulator complaint pack: ${rules.regulatorShort}`,
    "04-regulator-complaint",
    [
      h1(`Regulator complaint pack: ${rules.regulatorShort}`),
      p(
        "Always complain to the airline first, in writing, and keep the reference number. Use this pack only after the airline has had its chance to answer, unless your deadline is close. If the regulator has its own complaint form, put these same facts and amounts into that form, and read any statement on the form before you sign it."
      ),
      h2("Where to file"),
      bullets(rules.regulatorFiling),
      p(rules.regulatorLimit),
      h2("Complaint letter"),
      ...senderBlock(ctx),
      p(`To: ${rules.regulatorName}`),
      p(`Subject: Complaint about ${input.airline}, ${flightLine(ctx)}`),
      p("Dear Sir or Madam,"),
      p(
        `I am complaining about ${input.airline} and ${flightLine(ctx)}. The passengers claiming are ${ctx.passengerNames.join(", ")}.`
      ),
      p(whatHappened(ctx)),
      p(amountSentence(ctx)),
      p(
        `What I have done so far: I claimed with the airline in writing on [date of claim letter], reference [reference number]. I followed up on [date of escalation letter 1] and sent a final letter on [date of escalation letter 2]. The airline replied: "[quote the airline's reason in its own words, with the date, or write: the airline has not replied]".`
      ),
      p(
        "I am asking you to review this complaint and the enclosed correspondence. I understand the airline decides the claim in the first instance, and I am asking for the regulator's help because the airline's answer does not settle it."
      ),
      p(enclosures(ctx)),
      p(
        "I also enclose copies of my claim letter, my escalation letters, and every reply from the airline, with dates."
      ),
      p("Yours faithfully,"),
      p(input.passenger.fullName),
      h2("Before you send it"),
      checklist([
        "Airline claim sent first, in writing, with proof of the date",
        "Airline reference number included",
        "Every airline reply enclosed, or the lack of a reply stated with dates",
        "Booking confirmation, boarding passes and disruption notice enclosed",
        "Amount and deadline in this letter match the deadline sheet in this pack",
        "Copies kept of everything, no originals sent"
      ])
    ]
  );
}
function deadlineSheet(ctx) {
  const { input, rules } = ctx;
  const rows = [
    `Flight: ${input.airline} ${input.flightNumber}, ${input.departure} to ${input.arrival}, ${ctx.flightDateLabel}`,
    `Rule: ${rules.ruleName}`,
    `Amount the rule sets: ${ctx.amountLabel} per passenger${ctx.totalLabel ? `, ${ctx.totalLabel} for ${ctx.passengerCount} passengers` : ""}. No amount is promised. The airline decides your claim.`,
    `Deadline to submit your claim: ${ctx.deadlineLabel}`,
    `Give the airline this long to reply before you escalate: ${rules.airlineReplyWait}`,
    `Regulator after the airline: ${rules.regulatorName}`
  ];
  if (rules.region === "uk") {
    rows.push(
      "ADR schemes: use the airline's approved ADR scheme within 12 months of the airline's final response, where it has one."
    );
  }
  if (rules.region === "us") {
    rows.push(
      "Refund timing: within 7 business days if you paid by card, within 20 calendar days if you paid another way.",
      "Denied boarding: the airline must pay at the airport on the same day, or within 24 hours if substitute transport leaves before payment can be made.",
      "DOT complaint: the airline must acknowledge it within 30 days and send a written response within 60 days."
    );
  }
  return makeDoc("deadline-sheet", "Deadline sheet", "05-deadline-sheet", [
    h1("Deadline sheet"),
    p(
      "Write these dates in your calendar now. Do not rely on the airline to tell you the deadline. If a deadline is close, send the claim first and gather remaining evidence after. A late claim can be refused for lateness alone."
    ),
    bullets(rows),
    h2("Log every step"),
    checklist([
      "Date claim letter sent, and how (form, email or post)",
      "Airline reference number",
      "Date of every airline reply, and what it said",
      "Date escalation letter 1 sent",
      "Date escalation letter 2 sent",
      "Date regulator complaint sent, and its reference number",
      "Date and amount of any payment received"
    ]),
    p(
      "Log every reply and every deadline. Do not rely on memory. If the airline asks for more information, reply in writing and keep a copy."
    ),
    ...airlineDirectory()
  ]);
}
function evidenceChecklist(ctx) {
  const { input } = ctx;
  const items = [
    "Booking confirmation or e-ticket, showing passenger names, flight numbers, dates, times and route",
    "Ticket number for each passenger, and booking reference",
    "Boarding pass for each flight, including any rebooked flight. If you only have a mobile boarding pass, save a screenshot or PDF of it",
    "The airline's disruption notice, the email, text or app message telling you about the delay or cancellation, with the date and time it was sent",
    "Your record of the actual arrival time at your final destination, and the source of that time",
    "The airline's stated reason for the disruption, in its own words, with the date and time",
    "Receipts for every out of pocket expense: food and drink, accommodation, transport, communication. One receipt per expense, with the date and amount visible"
  ];
  if (input.checker.issue === "bumped") {
    items.push(
      "Denied boarding: written confirmation of what the airline offered you, and a note made at the time that you checked in, arrived at the gate on time, and did not volunteer to give up your seat"
    );
  }
  if (ctx.rules.region === "us" && input.checker.issue === "cancel") {
    items.push(
      "Refund claim: proof of what you paid for the unused part of your ticket, and your written refusal of any rebooking, credit or voucher"
    );
  }
  if (ctx.passengerCount > 1) {
    items.push(
      "For other passengers on the same booking: each person's full name and written consent to be included"
    );
  }
  items.push(
    "Proof you sent the claim: the date and time, the confirmation page or sent email, and any reference number",
    "Copies of everything. Never send your only original of anything"
  );
  return makeDoc(
    "evidence-checklist",
    "Evidence checklist",
    "06-evidence-checklist",
    [
      h1("Evidence checklist"),
      p(
        `Gather these before you send the claim for ${flightLine(ctx)}. Tick each one off. If a document is missing, say so in the letter and say why. Do not invent it.`
      ),
      checklist(items)
    ]
  );
}
function commonRefusalReplies(ctx) {
  const { rules } = ctx;
  const sections = [
    h1("Common refusal replies, and how to answer them"),
    p(
      `Quote the airline's reason back to it in its own words and ask for the specific evidence behind that reason. A general statement is not evidence. Keep your reply short and factual, and restate the amount the rule sets for your flight: ${ctx.amountLabel} per passenger.`
    ),
    h2('"It was weather, or a safety issue, or outside our control."'),
    p(
      "Ask the airline to state the specific cause, the category it relies on, and the evidence for it. The category decides the claim, and a general statement is not enough."
    ),
    p(
      'Reply you can copy: "Your reply of [date] says the cause was [quote the reason]. Please state the specific cause, the category you rely on under ' + rules.ruleName + ', and the evidence for it, so I can understand the decision."'
    ),
    h2('"Your delay was under 3 hours."'),
    p(
      "Delay is measured at your final destination, on arrival, not at departure. Check your arrival time against the schedule and send your record of the actual arrival time."
    ),
    p(
      'Reply you can copy: "Delay is measured on arrival at the final destination. I was scheduled to arrive at [scheduled arrival time] and actually arrived at [actual arrival time]. Please review the claim on the arrival time."'
    ),
    h2('"We already gave you care, a meal, a hotel, or a voucher."'),
    p(
      "Care and compensation are separate. A meal or a hotel does not replace the compensation the rule sets, and a voucher is not the same as money."
    ),
    p(
      `Reply you can copy: "Care while I waited is separate from compensation. I am asking for payment in money of ${ctx.amountLabel} per passenger under ${rules.ruleName}. Please confirm whether you will pay it, or give your written reasons with the evidence for them."`
    ),
    h2('"Here is a smaller amount, or a voucher, take it or leave it."'),
    p(
      "If the airline offers less than the rule sets, or a voucher instead of money, say so in writing and restate the amount the rule sets. Do not sign anything that says you accept an offer in full settlement unless you mean to."
    )
  ];
  if (rules.region === "ca") {
    sections.push(
      h2("Canada: voucher conditions"),
      p(
        "Under the APPR, compensation must be paid in money unless the alternative is worth more, its value is given in writing, it never expires, and you confirm in writing that you choose it. You do not have to accept a voucher."
      )
    );
  }
  if (rules.region === "eu" || rules.region === "uk") {
    sections.push(
      h2('"It was an extraordinary circumstance."'),
      p(
        "Ask which extraordinary circumstance the airline relies on, such as severe weather or an air traffic control strike, and what evidence shows it caused your flight's delay or cancellation. Then use escalation letter 2 and the regulator complaint pack."
      )
    );
  }
  if (rules.region === "us") {
    sections.push(
      h2('USA: "We gave you a credit or voucher instead of a refund."'),
      p(
        "If your flight was cancelled or significantly changed and you chose not to travel, tell the airline in writing that you do not accept the rebooking, credit or voucher and want a refund to your original payment method, within 7 business days if you paid by card, or 20 calendar days if you paid another way."
      ),
      h2('USA: "You volunteered to give up your seat."'),
      p(
        "Denied boarding compensation is for involuntary denied boarding on an oversold flight. Send your note made at the time that you checked in, arrived at the gate on time, and did not volunteer, and ask for the written statement of your rights."
      )
    );
  }
  sections.push(
    h2("No reply at all"),
    p(
      `Check the reply time for your rule (${rules.airlineReplyWait}), send escalation letter 1, then escalation letter 2, then the regulator complaint pack. Keep proof of every date.`
    )
  );
  return makeDoc(
    "common-refusal-replies",
    "Common refusal replies",
    "07-common-refusal-replies",
    sections
  );
}
function ruleSummary(ctx) {
  const { rules } = ctx;
  return makeDoc(
    "rule-summary",
    `One-page rule summary: ${rules.label}`,
    "08-rule-summary",
    [
      h1(`One-page rule summary: ${rules.label}`),
      p(
        `Your flight: ${flightLine(ctx)}. What happened: ${ctx.issueLabel}. Based on the information you entered, you may be eligible for ${ctx.amountLabel} per passenger, with a deadline of ${ctx.deadlineLabel} to submit.`
      ),
      p(`Why this rule may apply: ${ctx.result.condition}`),
      bullets(rules.summaryLines),
      p(
        "Any amount shown is only what the rule may allow for the details you entered. It is not a promise of that amount."
      )
    ]
  );
}
function replyReviewTemplates(ctx) {
  const { rules } = ctx;
  return makeDoc(
    "airline-reply-review-templates",
    "Premium: airline reply review templates",
    "09-airline-reply-review-templates",
    [
      h1("Premium: airline reply review templates"),
      p(
        "Use this worksheet on every reply the airline sends. It helps you sort the reply and answer it with the right template. It is a set of templates for using your pack, not a review of your specific case and not legal advice."
      ),
      h2("Step 1: record the reply"),
      checklist([
        "Date of the reply, and who sent it",
        "Airline reference number on the reply",
        "The airline's reason, quoted in its own words",
        "Any amount offered, and whether it is money, credit or a voucher",
        "Any date the airline gives you to respond by",
        "Whether the reply says it is a final response"
      ]),
      h2("Step 2: sort the reply"),
      bullets([
        "Refusal with a reason: answer with the matching template in common refusal replies, then escalation letter 2.",
        "Refusal with no specific cause or evidence: ask for the specific cause, the category relied on, and the evidence for it.",
        `Offer below ${ctx.amountLabel} per passenger: say so in writing and restate the amount the rule sets.`,
        "Voucher or credit instead of money: say in writing that you are asking for payment in money.",
        "Request for more information: send copies, in writing, and keep proof of the date. Check it does not push you past your deadline.",
        "No reply: check the reply time on your deadline sheet, then escalation letter 1."
      ]),
      h2("Step 3: reply templates"),
      p(
        `Asking for evidence: "Your reply of [date] says [quote the reason]. Please state the specific cause, the category you rely on under ${rules.ruleName}, and the evidence for it."`
      ),
      p(
        `Answering a low offer: "Your offer of [amount offered] is less than the ${ctx.amountLabel} per passenger the rule sets for this flight. I am asking for the full amount in money. Please confirm whether you will pay it, or confirm this is your final response."`
      ),
      p(
        `Answering a voucher offer: "I do not accept a voucher or credit instead of money for this claim. Please pay ${ctx.amountLabel} per passenger in money to ${ctx.input.paymentMethod ?? "the original payment method"}, or give your written reasons with the evidence for them."`
      ),
      p(
        `Closing the loop: "Please confirm in writing whether this is your final response, so I can take the next step with ${rules.regulatorName} if needed."`
      )
    ]
  );
}
function regulatorFollowUp(ctx) {
  const { input, rules } = ctx;
  return makeDoc(
    "regulator-follow-up-letter",
    "Premium: second escalation and regulator follow-up",
    "10-regulator-follow-up-letter",
    [
      h1("Premium: second escalation and regulator follow-up"),
      p(
        "Use the first letter to chase the regulator if your complaint has gone quiet, and the second letter to put the regulator's response, or the lack of one, back to the airline. Fill in the dates and reference numbers in square brackets."
      ),
      h2("Letter A: follow up with the regulator"),
      ...senderBlock(ctx),
      p(`To: ${rules.regulatorName}`),
      p(
        `Subject: Follow-up on complaint about ${input.airline}, ${flightLine(ctx)}, your reference [regulator reference number]`
      ),
      p("Dear Sir or Madam,"),
      p(
        `I sent my complaint on [date of regulator complaint] about ${flightLine(ctx)}. The amount the rule sets for this flight is ${ctx.amountLabel} per passenger under ${rules.ruleName}, and my deadline to submit the claim was ${ctx.deadlineLabel}.`
      ),
      p(
        'Since then: [the airline has replied again on [date] saying "[quote it]" / the airline has still not replied / I have not heard back on my complaint]. Please let me know the status of my complaint and whether you need anything further from me.'
      ),
      p("Yours faithfully,"),
      p(input.passenger.fullName),
      h2("Letter B: second escalation to the airline"),
      ...senderBlock(ctx),
      p(`To: ${input.airline}, Customer Relations / Claims Department`),
      p(
        `Subject: Second escalation, ${flightLine(ctx)}, your reference [reference number]`
      ),
      p(`Dear ${input.airline} team,`),
      p(
        `I claimed on [date of claim letter], escalated on [dates of escalation letters], and complained to ${rules.regulatorName} on [date of regulator complaint]. [The regulator has responded as follows: "[quote or summarize the response, with its date]". / The complaint is still open.]`
      ),
      p(amountSentence(ctx)),
      p(
        "Please pay the amount above in money by [date you choose, for example 14 days after this letter], or confirm in writing that your position has not changed and this is your final response. I will keep this correspondence with my regulator complaint."
      ),
      p("Yours faithfully,"),
      p(input.passenger.fullName),
      p(rules.regulatorLimit)
    ]
  );
}
function prioritySupportNote(ctx) {
  return makeDoc(
    "priority-support-note",
    "Premium: priority support note",
    "11-priority-support-note",
    [
      h1("Premium: priority support note"),
      p(
        "Your Premium pack includes priority email support on using the pack: which letter to send next, where a detail goes, and how the deadline sheet and templates fit together."
      ),
      bullets([
        "Email: support@reviewthengo.com",
        "Subject line: Premium Claim Pack, plus your order reference",
        "Include: your region and rule, your flight date, which document you are asking about, and the date of any airline reply",
        "Do not send: passport copies, payment card details, or your only original of any document"
      ]),
      p(
        "Priority support covers help using the pack and its templates. It is not legal advice, it is not a filing service, and it is not a review of your specific case beyond the templates and pack-use support. ReviewThenGo does not file your claim for you, and no amount is promised. The airline decides your claim."
      ),
      p(
        `Your pack at a glance: ${ctx.rules.label}, ${flightLine(ctx)}, ${ctx.amountLabel} per passenger, deadline ${ctx.deadlineLabel}.`
      )
    ]
  );
}
function buildDocuments(ctx) {
  const documents = [
    claimLetter(ctx),
    escalationLetter1(ctx),
    escalationLetter2(ctx),
    regulatorComplaint(ctx),
    deadlineSheet(ctx),
    evidenceChecklist(ctx),
    commonRefusalReplies(ctx),
    ruleSummary(ctx)
  ];
  if (ctx.input.tier === "premium") {
    documents.push(
      replyReviewTemplates(ctx),
      regulatorFollowUp(ctx),
      prioritySupportNote(ctx)
    );
  }
  return documents;
}

// src/lib/claim-pack/pdf.ts
var PAGE_WIDTH = 595;
var PAGE_HEIGHT = 842;
var MARGIN = 56;
var TEXT_WIDTH = PAGE_WIDTH - MARGIN * 2;
function toWinAnsi(text2) {
  const mapped = text2.replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/–/g, "-").replace(/—/g, "-").replace(/…/g, "...").replace(/☐/g, "[ ]").replace(/☑/g, "[x]");
  return Array.from(
    mapped,
    (ch) => ch === "\u20AC" || ch === "\u2022" || ch.charCodeAt(0) <= 255 ? ch : "?"
  ).join("");
}
function winAnsiBytes(text2) {
  const bytes = [];
  for (const ch of toWinAnsi(text2)) {
    if (ch === "\u20AC") bytes.push(128);
    else if (ch === "\u2022") bytes.push(149);
    else bytes.push(ch.charCodeAt(0) & 255);
  }
  return bytes;
}
function escapePdfText(text2) {
  return text2.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
}
function wrap(text2, size, indent) {
  const maxChars = Math.max(
    20,
    Math.floor((TEXT_WIDTH - indent) / (size * 0.5))
  );
  const words = text2.split(/\s+/).filter(Boolean);
  const lines = [];
  let current = "";
  for (const word of words) {
    if (current && current.length + 1 + word.length > maxChars) {
      lines.push(current);
      current = word;
    } else {
      current = current ? `${current} ${word}` : word;
    }
    while (current.length > maxChars) {
      lines.push(current.slice(0, maxChars));
      current = current.slice(maxChars);
    }
  }
  if (current) lines.push(current);
  return lines.length ? lines : [""];
}
function blocksToLines(documents) {
  const lines = [];
  documents.forEach((doc, docIndex) => {
    if (docIndex > 0) {
      lines.push({
        text: "\f",
        font: "F1",
        size: 11,
        leading: 0,
        spaceBefore: 0,
        indent: 0
      });
    }
    for (const block of doc.blocks) {
      lines.push(...blockToLines(block));
    }
  });
  return lines;
}
function blockToLines(block) {
  switch (block.kind) {
    case "heading": {
      const size = block.level === 1 ? 17 : 13;
      return wrap(block.text, size, 0).map((text2, i) => ({
        text: text2,
        font: "F2",
        size,
        leading: size + 5,
        spaceBefore: i === 0 ? block.level === 1 ? 6 : 14 : 0,
        indent: 0
      }));
    }
    case "paragraph":
      return wrap(block.text, 11, 0).map((text2, i) => ({
        text: text2,
        font: "F1",
        size: 11,
        leading: 15,
        spaceBefore: i === 0 ? 8 : 0,
        indent: 0
      }));
    case "bullets":
    case "checklist": {
      const out = [];
      for (const item of block.items) {
        const prefix = block.kind === "checklist" ? "[ ] " : "- ";
        wrap(item, 11, 18).forEach((text2, i) => {
          out.push({
            text: i === 0 ? prefix + text2 : text2,
            font: "F1",
            size: 11,
            leading: 15,
            spaceBefore: i === 0 ? 4 : 0,
            indent: i === 0 ? 0 : 18
          });
        });
      }
      return out;
    }
  }
}
function paginate(lines) {
  const pages = [];
  let page = [];
  let y = PAGE_HEIGHT - MARGIN;
  for (const line of lines) {
    if (line.text === "\f") {
      pages.push(page);
      page = [];
      y = PAGE_HEIGHT - MARGIN;
      continue;
    }
    const needed = line.spaceBefore + line.leading;
    if (y - needed < MARGIN && page.length > 0) {
      pages.push(page);
      page = [];
      y = PAGE_HEIGHT - MARGIN;
    }
    page.push(line);
    y -= needed;
  }
  if (page.length > 0 || pages.length === 0) pages.push(page);
  return pages;
}
function pageContent(page) {
  let stream = "";
  let y = PAGE_HEIGHT - MARGIN;
  for (const line of page) {
    y -= line.spaceBefore + line.leading;
    stream += `BT /${line.font} ${line.size} Tf ${MARGIN + line.indent} ${y.toFixed(1)} Td (${escapePdfText(toWinAnsi(line.text))}) Tj ET
`;
  }
  return winAnsiBytes(stream);
}
function renderPdf(documents) {
  const pages = paginate(blocksToLines(documents));
  const objects = [];
  const pageObjectIds = pages.map((_, i) => 5 + i * 2);
  const push = (text2) => objects.push(winAnsiBytes(text2));
  push("<< /Type /Catalog /Pages 2 0 R >>");
  push(
    `<< /Type /Pages /Kids [${pageObjectIds.map((id) => `${id} 0 R`).join(" ")}] /Count ${pages.length} >>`
  );
  push(
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>"
  );
  push(
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>"
  );
  pages.forEach((page, i) => {
    const contentId = 6 + i * 2;
    push(
      `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PAGE_WIDTH} ${PAGE_HEIGHT}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${contentId} 0 R >>`
    );
    const content = pageContent(page);
    const header = winAnsiBytes(`<< /Length ${content.length} >>
stream
`);
    const footer = winAnsiBytes("\nendstream");
    objects.push([...header, ...content, ...footer]);
  });
  const out = [];
  const append = (bytes) => out.push(...bytes);
  const appendText = (text2) => append(winAnsiBytes(text2));
  appendText("%PDF-1.4\n");
  const offsets = [];
  objects.forEach((body, i) => {
    offsets.push(out.length);
    appendText(`${i + 1} 0 obj
`);
    append(body);
    appendText("\nendobj\n");
  });
  const xrefStart = out.length;
  appendText(`xref
0 ${objects.length + 1}
`);
  appendText("0000000000 65535 f \n");
  for (const offset of offsets) {
    appendText(`${String(offset).padStart(10, "0")} 00000 n 
`);
  }
  appendText(
    `trailer
<< /Size ${objects.length + 1} /Root 1 0 R >>
startxref
${xrefStart}
%%EOF
`
  );
  return new Uint8Array(out);
}

// src/lib/claim-pack/rules.ts
var REGION_RULES = {
  eu: {
    region: "eu",
    label: "Europe, EU261",
    ruleName: "EU Regulation 261/2004 (EU261)",
    regulatorName: "the national enforcement body (NEB) of the country the flight departed from",
    regulatorShort: "national enforcement body (NEB)",
    regulatorFiling: [
      "Complain to the operating airline first, in writing.",
      "If you have had no reply within 2 months, or you are not satisfied with the reply, complain to the national enforcement body (NEB) of the country the flight departed from. For a flight from outside the EU to the EU on an EU carrier, complain to the NEB of the country of arrival.",
      "Find the right body on the European Commission list of National Enforcement Bodies: https://transport.ec.europa.eu/transport-themes/passenger-rights/air_en",
      "Check the body's own website before you send anything, and use its own complaint form if it has one."
    ],
    airlineReplyWait: "2 months from the date you sent your claim to the airline, if it has not replied",
    summaryLines: [
      "Rule: EU Regulation 261/2004 (EU261). It covers flights departing from the EU, and flights to the EU on an EU airline.",
      "Amounts: EUR 250 up to 1,500 km; EUR 400 for intra-EU over 1,500 km (including over 3,500 km wholly inside the EU) and other flights 1,500 to 3,500 km; EUR 600 for other flights over 3,500 km.",
      "On a flight over 3,500 km where you arrived 3 to 4 hours late, the amount may be EUR 300, not EUR 600.",
      "Deadline: there is no single EU wide deadline. The time limit is set by the national law of the country, often 2 to 6 years from your flight date. Do not guess it, check the limit for the country you claim in.",
      "Cancellation: no compensation if told at least 14 days before, or rerouted inside the exception times: 7 to 14 days notice, depart no more than 2 hours early and arrive under 4 hours late; under 7 days, depart no more than 1 hour early and arrive under 2 hours late.",
      "Deadline note: no EU-wide deadline now, national court limits apply. A 9 month compensation request rule applies from October 23, 2027.",
      "Where to file: the operating airline first, in writing. Then the national enforcement body (NEB) of the country the flight departed from, or of arrival for a flight from outside the EU to the EU on an EU carrier."
    ],
    regulatorLimit: "Check the national enforcement body's own website for what it can and cannot do before you send your complaint."
  },
  uk: {
    region: "uk",
    label: "United Kingdom, UK261",
    ruleName: "UK Regulation 261/2004 as retained in UK law (UK261)",
    regulatorName: "the Civil Aviation Authority (CAA) Passenger Advice and Complaints Team (PACT), or the airline's approved Alternative Dispute Resolution (ADR) scheme where it has one",
    regulatorShort: "CAA Passenger Advice and Complaints Team (PACT) or ADR scheme",
    regulatorFiling: [
      "Complain to the operating airline first, in writing.",
      "Escalate when the airline gives a final response you disagree with, or when 8 weeks have passed with no reply.",
      "If the airline is a member of an approved Alternative Dispute Resolution (ADR) scheme (AviationADR or CEDR), use that scheme within 12 months of the airline's final response. AviationADR: https://www.aviationadr.org.uk/ CEDR, the Centre for Effective Dispute Resolution: https://www.cedr.com/consumer/aviation/",
      "If the airline has no ADR provider, use the Civil Aviation Authority (CAA) Passenger Advice and Complaints Team (PACT) through the CAA PACT form: https://www.caa.co.uk/air-passengers/travel-problems-and-rights/travel-complaints/how-the-caa-can-help/",
      "Check the CAA website for which route applies to your airline."
    ],
    airlineReplyWait: "8 weeks from the date you sent your claim to the airline, if it has not replied, or sooner if it gives a final response you disagree with",
    summaryLines: [
      "Rule: UK Regulation 261/2004 as retained in UK law (UK261). It covers flights departing from the UK, and flights arriving in the UK on a UK or EU airline.",
      "Amounts: GBP 220, GBP 350 or GBP 520 by flight distance: up to 1,500 km, 1,500 to 3,500 km, over 3,500 km.",
      "On a flight over 3,500 km where you arrived 3 to 4 hours late, the amount may be GBP 260, not GBP 520.",
      "Deadline: UK261 itself sets no fixed deadline for writing to the airline, so file as soon as possible. The court time limit is 6 years from the incident in England, Wales and Northern Ireland, and 5 years in Scotland. The court limit is not your filing deadline.",
      "Cancellation: no compensation if told at least 14 days before, or rerouted inside the exception times: 7 to 14 days notice, depart no more than 2 hours early and arrive under 4 hours late; under 7 days, depart no more than 1 hour early and arrive under 2 hours late. UK261 amounts are distance only, no intra-UK middle band.",
      "Where to file: the operating airline first, in writing. Then its approved ADR scheme where it has one, within 12 months of the airline's final response, or the CAA Passenger Advice and Complaints Team (PACT)."
    ],
    regulatorLimit: "PACT gives an opinion, it cannot order the airline to pay."
  },
  ca: {
    region: "ca",
    label: "Canada, APPR",
    ruleName: "Canada Air Passenger Protection Regulations (APPR)",
    regulatorName: "the Canadian Transportation Agency (CTA)",
    regulatorShort: "Canadian Transportation Agency (CTA)",
    regulatorFiling: [
      "Claim with the airline that operated your flight first, in writing, within 1 year of your flight date.",
      "The airline must pay or give you a written explanation within 30 days of receiving your written request.",
      "If 30 days pass with no payment and no explanation, you can complain to the Canadian Transportation Agency (CTA) on the CTA complaint form: https://forms-formulaires.cta-otc.gc.ca/en/air-travel-complaint",
      "CTA help line: 1-888-222-2592, Monday to Friday, 8:00 a.m. to 8:00 p.m. Eastern Time."
    ],
    airlineReplyWait: "30 days from the date the airline received your written request, by which it must pay or give you a written explanation",
    summaryLines: [
      "Rule: Canada Air Passenger Protection Regulations (APPR). It covers flights to, from and within Canada, including connecting flights.",
      "Amounts for delay or cancellation: CAD 400, CAD 700 or CAD 1,000 on a large airline, CAD 125, CAD 250 or CAD 500 on a small airline, for arrival delays of 3, 6 and 9 hours.",
      "Amounts for denied boarding: CAD 900, CAD 1,800 or CAD 2,400.",
      "Compensation only when within the airline's control and not required for safety, you were informed 14 days or less before departure, and you arrived 3 hours or more late. Safety-required and outside-control cases, including weather making safe operation impossible, get rebooking, care, or refund rights but no inconvenience compensation. A qualifying refund instead of rebooking pays a flat CAD 400 large / CAD 125 small minimum.",
      "Deadline: claim in writing within 1 year of your flight date. The airline must pay or give you a written explanation within 30 days of receiving your written request.",
      "Vouchers: compensation must be paid in money unless the alternative is worth more, its value is given in writing, it never expires, and you confirm in writing that you choose it. You do not have to accept a voucher.",
      "Where to file: the airline that operated your flight first, in writing. Then the Canadian Transportation Agency (CTA) if 30 days pass with no payment and no explanation."
    ],
    regulatorLimit: "Complain to the airline first and give it the 30 days the rule sets before you go to the CTA, unless your deadline is close."
  },
  us: {
    region: "us",
    label: "USA, US DOT",
    ruleName: "US Department of Transportation (DOT) rules",
    regulatorName: "the US Department of Transportation (DOT), Office of Aviation Consumer Protection",
    regulatorShort: "US Department of Transportation (DOT)",
    regulatorFiling: [
      "Complain to the operating airline first, in writing.",
      "Then file a complaint with the US Department of Transportation, Office of Aviation Consumer Protection, through its online system, the Aviation Complaint, Enforcement, and Reporting System (ACERS), at https://airconsumer.dot.gov/consumer/s/ or by mail to 1200 New Jersey Avenue, SE, Washington, DC 20590.",
      "The airline must acknowledge your complaint within 30 days and send a written response within 60 days."
    ],
    airlineReplyWait: "the refund timing in the rule summary below, and for a DOT complaint, acknowledgement within 30 days and a written response within 60 days",
    summaryLines: [
      "Rule: US Department of Transportation (DOT) rules. They work differently from the other three rules: there is no fixed payment for a delay alone.",
      "Delays: the USA has no fixed cash payment for a delay alone. You may be eligible for a refund only if the flight was cancelled or significantly changed and you chose not to travel.",
      "Refunds: if your flight was cancelled or significantly changed and you did not accept a rebooking, credit or voucher, the airline must refund the price of the unused part of your ticket to your original payment method: within 7 business days if you paid by card, within 20 calendar days if you paid another way.",
      "Denied boarding: substitute arrival 1 hour or less late pays nothing. Domestic over 1 to under 2 hours, or international over 1 to under 4 hours: 200% of one way fare up to USD 1,075. Domestic 2 hours or more, or international 4 hours or more, or no qualifying alternate: 400% up to USD 2,150. The airline must pay it at the airport on the same day, or within 24 hours if substitute transport leaves before payment can be made.",
      "Where to file: the operating airline first, in writing. Then the US Department of Transportation (DOT) through ACERS at https://airconsumer.dot.gov/consumer/s/"
    ],
    regulatorLimit: "A DOT complaint creates a regulatory record and requires the airline to respond to you, it does not by itself order the airline to pay you."
  }
};

// src/lib/claim-pack/index.ts
var ISSUE_LABEL = {
  delay: "the flight was delayed",
  cancel: "the flight was cancelled",
  bumped: "I was denied boarding"
};
function amountFromResult(result) {
  const match = result.sentence.match(
    /you may be eligible for (.+), with a deadline of /
  );
  if (match?.[1]) return match[1];
  if (result.amountValue !== null && result.amountCurrency) {
    return `${result.amountCurrency} ${result.amountValue.toLocaleString("en-CA")}`;
  }
  throw new Error(
    `Claim Pack: could not read the amount from the checker result. Checker sentence was: ${result.sentence}`
  );
}
function totalLabel(result, passengerCount) {
  if (passengerCount < 2) return null;
  if (result.amountValue === null || !result.amountCurrency) return null;
  const total = result.amountValue * passengerCount;
  return `${result.amountCurrency} ${total.toLocaleString("en-CA")}`;
}
function todayIso2() {
  const d = /* @__PURE__ */ new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}
function validate(input) {
  const required = [
    ["passenger.fullName", input.passenger.fullName],
    ["airline", input.airline],
    ["flightNumber", input.flightNumber],
    ["flightDate", input.flightDate],
    ["departure", input.departure],
    ["arrival", input.arrival]
  ];
  for (const [field, value] of required) {
    if (!value?.trim()) {
      throw new Error(`Claim Pack: ${field} is required.`);
    }
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(input.flightDate)) {
    throw new Error("Claim Pack: flightDate must be YYYY-MM-DD.");
  }
  if (input.checker.flightDate && input.checker.flightDate !== input.flightDate) {
    throw new Error(
      "Claim Pack: checker.flightDate must match flightDate, so the amount and deadline are worked out for the flight in the letters."
    );
  }
}
function filesFor(documents, tierLabel) {
  const files = [];
  const docxMime = "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
  for (const doc of documents) {
    files.push({
      fileName: `${doc.fileStem}.pdf`,
      mimeType: "application/pdf",
      format: "pdf",
      documentId: doc.id,
      bytes: renderPdf([doc])
    });
    files.push({
      fileName: `${doc.fileStem}.docx`,
      mimeType: docxMime,
      format: "docx",
      documentId: doc.id,
      bytes: renderDocx([doc], doc.title)
    });
  }
  files.push({
    fileName: "00-complete-claim-pack.pdf",
    mimeType: "application/pdf",
    format: "pdf",
    documentId: "complete-pack",
    bytes: renderPdf(documents)
  });
  files.push({
    fileName: "00-complete-claim-pack.docx",
    mimeType: docxMime,
    format: "docx",
    documentId: "complete-pack",
    bytes: renderDocx(documents, `ReviewThenGo ${tierLabel}`)
  });
  return files;
}
function generateClaimPack(input) {
  validate(input);
  const checkerInput = {
    ...input.checker,
    flightDate: input.flightDate
  };
  let result = input.result ?? checkFlight(checkerInput, input.today ?? todayIso2());
  const denialMode = Boolean(
    input.denial?.acknowledged && (input.denial.reasonWording || input.denial.claimSentDate)
  );
  if (result.eligible !== true && denialMode) {
    const qualifyingDelay = [
      "3to4",
      "4to6",
      "3to6",
      "6to9",
      "9plus",
      "notravel"
    ].includes(checkerInput.delay);
    if (qualifyingDelay || checkerInput.issue === "cancel") {
      const hypothetical = checkFlight(
        { ...checkerInput, cause: "within" },
        input.today ?? todayIso2()
      );
      if (hypothetical.eligible === true) result = hypothetical;
    }
  }
  if (result.eligible !== true) {
    throw new Error(
      `Claim Pack: the checker does not say this flight may be eligible, so no pack was generated. Checker result: ${result.sentence}`
    );
  }
  if (result.pack !== checkerInput.country) {
    throw new Error(
      "Claim Pack: the checker result region does not match checker.country."
    );
  }
  const rules = REGION_RULES[checkerInput.country];
  const passengerNames = [
    input.passenger.fullName,
    ...input.additionalPassengers ?? []
  ];
  const ctx = {
    input,
    result,
    rules,
    amountLabel: amountFromResult(result),
    deadlineLabel: result.deadline,
    passengerNames,
    passengerCount: passengerNames.length,
    totalLabel: totalLabel(result, passengerNames.length),
    flightDateLabel: formatDate(input.flightDate),
    letterDateLabel: formatDate(input.letterDate ?? input.today ?? todayIso2()),
    issueLabel: ISSUE_LABEL[checkerInput.issue]
  };
  const documents = buildDocuments(ctx);
  const tierLabel = input.tier === "premium" ? "Claim Pack Premium" : "Claim Pack";
  return {
    tier: input.tier,
    region: checkerInput.country,
    result,
    amountLabel: ctx.amountLabel,
    deadlineLabel: ctx.deadlineLabel,
    documents,
    files: filesFor(documents, tierLabel)
  };
}

// src/lib/claim-pack/edge.ts
function asRecord(value) {
  return value && typeof value === "object" && !Array.isArray(value) ? value : {};
}
function text(value, max = 300) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}
function oneOf(value, allowed, field) {
  if (typeof value === "string" && allowed.includes(value)) {
    return value;
  }
  throw new Error(`Claim Pack: ${field} is required.`);
}
var COUNTRIES = ["ca", "eu", "uk", "us"];
var ISSUES = ["delay", "cancel", "bumped"];
var DELAYS = [
  "notravel",
  "under3",
  "3to4",
  "4to6",
  "3to6",
  "6to9",
  "9plus"
];
var DISTANCES = ["short", "medium", "long"];
var SIZES = ["large", "small", "unsure"];
var NOTICES = [
  "atAirport",
  "under7",
  "7to14",
  "over14",
  "unsure"
];
var CAUSES = ["within", "safety", "outside", "unsure"];
var REROUTES = ["exception", "none", "unsure"];
var US_TRIPS = ["domestic", "international", "unsure"];
var DENIED_DELAYS = [
  "under1",
  "1to2",
  "2to4",
  "4plus",
  "unsure"
];
function optionalOneOf(value, allowed, fallback) {
  return typeof value === "string" && allowed.includes(value) ? value : fallback;
}
function packInputFromOrder(tier, rawInputs, today) {
  const raw = asRecord(rawInputs);
  const rawPassenger = asRecord(raw["passenger"]);
  const rawChecker = asRecord(raw["checker"]);
  const additionalPassengers = (Array.isArray(raw["additionalPassengers"]) ? raw["additionalPassengers"] : []).map((name) => text(name, 120)).filter(Boolean).slice(0, 8);
  const email = text(rawPassenger["email"], 200);
  const address = text(rawPassenger["address"], 300);
  const phone = text(rawPassenger["phone"], 60);
  const optional = (key, max = 300) => {
    const value = text(raw[key], max);
    return value ? { [key]: value } : {};
  };
  const accepted = rawChecker["acceptedRebooking"];
  return {
    tier: tier === "claim-pack-premium" ? "premium" : "standard",
    passenger: {
      fullName: text(rawPassenger["fullName"], 120),
      ...email ? { email } : {},
      ...address ? { address } : {},
      ...phone ? { phone } : {}
    },
    ...additionalPassengers.length ? { additionalPassengers } : {},
    airline: text(raw["airline"], 120),
    flightNumber: text(raw["flightNumber"], 20),
    flightDate: text(raw["flightDate"], 10),
    departure: text(raw["departure"], 120),
    arrival: text(raw["arrival"], 120),
    ...optional("bookingReference", 40),
    ...optional("ticketNumber", 40),
    ...optional("scheduledArrival", 60),
    ...optional("actualArrival", 60),
    ...optional("airlineReason", 600),
    denial: (() => {
      const d = asRecord(raw["denial"]);
      return {
        reasonWording: text(d["reasonWording"], 600),
        claimSentDate: text(d["claimSentDate"], 10),
        denialDate: text(d["denialDate"], 10),
        acknowledged: d["acknowledged"] === true
      };
    })(),
    ...optional("paymentMethod", 120),
    ...Array.isArray(raw["expenses"]) ? {
      expenses: raw["expenses"].slice(0, 20).map((e) => {
        const r = asRecord(e);
        return {
          description: text(r["description"], 120),
          amount: text(r["amount"], 40)
        };
      }).filter((e) => e.description)
    } : {},
    ...today ? { today, letterDate: today } : {},
    checker: {
      country: oneOf(rawChecker["country"], COUNTRIES, "checker.country"),
      issue: oneOf(rawChecker["issue"], ISSUES, "checker.issue"),
      delay: oneOf(rawChecker["delay"], DELAYS, "checker.delay"),
      distance: oneOf(rawChecker["distance"], DISTANCES, "checker.distance"),
      size: oneOf(rawChecker["size"], SIZES, "checker.size"),
      notice: oneOf(rawChecker["notice"], NOTICES, "checker.notice"),
      ticketPrice: text(rawChecker["ticketPrice"], 12).replace(/[^0-9.]/g, ""),
      acceptedRebooking: typeof accepted === "boolean" ? accepted : null,
      passengers: 1 + additionalPassengers.length,
      cause: optionalOneOf(rawChecker["cause"], CAUSES, "unsure"),
      intraRegion: typeof rawChecker["intraRegion"] === "boolean" ? rawChecker["intraRegion"] : null,
      reroute: optionalOneOf(rawChecker["reroute"], REROUTES, "unsure"),
      usTrip: optionalOneOf(rawChecker["usTrip"], US_TRIPS, "unsure"),
      deniedDelay: optionalOneOf(
        rawChecker["deniedDelay"],
        DENIED_DELAYS,
        "unsure"
      )
    }
  };
}
function buildPackArchive(tier, rawInputs, today) {
  const pack = generateClaimPack(packInputFromOrder(tier, rawInputs, today));
  return {
    bytes: zipStored(
      pack.files.map((file) => ({ name: file.fileName, data: file.bytes }))
    ),
    fileNames: pack.files.map((file) => file.fileName)
  };
}
function checkPackInputs(tier, rawInputs, today) {
  try {
    generateClaimPack(packInputFromOrder(tier, rawInputs, today));
    return { ok: true };
  } catch (err) {
    const message = err instanceof Error ? err.message : "";
    return {
      ok: false,
      reason: message.includes("does not say this flight may be eligible") ? "pack_not_eligible" : "pack_details_invalid"
    };
  }
}
export {
  buildPackArchive,
  checkPackInputs,
  packInputFromOrder
};
