import { useEffect, useMemo, useState } from "react";
import { trackHomepageCtaIfHome } from "@/lib/site";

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
  const [items, setItems] = useState<NewsTickerItem[]>([]);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch("/data/news-ticker.json", { cache: "no-store" })
      .then((response) => (response.ok ? response.json() : Promise.reject(new Error("ticker unavailable"))))
      .then((data) => {
        if (!cancelled && Array.isArray(data?.items)) setItems(currentTickerItems(data.items));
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

  return (
    <section className={variant === "bar" ? "news-ticker news-ticker-bar" : "news-ticker"} aria-label="Current flight disruption updates"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <div className="news-ticker-label"><span aria-hidden="true" /> {variant === "bar" ? "Flight news" : "Live update"}</div>
      <div className="news-ticker-copy" key={item.id} aria-live={paused ? "polite" : "off"}>
        <strong className="news-ticker-headline">{item.headline}</strong>
        <span className="news-ticker-text">{item.text}</span>
        <span className="news-ticker-meta">
          Updated {observedLabel(item.observedAt)} · <a href={item.sourceUrl} target="_blank" rel="noreferrer">Source: {item.source}</a>
          {items.length > 1 && <> · {(index % items.length) + 1} of {items.length}</>}
        </span>
      </div>
      {variant === "bar" && <a className="news-ticker-cta" href="#checker" onClick={() => trackHomepageCtaIfHome("checker", "news-ticker")}>Check my flight free</a>}
      {items.length > 1 && (
        <div className="news-ticker-controls" aria-label="Ticker controls">
          <button type="button" aria-label="Previous update" onClick={() => setIndex((index - 1 + items.length) % items.length)}>‹</button>
          <button type="button" aria-label={paused ? "Play updates" : "Pause updates"} onClick={() => setPaused(!paused)}>{paused ? "▶" : "Ⅱ"}</button>
          <button type="button" aria-label="Next update" onClick={() => setIndex((index + 1) % items.length)}>›</button>
        </div>
      )}
    </section>
  );
}
