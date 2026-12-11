import { createFileRoute } from "@tanstack/react-router";
import { CONTACT_EMAIL } from "@/lib/site";
import { pageHead } from "@/lib/seo";

const TITLE = "Privacy policy | reviewthengo";
const DESCRIPTION =
  "How reviewthengo collects, uses, and protects visitor and subscriber information. What you type into our tools stays in your browser and is not saved.";

export const Route = createFileRoute("/privacy-policy")({
  head: () =>
    pageHead({
      title: TITLE,
      description: DESCRIPTION,
      path: "/privacy-policy",
      modified: "2026-12-10",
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
      <h1>Privacy policy</h1>
      <p className="when">Last updated: December 2026</p>

      <h2>1. Information we collect</h2>
      <p>
        We collect information automatically when you visit the site: the pages you view, your
        browser type, and your IP address, through Google Analytics. We also record anonymous
        counts of how the site is used: a random session ID stored in your browser for that
        visit, the pages visited, and how long each page was viewed, plus anonymous measurements
        of page loading speed. We do not ask for your name or email address, and there is no
        account or email signup on this site. The only personal information we receive is what
        you send us yourself if you email us.
      </p>

      <h2>2. Information you type into our tools</h2>
      <p>
        The free checker runs in your browser. What you type into it, such as flight dates,
        airlines, and delay details, is not sent to us and is not saved. It is gone when you
        close or reload the page. We record only an anonymous count that the checker was used,
        never what you typed or which answers you chose. If you copy your result, it goes to
        your own device.
      </p>

      <h2>3. How we use your information</h2>
      <p>
        We use this information to run and improve the site, to respond to messages you send
        us, and to understand how the site is used. We do not sell your information, and we do
        not use it to send you marketing, because we do not collect your email address.
      </p>

      <h2>4. Cookies and tracking</h2>
      <p>
        We use Google Analytics to understand how the site is used. Google Analytics uses
        cookies. The site also loads Google AdSense, which can use cookies to serve and measure
        ads. We also store a random session ID in your browser for the length of your visit, so
        we can count visits and time on each page without identifying you. That ID is removed
        when you close the tab. You can block cookies in your browser settings, but parts of
        the site may not work as intended.
      </p>

      <h2>5. Third-party services</h2>
      <p>
        The site links to third-party websites, including government and travel sites. They have
        their own privacy policies, and we are not responsible for their practices.
      </p>

      <h2>6. Data security</h2>
      <p>
        We take reasonable steps to protect your information. No method of transmission over the
        internet is completely secure, so we cannot guarantee absolute security.
      </p>

      <h2>7. Your rights</h2>
      <p>
        You can ask to see, correct, or delete your personal information at any time.
      </p>

      {CONTACT_EMAIL ? (
        <>
          <h2>8. Contact us</h2>
          <p>
            Questions about this policy: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          </p>
        </>
      ) : null}
    </main>
  );
}
