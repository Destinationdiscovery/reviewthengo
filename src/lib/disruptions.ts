// Lasting disruption pages: major events only. Add an entry only with
// saved daily board files behind it. No entry means the address is a 404.
export type DisruptionEvent = {
  slug: string;
  name: string;
  dates: string;
  airports: string[];
  directAnswer: string;
  verifiedRows: number;
  verifiedDate: string;
  ruleNote: string;
  updates: { date: string; note: string }[];
  ended: boolean;
  modified: string;
};
export const DISRUPTION_EVENTS: DisruptionEvent[] = [];
export function findDisruption(slug: string) {
  return DISRUPTION_EVENTS.find((e) => e.slug === slug);
}
