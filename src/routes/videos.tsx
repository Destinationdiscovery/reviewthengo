import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import ExplainerVideo from "@/components/site/ExplainerVideo";
import toolsCss from "../tools.css?url";

const TITLE =
  "Delayed or Cancelled Flight Videos: Plain Answers | ReviewThenGo";
const DESCRIPTION =
  "Short videos for delayed flights today and cancelled flights today: what happens next, flight delayed compensation, and travel insurance claim denied. Captions and transcripts included.";

const FAQ = [
  {
    q: "Are these videos free to watch?",
    a: "Yes. Every video is free, with captions on screen and a full transcript under the player. No email and no account.",
  },
  {
    q: "Where do I check my own flight?",
    a: "Spot it on the delayed and cancelled flights today board at reviewthengo.com/flight-status, then use the one flight checker. It asks where did your flight start, Europe, the UK, Canada or the USA, then only that rule's questions. It is free and nothing you type is sent or saved.",
  },
  {
    q: "What if my travel insurance claim was denied?",
    a: "Watch the appeal video, then read the travel insurance claim denied page for the step by step appeal, a model letter, and the free escalation routes in Europe, the UK, Canada, and the USA.",
  },
];

// VideoObject schema deliberately stays on each matching content page, not
// on this hub, so search engines keep one canonical video page per video.
// This page is the Watch section index: players, transcripts, and links.
const VIDEOS = [
  {
    heading: "Watch: my flight was cancelled, what happens now",
    src: "/videos/my-flight-was-cancelled.mp4",
    poster: "/videos/my-flight-was-cancelled-poster.jpg",
    label: "Video: my flight was cancelled, what happens now",
    durationText: "48 seconds",
    summary:
      "Rebooking or a refund first, voucher warning, meals and hotel if you are stuck, and why compensation may also apply. The video uses a Canada example, the page covers Europe, the UK, Canada and the USA.",
    pageHref: "/my-flight-was-cancelled",
    pageLabel: "Read: my flight was cancelled, what happens now",
    transcript:
      "My flight was cancelled. What happens now? First, do not just walk away, and do not rebook yourself before you ask. In Canada, the airline usually has to offer you a choice. Rebooking on the next available flight, even on another airline in some cases, or a refund if you no longer want to travel. Do not accept a voucher before you know your options, because a voucher can be worth less than cash. Ask about meals, a hotel, and transport if you are stuck overnight. Compensation may also apply, depending on why it was cancelled and how late you finally arrive. Keep your boarding pass, receipts, screenshots, and every message from the airline. Then check your flight free at ReviewThenGo.com. It takes about a minute, and it tells you your deadline.",
  },
  {
    heading: "Watch: do I get money back for a delayed flight?",
    src: "/videos/do-i-get-money-back-delayed-flight.mp4",
    poster: "/videos/do-i-get-money-back-delayed-flight-poster.jpg",
    label: "Video: do I get money back for a delayed flight",
    durationText: "46 seconds",
    summary:
      "Arrival delay is what counts, 3 hours or more can matter in Europe, the UK and Canada, and the reason for the delay can change the answer. The video uses a Canada example.",
    pageHref: "/do-i-get-money-back-delayed-flight",
    pageLabel: "Read: do I get money back for a delayed flight?",
    transcript:
      "Do I get money back for a delayed flight? Sometimes, yes, and the amount can be more than your ticket. It depends on how late you arrive at your final destination, not just when you took off. In Canada, compensation may apply when you arrive three hours late or more, and the reason was within the airline's control. The longer the delay, the higher it can go. Weather and safety issues can change the answer, so the details matter. You may also be owed meals, a hotel, or a refund if you choose not to travel after a long delay. Keep proof of your actual arrival time, your boarding pass, and every receipt. Then check your delay free at ReviewThenGo.com, before the deadline passes.",
  },
  {
    heading: "Watch: travel insurance claim denied, how to appeal",
    src: "/videos/travel-insurance-claim-denied.mp4",
    poster: "/videos/travel-insurance-claim-denied-poster.jpg",
    label: "Video: travel insurance claim denied, how to appeal",
    durationText: "48 seconds",
    summary:
      "Read the exact denial reason, gather proof, appeal point by point, ask for the final decision in writing, then escalate for free.",
    pageHref: "/travel-insurance-claim-denied",
    pageLabel: "Read: travel insurance claim denied, what to do",
    transcript:
      "Travel insurance claim denied? Do not stop at the first no. Many denials come down to missing paperwork, a deadline, or a policy section that does not fit your facts. Read the denial letter, and find the exact reason and the policy section they used. Then gather your proof: receipts, medical notes, airline messages, booking confirmations, and a simple timeline of what happened. Write a short, calm appeal that answers that reason point by point, and attach the missing documents. Keep copies of everything you send. If the insurer still says no, ask for the final decision in writing. Then you can escalate to the ombudsman or regulator for your country. Start with the free guide at ReviewThenGo.com.",
  },
];

export const Route = createFileRoute("/videos")({
  head: () =>
    pageHead({
      title: TITLE,
      description: DESCRIPTION,
      path: "/videos",
      modified: "2026-12-18",
      css: toolsCss,
      crumbs: [
        { name: "Home", path: "/" },
        { name: "Videos", path: "/videos" },
      ],
      faq: FAQ,
    }),
  component: VideosPage,
});

function VideosPage() {
  return (
    <main>
      <div className="wrap toolhead">
        <p className="eyebrow">Delayed and cancelled flights today</p>
        <h1>Delayed or cancelled? Short videos, plain answers.</h1>
        <p className="lede">
          A meal voucher is not the whole story. Flight cancelled, flight
          delayed, or travel insurance claim denied? Start with the short video
          for your problem, then read the full page under it. Where your flight
          started, Europe, the UK, Canada or the USA, decides which rule to
          check. Captions are on screen, transcripts are included, and every
          video is free.
        </p>
        <div className="btns">
          <a className="btn solid" href="/flight-status">
            See delayed and cancelled flights today
          </a>
          <a className="btn" href="/claim-checker">
            Check my flight, free
          </a>
          <a className="btn" href="/travel-insurance-help">
            Travel insurance help
          </a>
        </div>
      </div>
      <div className="wrap">
        <div className="video-grid">
          {VIDEOS.map((v) => (
            <article className="video-card" key={v.src}>
              <ExplainerVideo
                heading={v.heading}
                src={v.src}
                poster={v.poster}
                label={v.label}
                durationText={v.durationText}
                transcript={v.transcript}
              />
              <p>{v.summary}</p>
              <div className="btns">
                <a className="btn solid" href={v.pageHref}>
                  {v.pageLabel}
                </a>
              </div>
            </article>
          ))}
        </div>

        <h2 className="s">More videos are coming.</h2>
        <p>
          This section grows as new explainers are made, one real question at a
          time. Until then, the{" "}
          <a href="/free-guide">free guide</a> covers the claim steps in full,
          and <a href="/travel-insurance-help">travel insurance help</a> covers
          the insurance side.
        </p>

        <h2 className="s">Common questions.</h2>
        <div className="faq">
          {FAQ.map((f) => (
            <div className="faq-item" key={f.q}>
              <h3>{f.q}</h3>
              <p>{f.a}</p>
            </div>
          ))}
        </div>

        <p className="hint">
          Videos checked Dec 12, 2026. General information only, not legal
          advice. The airline or insurer decides your claim, and no video here
          promises a payout.
        </p>
      </div>
    </main>
  );
}
