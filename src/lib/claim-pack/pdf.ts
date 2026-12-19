// Minimal dependency-free PDF writer for Claim Pack documents.
//
// The repo has no jspdf or similar library, and the pack must generate
// offline and on the server, so this writes a small valid PDF 1.4 file by
// hand: A4 pages, Helvetica and Helvetica-Bold (standard PDF fonts, nothing
// to embed), WinAnsi text, uncompressed content streams, and a correct
// cross-reference table. Keep it that way unless a real PDF library is
// added to package.json for another reason.

import type { PackBlock, PackDocument } from "./types";

const PAGE_WIDTH = 595; // A4 in points
const PAGE_HEIGHT = 842;
const MARGIN = 56;
const TEXT_WIDTH = PAGE_WIDTH - MARGIN * 2;

interface Line {
  text: string;
  font: "F1" | "F2"; // F1 Helvetica, F2 Helvetica-Bold
  size: number;
  leading: number;
  spaceBefore: number;
  indent: number;
}

/** Map characters outside WinAnsi to safe equivalents, keep the rest. */
function toWinAnsi(text: string): string {
  const mapped = text
    .replace(/[‘’]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/–/g, "-")
    .replace(/—/g, "-")
    .replace(/…/g, "...")
    .replace(/☐/g, "[ ]")
    .replace(/☑/g, "[x]");
  return Array.from(mapped, (ch) =>
    ch === "€" || ch === "•" || ch.charCodeAt(0) <= 0xff ? ch : "?",
  ).join("");
}

/** Encode a string as WinAnsi bytes. Euro is 0x80 and bullet is 0x95 there. */
function winAnsiBytes(text: string): number[] {
  const bytes: number[] = [];
  for (const ch of toWinAnsi(text)) {
    if (ch === "€") bytes.push(0x80);
    else if (ch === "•") bytes.push(0x95);
    else bytes.push(ch.charCodeAt(0) & 0xff);
  }
  return bytes;
}

function escapePdfText(text: string): string {
  return text
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)");
}

/** Rough Helvetica character width so wrapping fits the text column. */
function wrap(text: string, size: number, indent: number): string[] {
  const maxChars = Math.max(
    20,
    Math.floor((TEXT_WIDTH - indent) / (size * 0.5)),
  );
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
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

function blocksToLines(documents: PackDocument[]): Line[] {
  const lines: Line[] = [];
  documents.forEach((doc, docIndex) => {
    if (docIndex > 0) {
      lines.push({
        text: "\f",
        font: "F1",
        size: 11,
        leading: 0,
        spaceBefore: 0,
        indent: 0,
      });
    }
    for (const block of doc.blocks) {
      lines.push(...blockToLines(block));
    }
  });
  return lines;
}

function blockToLines(block: PackBlock): Line[] {
  switch (block.kind) {
    case "heading": {
      const size = block.level === 1 ? 17 : 13;
      return wrap(block.text, size, 0).map((text, i) => ({
        text,
        font: "F2" as const,
        size,
        leading: size + 5,
        spaceBefore: i === 0 ? (block.level === 1 ? 6 : 14) : 0,
        indent: 0,
      }));
    }
    case "paragraph":
      return wrap(block.text, 11, 0).map((text, i) => ({
        text,
        font: "F1" as const,
        size: 11,
        leading: 15,
        spaceBefore: i === 0 ? 8 : 0,
        indent: 0,
      }));
    case "bullets":
    case "checklist": {
      const out: Line[] = [];
      for (const item of block.items) {
        const prefix = block.kind === "checklist" ? "[ ] " : "- ";
        wrap(item, 11, 18).forEach((text, i) => {
          out.push({
            text: i === 0 ? prefix + text : text,
            font: "F1",
            size: 11,
            leading: 15,
            spaceBefore: i === 0 ? 4 : 0,
            indent: i === 0 ? 0 : 18,
          });
        });
      }
      return out;
    }
  }
}

function paginate(lines: Line[]): Line[][] {
  const pages: Line[][] = [];
  let page: Line[] = [];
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

function pageContent(page: Line[]): number[] {
  let stream = "";
  let y = PAGE_HEIGHT - MARGIN;
  for (const line of page) {
    y -= line.spaceBefore + line.leading;
    stream += `BT /${line.font} ${line.size} Tf ${MARGIN + line.indent} ${y.toFixed(1)} Td (${escapePdfText(toWinAnsi(line.text))}) Tj ET\n`;
  }
  return winAnsiBytes(stream);
}

/** Render one or more pack documents as a single PDF file. */
export function renderPdf(documents: PackDocument[]): Uint8Array {
  const pages = paginate(blocksToLines(documents));

  // Object layout: 1 catalog, 2 pages, 3 and 4 fonts, then per page a
  // page object and a content object.
  const objects: number[][] = [];
  const pageObjectIds = pages.map((_, i) => 5 + i * 2);
  const push = (text: string) => objects.push(winAnsiBytes(text));

  push("<< /Type /Catalog /Pages 2 0 R >>");
  push(
    `<< /Type /Pages /Kids [${pageObjectIds.map((id) => `${id} 0 R`).join(" ")}] /Count ${pages.length} >>`,
  );
  push(
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>",
  );
  push(
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>",
  );
  pages.forEach((page, i) => {
    const contentId = 6 + i * 2;
    push(
      `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PAGE_WIDTH} ${PAGE_HEIGHT}] ` +
        `/Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${contentId} 0 R >>`,
    );
    const content = pageContent(page);
    const header = winAnsiBytes(`<< /Length ${content.length} >>\nstream\n`);
    const footer = winAnsiBytes("\nendstream");
    objects.push([...header, ...content, ...footer]);
  });

  const out: number[] = [];
  const append = (bytes: number[]) => out.push(...bytes);
  const appendText = (text: string) => append(winAnsiBytes(text));

  appendText("%PDF-1.4\n");
  const offsets: number[] = [];
  objects.forEach((body, i) => {
    offsets.push(out.length);
    appendText(`${i + 1} 0 obj\n`);
    append(body);
    appendText("\nendobj\n");
  });

  const xrefStart = out.length;
  appendText(`xref\n0 ${objects.length + 1}\n`);
  appendText("0000000000 65535 f \n");
  for (const offset of offsets) {
    appendText(`${String(offset).padStart(10, "0")} 00000 n \n`);
  }
  appendText(
    `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF\n`,
  );
  return new Uint8Array(out);
}
