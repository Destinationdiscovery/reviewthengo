import { createFileRoute } from "@tanstack/react-router";
import { PAGE_DATES } from "@/lib/page-dates";
import { CONTACT_EMAIL } from "@/lib/site";
import { pageHead } from "@/lib/seo";

const TITLE = "Privacy Policy | ReviewThenGo";
const DESCRIPTION =
  "How ReviewThenGo collects, uses, and protects visitor information. Checker inputs stay in your browser and are not saved. The waitlist is optional and by email.";

export const Route = createFileRoute("/privacy-policy")({
  head: () =>
    pageHead({
      title: TITLE,
      description: DESCRIPTION,
      path: "/privacy-policy",
      modified: PAGE_DATES["/privacy-policy"],
      crumbs: [
        { name: "Home", path: "/" },
        { name: "Privacy policy", path: "/privacy-policy" },
      ],
    }),
  component: PrivacyPolicy,
});

function PrivacyPolicy() {
  return (
    <main className="plain">
      <h1>Privacy Policy</h1>
      <p className="when">Last updated: December 31, 2026</p>

      <h2>1. Information we collect</h2>
      <p>
        We collect information automatically when you visit the site: the pages
        you view, your browser type, and your IP address, through Google
        Analytics. We also record anonymous counts of how the site is used: a
        random session ID stored in your browser for that visit, the pages
        visited, and how long each page was viewed, plus anonymous measurements
        of page loading speed. There is no account on this site, and you never
        have to give an email address to use the checker or read the guide. The
        only personal information we receive is what you send us yourself if you
        email us, including the optional waitlist described below.
      </p>

      <h2>2. Information you type into our tools</h2>
      <p>
        The free checker runs in your browser. What you type into it, such as
        flight dates, airlines, and delay details, is not sent to us and is not
        saved. It is gone when you close or reload the page. We record only
        anonymous counts of checker stages reached, with broad categories
        such as the country rule, the issue type, and whether the result
        said compensation may apply. We never record your flight date,
        flight number, route, ticket price, passenger count, or anything
        else you type. If you copy your result, it goes to your own device.
      </p>

      <h2>2a. Optional waitlist by email</h2>
      <p>
        The Claim Pack page and the checker result offer an optional waitlist.
        There is no signup form stored on this site and no email service behind
        it. The waitlist button opens your own email app with a prefilled
        message to us, and nothing is sent until you press send in your email
        app. If you send that message, we receive your email address and
        whatever you include in it, such as whether you want a launch notice, a
        deadline reminder, and the deadline date you give us. We use that only
        to tell you when the Claim Pack launches and, if you asked, to remind
        you about your claim deadline. We do not add you to a newsletter, and we
        do not sell your address. You can ask us to delete it at any time by
        emailing us. Joining is optional and separate from the checker: checker
        inputs are never sent to us or saved, whether you join the waitlist or
        not.
      </p>

      <h2>2b. Optional deadline reminder</h2>
      <p>
        The deadline calculator offers an optional saved reminder. If you tick
        consent and save it, we store your email address, flight date, claim
        sent date if entered, calculated deadline dates, country rule, consent
        record, and source tags in our private database (Supabase through
        Lovable). We use it only for one deadline reminder and follow-up about
        that claim. No newsletter. Reminder sending is not switched on yet.
        Records are kept until 90 days after the planning deadline, then
        purged, and you can delete sooner with the delete button after saving
        or by emailing us. Canada and Europe planning dates can be saved;
        UK and USA use the email fallback because no single planning date is shown.
      </p>
      <h2>2c. Claim Pack orders</h2>
      <p>
        If you buy the Claim Pack, the flight details you enter on the Claim
        Pack page are sent to our server so your pack can be written, and are
        stored with your order. Payment is taken by Stripe through Lovable
        Payments: your card details go to the payment provider, never to this
        site, and we receive your email address, the amount and tax paid, and
        payment references. We use these only to generate and deliver your
        pack, email your download link (valid 7 days, up to 5 downloads),
        handle refunds, and keep order records. Download links are stored as
        hashes, not as usable links. You can ask us to delete your order
        details, subject to records we must keep for tax and payment disputes.
      </p>

      <h2>3. How we use your information</h2>
      <p>
        We use this information to run and improve the site, to respond to
        messages you send us, and to understand how the site is used. If you
        join the optional waitlist by email, we use your email address only for
        the launch notice and any deadline reminder you asked for. We do not
        sell your information, and we do not send marketing email beyond that.
      </p>

      <h2>4. Cookies and tracking</h2>
      <p>
        We use Google Analytics to understand how the site is used. Google
        Analytics uses cookies. The site also loads Google AdSense, which can
        use cookies to serve and measure ads. We also store a random session ID
        in your browser for the length of your visit, so we can count visits and
        time on each page without identifying you. That ID is removed when you
        close the tab. You can block cookies in your browser settings, but parts
        of the site may not work as intended.
      </p>

      <h2>5. Third-party services</h2>
      <p>
        The site links to third-party websites, including government and travel
        sites. They have their own privacy policies, and we are not responsible
        for their practices.
      </p>

      <h2>6. Data security</h2>
      <p>
        We take reasonable steps to protect your information. No method of
        transmission over the internet is completely secure, so we cannot
        guarantee absolute security.
      </p>

      <h2>7. Your rights</h2>
      <p>
        You can ask to see, correct, or delete your personal information at any
        time, including removing your email address from the optional waitlist.
      </p>

      {CONTACT_EMAIL ? (
        <>
          <h2>8. Contact us</h2>
          <p>
            Questions about this policy:{" "}
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          </p>
        </>
      ) : null}
    </main>
  );
}

{/* Deadline reminder: claim-only, retained until 90 days after deadline, stop instructions in every reminder. */}
