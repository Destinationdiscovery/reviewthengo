// Airport page identity: slugs, titles, descriptions, FAQs and the
// region rule summary for the 54 launch airport pages (/flights/...).
// Pure module with no imports, so scripts/generate-sitemap.ts can use the
// same slug logic as the app and the sitemap can never drift from the
// routes. The airport list itself lives in the board data
// (public/data/board/index.json, bundled copy in
// src/data/board/latest-index.json); nothing per-airport is hand-kept here.

export type LaunchAirport = {
  region: string; // Europe, UK, Canada, USA in the board index
  airport_name: string;
  iata: string;
  icao?: string;
  city: string;
  country: string;
  tier?: string;
};

export const REGION_ORDER = ["Europe", "UK", "Canada", "USA"] as const;

export function regionLabel(region: string): string {
  return region === "US" ? "USA" : region;
}

// "Toronto Pearson International Airport" -> "Toronto Pearson"
// "London Heathrow Airport" -> "London Heathrow"
// "Amsterdam Airport Schiphol" -> "Amsterdam Schiphol"
export function shortAirportName(airport: LaunchAirport): string {
  return airport.airport_name
    .replace(/\s+International Airport$/i, "")
    .replace(/\s+Airport$/i, "")
    .replace(/\s+Airport\s+/i, " ")
    .trim();
}

export function slugify(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

// /flights/toronto-pearson-yyz, /flights/london-heathrow-lhr
export function airportSlug(airport: LaunchAirport): string {
  return `${slugify(shortAirportName(airport))}-${airport.iata.toLowerCase()}`;
}

export function airportPath(airport: LaunchAirport): string {
  return `/flights/${airportSlug(airport)}`;
}

// Exact canonical slug, a bare code (/flights/yyz) or any slug ending in
// the code all resolve to the airport; the route redirects the
// non-canonical forms to airportPath().
export function findAirport(
  slug: string,
  airports: LaunchAirport[],
): LaunchAirport | undefined {
  const wanted = slug.toLowerCase();
  return (
    airports.find((a) => airportSlug(a) === wanted) ??
    airports.find(
      (a) =>
        wanted === a.iata.toLowerCase() ||
        wanted.endsWith(`-${a.iata.toLowerCase()}`),
    )
  );
}

export type RegionRule = {
  label: string;
  ruleName: string;
  amounts: string;
  topAmount: string;
  deadline: string;
  summary: string;
};

// Amounts and deadlines as already stated on the homepage and checker.
// General information only; compensation is always "may apply".
export function regionRule(region: string): RegionRule {
  switch (regionLabel(region)) {
    case "Europe":
      return {
        label: "Europe",
        ruleName: "EU261",
        amounts: "EUR 250, 400 or 600 by distance",
        topAmount: "EUR 600",
        deadline:
          "the time limit is set by the national law of the country you claim in, often 2 to 6 years",
        summary:
          "Flights departing Europe fall under EU261. If you arrive 3 hours or more late and the cause qualifies, compensation of EUR 250, 400 or 600 per passenger may apply, by distance, on top of rebooking or a refund and care while you wait. Weather and other extraordinary circumstances usually do not pay cash compensation, but rebooking and refund rights still apply.",
      };
    case "UK":
      return {
        label: "UK",
        ruleName: "UK261",
        amounts: "GBP 220, 350 or 520 by distance",
        topAmount: "GBP 520",
        deadline:
          "UK261 sets no fixed deadline for writing to the airline, so file as soon as possible",
        summary:
          "Flights departing the UK fall under UK261. If you arrive 3 hours or more late and the cause qualifies, compensation of GBP 220, 350 or 520 per passenger may apply, by distance, on top of rebooking or a refund and care while you wait. Weather and other extraordinary circumstances usually do not pay cash compensation, but rebooking and refund rights still apply.",
      };
    case "Canada":
      return {
        label: "Canada",
        ruleName: "Canada APPR",
        amounts:
          "CAD 400, 700 or 1,000 on a large airline for arrival delays of 3, 6 and 9 hours",
        topAmount: "CAD 1,000",
        deadline: "claim in writing within 1 year of your flight date",
        summary:
          "Flights departing Canada fall under Canada's Air Passenger Protection Regulations (APPR). On a large airline, arrival delays of 3, 6 and 9 hours may qualify for CAD 400, 700 or 1,000 per passenger, depending on how late you arrived and why. Weather is normally outside the airline's control, so cash compensation may not apply even for a long weather delay, while rebooking, care and in some cases a refund still may.",
      };
    default:
      return {
        label: "USA",
        ruleName: "US DOT rules",
        amounts:
          "a refund for a cancelled flight you choose not to take, and up to USD 2,150 if you were bumped from an oversold flight",
        topAmount: "USD 2,150 if bumped",
        deadline:
          "refunds follow their own rules, with no fixed cash payment for a delay alone",
        summary:
          "Flights departing the USA fall under US DOT rules. There is no fixed cash payment for a delay alone. A cancelled flight you choose not to take generally means an automatic refund, and being bumped from an oversold flight may qualify for up to USD 2,150 per passenger. Care such as meals and a hotel depends on the airline's own commitments.",
      };
  }
}

// Search snippets truncate long titles and descriptions, so both stay
// inside 60 / 160 characters for every airport: the full airport name
// where it fits, the city where a long name would push past the limit.
// Country wording only, no rule names up front.
export function airportTitle(airport: LaunchAirport): string {
  const name = shortAirportName(airport);
  const candidates = [
    `${name} (${airport.iata}) Delayed & Cancelled Flights Today`,
    `${name} (${airport.iata}) Delayed & Cancelled Today`,
    `${airport.city} (${airport.iata}) Delayed & Cancelled Flights Today`,
    `${airport.city} (${airport.iata}) Delayed & Cancelled Today`,
  ];
  return candidates.find((c) => c.length <= 60) ?? candidates[3]!;
}

export function airportDescription(airport: LaunchAirport): string {
  const rule = regionRule(airport.region);
  const build = (place: string) =>
    `Delayed and cancelled flights today at ${place} (${airport.iata}). Spot your flight and check free if you may be owed up to ${rule.topAmount}. No payout is promised.`;
  const full = build(shortAirportName(airport));
  return full.length <= 160 ? full : build(airport.city);
}

export function airportFaq(airport: LaunchAirport): { q: string; a: string }[] {
  const name = shortAirportName(airport);
  const rule = regionRule(airport.region);
  return [
    {
      q: `My flight from ${name} (${airport.iata}) was cancelled. What happens now?`,
      a: `Keep your booking confirmation, boarding pass and the cancellation notice, and note when you actually arrived at your final destination, including on any rebooked flight. Under ${rule.ruleName}, compensation may apply on top of rebooking or a refund, depending on the cause and how late you finally arrived. Run the free checker to see what may apply to your flight. No payout is promised. The airline decides your claim.`,
    },
    {
      q: `How much compensation may apply for a delayed flight from ${airport.iata}?`,
      a: `It depends on how late you arrived and why. For flights departing ${name}, ${rule.ruleName} sets ${rule.amounts}, per passenger, children included, when the conditions are met. A meal voucher is care while you wait, not compensation. The free checker works through your flight.`,
    },
    {
      q: `How long do I have to claim for a flight from ${name}?`,
      a: `For ${rule.ruleName}, ${rule.deadline}. Older flight? Use the compensation checker to see if you may be eligible for compensation, and the checker names your deadline. General information only, not legal advice.`,
    },
    {
      q: `My ${airport.iata} flight is not on the board. Can I still check it?`,
      a: `Yes. The board lists verified delayed and cancelled flights tracked daily for the launch airports, and a flight can be missing from a day's board without meaning it ran on time. Confirm live status with your airline, and run the free checker either way: your flight may still qualify.`,
    },
  ];
}
