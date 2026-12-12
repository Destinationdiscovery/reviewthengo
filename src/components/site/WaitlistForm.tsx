// Optional waitlist signup for ReviewThenGo.
//
// There is no backend and no paid email service behind this form, so the
// only honest working option is mailto: the button opens the visitor's own
// email app with a prefilled message to reviewthengo@gmail.com. Nothing is
// sent until the visitor presses send in their email app, and nothing is
// collected by this site itself. The checker is separate: checker inputs
// are never sent or saved, and joining this waitlist is optional.
// No em dashes in any copy on this site.

import { useState, type FormEvent } from "react";
import { CONTACT_EMAIL, trackSiteEvent } from "@/lib/site";

export default function WaitlistForm({
  source,
  deadline,
}: {
  source: "claim-pack" | "checker-result";
  deadline?: string;
}) {
  const [email, setEmail] = useState("");
  const [wantPack, setWantPack] = useState(true);
  const [wantReminder, setWantReminder] = useState(source === "checker-result");
  const [opened, setOpened] = useState(false);
  const [error, setError] = useState("");

  function buildMailto() {
    const wants: string[] = [];
    if (wantPack) wants.push("tell me when the Claim Pack launches");
    if (wantReminder) wants.push("remind me about my claim deadline");
    const subject = "ReviewThenGo waitlist";
    const lines = [
      "Hello ReviewThenGo,",
      "",
      `Please add me to the waitlist to ${wants.join(" and ")}.`,
    ];
    if (email.trim()) lines.push(`My email address is: ${email.trim()}`);
    if (wantReminder) {
      lines.push(
        deadline
          ? `My claim deadline is: ${deadline}`
          : "My claim deadline is: [please add your deadline date]",
      );
    }
    lines.push(
      "",
      "I understand you will only use my email address for this, and that I can ask you to delete it at any time.",
    );
    return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(lines.join("\n"))}`;
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError(
        "That email address does not look complete. Check it, or leave the box empty and send from the address you want us to use.",
      );
      return;
    }
    if (!wantPack && !wantReminder) {
      setError(
        "Tick at least one box, or do not join the waitlist. It is optional.",
      );
      return;
    }
    setError("");
    // Fixed source label only, never the email address typed above.
    trackSiteEvent("waitlist_click", { source });
    setOpened(true);
    window.location.href = buildMailto();
  }

  const idPrefix =
    source === "claim-pack" ? "waitlist-pack" : "waitlist-checker";

  return (
    <div className="pack-cta">
      <h3>Optional: join the Claim Pack waitlist</h3>
      <p>
        The Claim Pack is not for sale yet. If you want one email when it
        launches, or a reminder before your claim deadline, you can join this
        optional waitlist. It is separate from the checker: nothing you type
        into the checker is sent or saved, whether you join or not.
      </p>
      <p>
        How it works, plainly: this form opens your own email app with a
        prefilled message to {CONTACT_EMAIL}. Nothing is sent until you press
        send in your email app, and this site collects nothing itself. We only
        use your email address to tell you when the Claim Pack launches and, if
        you ask, to remind you about your claim deadline. No newsletter, and we
        do not sell your address. Ask us to delete it at any time. See the{" "}
        <a href="/privacy-policy">privacy policy</a>.
      </p>
      <form onSubmit={onSubmit} noValidate>
        <div className="field">
          <label htmlFor={`${idPrefix}-email`}>
            Your email address (optional, included in the message)
          </label>
          <input
            id={`${idPrefix}-email`}
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            style={{
              display: "block",
              width: "100%",
              maxWidth: "26em",
              padding: "10px 12px",
              marginTop: 6,
              font: "inherit",
            }}
          />
          <p className="hint">
            You can also leave this empty. The address you send from is the one
            we would reply to.
          </p>
        </div>
        <div className="field">
          <label
            htmlFor={`${idPrefix}-pack`}
            style={{ display: "block", marginBottom: 8 }}
          >
            <input
              id={`${idPrefix}-pack`}
              type="checkbox"
              checked={wantPack}
              onChange={(e) => setWantPack(e.target.checked)}
            />{" "}
            Tell me when the Claim Pack launches
          </label>
          <label htmlFor={`${idPrefix}-reminder`} style={{ display: "block" }}>
            <input
              id={`${idPrefix}-reminder`}
              type="checkbox"
              checked={wantReminder}
              onChange={(e) => setWantReminder(e.target.checked)}
            />{" "}
            Remind me about my claim deadline
            {deadline ? ` (${deadline})` : ""}
          </label>
        </div>
        {error ? (
          <p className="hint" role="alert">
            {error}
          </p>
        ) : null}
        <div className="btns">
          <button className="btn solid" type="submit">
            Open my email app to join the waitlist
          </button>
        </div>
        {opened ? (
          <p className="hint">
            Your email app should have opened with the message ready. Press send
            there to join. If nothing opened, email us directly at{" "}
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> with the
            subject &ldquo;ReviewThenGo waitlist&rdquo;.
          </p>
        ) : null}
      </form>
    </div>
  );
}
