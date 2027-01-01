import DenialHelp from "@/components/site/DenialHelp";

export default function DeniedClaimPage({ airline, pattern, extra }: { airline: string; pattern: string; extra?: string }) {
  const letter = `Subject: Please review my denied claim, booking [code], flight [number], [date]

Hi ${airline} team,

I am asking you to review your denial of my compensation claim for flight [number] on [date], booking [code]. I was told of the disruption [when], and I arrived at [destination] [hours] late.

Your reply said [quote their reason exactly]. Please send the specific evidence for that reason and the exact rule you relied on.

Under Canada Air Passenger Protection Regulations, a large airline pays CAD 400 for arrival 3 to under 6 hours late, CAD 700 for 6 to under 9 hours, and CAD 1,000 for 9 hours or more, when the disruption was within the airline control, not required for safety, and notice was 14 days or less. On my facts the amount is CAD [amount] per passenger.

Please pay CAD [total] or explain in writing why each condition does not apply. I am keeping this letter and your reply for a Canadian Transportation Agency complaint if this is not resolved within 30 days of my written claim.

Thanks,
[Name, phone, email]`;
  return (
    <main><div className="wrap toolhead">
      <p className="eyebrow">Denied claim help</p>
      <h1>{airline} denied your claim? What to do next</h1>
      <p className="lede">A denial is not always the end. Reply in writing and ask {airline} to name the exact reason for the disruption, the rule it relied on, and the evidence behind that reason.</p>
      <p>Check three things before you accept: were you told 14 days or less before departure, did you arrive 3 hours or more late, and was the cause within {airline} control and not required for safety. If all three fit, Canada large-airline compensation is CAD 400, 700 or 1,000 by arrival delay. File with the airline within 1 year of the flight. If {airline} has not resolved your written claim after 30 days, you can complain free to the Canadian Transportation Agency, unless a court is dealing with the same dispute or has decided it.</p>
      {extra ? <p>{extra}</p> : null}
      <h2 className="s">Free reply letter</h2>
      <p>Copy, fill the brackets, keep proof you sent it. No payout is promised. The airline decides your claim.</p>
      <pre style={{ whiteSpace: "pre-wrap" }}>{letter}</pre>
      <h2 className="s">Next steps</h2>
      <ol><li>Save denial, notices, boarding pass, receipts and timestamps.</li><li>Send the reply in writing and note the date.</li><li>Check dates with the <a href="/claim-deadline-calculator">deadline calculator</a>.</li><li>After 30 days unresolved, use the Canadian Transportation Agency complaint route.</li></ol>
      <p>Read <a href="/canada-flight-delay-compensation">Canada flight delay compensation</a>, the <a href="/free-guide#ca">free guide</a>, and <a href="/bill-c-31-air-passenger-complaints">Bill C-31 complaints explained</a>. Or <a href="/claim-checker">check your flight free</a>.</p>
      <DenialHelp airline={airline} source={`${airline.toLowerCase().replaceAll(" ", "-")}-denied-page`} pattern={pattern} />
      <p className="hint">Sources checked Jan 1, 2027: <a href="https://protection-passager-passenger.otc-cta.gc.ca/en/when-an-issue-happens/flight-delays-and-cancellations">Canadian Transportation Agency flight delays and cancellations</a>; <a href="https://laws.justice.gc.ca/eng/regulations/SOR-2019-150/page-3.html">Air Passenger Protection Regulations</a>. General information only, not legal advice.</p>
    </div></main>
  );
}
