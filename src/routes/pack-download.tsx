// Claim Pack download landing page. The token in the link is only checked
// when the buyer presses the button, so email link scanners that prefetch
// the page cannot burn one of the 5 downloads.

import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { requestPackDownload } from "@/lib/stripe";
import toolsCss from "../tools.css?url";

export const Route = createFileRoute("/pack-download")({
  head: () =>
    pageHead({
      title: "Download your Claim Pack | ReviewThenGo",
      description:
        "Download your ReviewThenGo Claim Pack. The link works for 7 days and up to 5 downloads.",
      path: "/pack-download",
      modified: "2026-12-18",
      css: toolsCss,
      noindex: true,
    }),
  component: PackDownloadPage,
});

const ERROR_COPY: Record<string, string> = {
  invalid_token:
    "This download link is not valid. Use the link from your order email, or contact reviewthengo@gmail.com.",
  expired:
    "This download link has expired. Reply to your order email and we will send a new one.",
  download_limit_reached:
    "This link has reached its 5 downloads. Reply to your order email if you still need the pack.",
  revoked:
    "This download link no longer works, for example after a refund. Contact reviewthengo@gmail.com if you think this is wrong.",
  pack_not_ready:
    "Your pack is still being prepared. Wait a few minutes and try again; this attempt did not use one of your downloads.",
};

function PackDownloadPage() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [remaining, setRemaining] = useState<number | null>(null);

  async function download() {
    const token = new URLSearchParams(window.location.search).get("token");
    if (!token) {
      setError(ERROR_COPY["invalid_token"] ?? "");
      return;
    }
    setBusy(true);
    setError("");
    try {
      const result = await requestPackDownload(token);
      setRemaining(result.downloadsRemaining);
      window.location.href = result.url;
    } catch (err) {
      const code = err instanceof Error ? err.message : "";
      setError(
        ERROR_COPY[code] ??
          "The download could not start. Please try again in a few minutes.",
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <main>
      <div className="wrap toolhead">
        <p className="eyebrow">Claim Pack</p>
        <h1>Download Your Pack.</h1>
        <p className="lede">
          Your link works for 7 days from purchase and up to 5 downloads. Save
          the files somewhere safe once they arrive.
        </p>
        <p>
          <button type="button" disabled={busy} onClick={download}>
            {busy ? "Preparing your download..." : "Download my pack"}
          </button>
        </p>
        {remaining !== null ? (
          <p className="hint">
            Download started. {remaining}{" "}
            {remaining === 1 ? "download" : "downloads"} left on this link.
          </p>
        ) : null}
        {error ? (
          <p className="note" role="alert">
            {error}
          </p>
        ) : null}
        <p className="hint">
          General information only, not legal advice. The airline decides your
          claim.
        </p>
      </div>
    </main>
  );
}
