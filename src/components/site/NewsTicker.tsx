import { useEffect, useMemo, useState } from "react";
import { SITE_URL, trackHomepageCtaIfHome } from "@/lib/site";
import initialTicker from "../../../public/data/news-ticker.json";

export type NewsTickerItem = {
  id: string;
  headline: string;
  text: string;
  source: string;
  sourceUrl: string;
  observedAt: string;
  expiresAt: string;
};

export function currentTickerItems(items: NewsTickerItem[], now = new Date()) {
  return items.filter((item) => {
    const observed = Date.parse(item.observedAt);
    const expires = Date.parse(item.expiresAt);
    return Number.isFinite(observed) && Number.isFinite(expires) && observed <= now.getTime() && expires > now.getTime();
  });
}

export function tickerRelatedLink(item: NewsTickerItem) {
  const value = `${item.id} ${item.headline} ${item.text}`.toLowerCase();
  if (value.includes("easyjet") || value.includes("strike")) return { href: "/airline-strike-flight-cancelled", label: "What to do if a strike cancels your flight" };
  if (value.includes("american")) return { href: "/american-airlines-flight-compensation", label: "American Airlines delayed or cancelled flight help" };
  if (value.includes("delta")) return { href: "/delta-flight-compensation", label: "Delta delayed or cancelled flight help" };
  if (value.includes("cuba") || value.includes("cancelled") || value.includes("waiver")) return { href: "/cancelled-flight-next-steps", label: "Cancelled flight next steps" };
  if (value.includes("san francisco") || value.includes("sfo")) return { href: "/flights/san-francisco-sfo", label: "San Francisco delayed and cancelled flights" };
  return { href: "/flight-status", label: "Today's delayed and cancelled flights" };
}

function observedLabel(value: string) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Toronto",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZoneName: "short",
  }).format(new Date(value));
}

export default function NewsTicker({ variant = "card" }: { variant?: "card" | "bar" } = {}) {
  const [items, setItems] = useState<NewsTickerItem[]>(() => currentTickerItems(initialTicker.items as NewsTickerItem[]));
  const [updatedAt, setUpdatedAt] = useState(initialTicker.updatedAt);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch("/data/news-ticker.json", { cache: "no-store" })
      .then((response) => (response.ok ? response.json() : Promise.reject(new Error("ticker unavailable"))))
      .then((data) => {
        if (!cancelled && Array.isArray(data?.items)) {
          setItems(currentTickerItems(data.items));
          if (typeof data.updatedAt === "string") setUpdatedAt(data.updatedAt);
        }
      })
      .catch(() => undefined);
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    if (paused || items.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setIndex((value) => (value + 1) % items.length), 7000);
    return () => window.clearInterval(id);
  }, [items.length, paused]);

  const item = useMemo(() => items[index % Math.max(items.length, 1)], [items, index]);
  if (!item) return null;
  const related = tickerRelatedLink(item);
  const schema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${SITE_URL}/#flight-news`,
    name: "Flight news",
    description: "Current flight disruption updates with sources and observed times.",
    dateModified: updatedAt,
    numberOfItems: items.length,
    itemListElement: items.map((entry, position) => ({
      "@type": "ListItem",
      position: position + 1,
      name: entry.headline,
      description: entry.text,
      url: `${SITE_URL}${tickerRelatedLink(entry).href}`,
    })),
  };

  return (
    <section className={variant === "bar" ? "news-ticker news-ticker-bar" : "news-ticker"} aria-labelledby="flight-news-heading"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
      <h2 id="flight-news-heading" className="news-ticker-label"><span aria-hidden="true" /> {variant === "bar" ? "Flight news" : "Live update"}</h2>
      <article className="news-ticker-copy" key={item.id} aria-live={paused ? "polite" : "off"}>
        <h3 className="news-ticker-headline">{item.headline}</h3>
        <p className="news-ticker-text">{item.text}</p>
        <p className="news-ticker-meta">
          Observed <time dateTime={item.observedAt}>{observedLabel(item.observedAt)}</time> · Updated <time dateTime={updatedAt}>{observedLabel(updatedAt)}</time> · <a href={item.sourceUrl} target="_blank" rel="noreferrer">Source: {item.source}</a>
          {items.length > 1 && <> · {(index % items.length) + 1} of {items.length}</>}
          <> · <a href={related.href}>{related.label}</a></>
        </p>
      </article>
      {variant === "bar" && <a className="news-ticker-cta" href="#checker" onClick={() => trackHomepageCtaIfHome("checker", "news-ticker")}>Check my flight free</a>}
      {items.length > 1 && (
        <div className="news-ticker-controls" aria-label="Ticker controls">
          <button type="button" aria-label="Previous update" onClick={() => setIndex((index - 1 + items.length) % items.length)}>‹</button>
          <button type="button" aria-label={paused ? "Play updates" : "Pause updates"} onClick={() => setPaused(!paused)}>{paused ? "▶" : "Ⅱ"}</button>
          <button type="button" aria-label="Next update" onClick={() => setIndex((index + 1) % items.length)}>›</button>
        </div>
      )}
      <details className="news-ticker-all">
        <summary>All {items.length} flight news updates</summary>
        <ol>
          {items.map((entry) => {
            const link = tickerRelatedLink(entry);
            return (
              <li key={entry.id}>
                <h3>{entry.headline}</h3>
                <p>{entry.text}</p>
                <p>Observed <time dateTime={entry.observedAt}>{observedLabel(entry.observedAt)}</time>. <a href={entry.sourceUrl} target="_blank" rel="noreferrer">Source: {entry.source}</a>. <a href={link.href}>{link.label}</a>.</p>
              </li>
            );
          })}
        </ol>
        <p>Flight news updated <time dateTime={updatedAt}>{observedLabel(updatedAt)}</time>. <a href="/flight-status">See today's delayed and cancelled flights</a> or <a href="/claim-checker">check a delayed or cancelled flight free</a>.</p>
      </details>
    </section>
  );
}
