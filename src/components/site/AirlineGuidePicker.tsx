import { useState } from "react";
import { trackClaimCta } from "@/lib/site";

const GROUPS = [
  {
    label: "North America",
    airlines: [
      ["Air Canada", "/air-canada-compensation"],
      ["WestJet", "/westjet-flight-compensation"],
      ["Porter", "/porter-flight-compensation"],
      ["American Airlines", "/american-airlines-flight-compensation"],
      ["Delta", "/delta-flight-compensation"],
      ["United", "/united-flight-compensation"],
    ],
  },
  {
    label: "Europe",
    airlines: [
      ["Air France", "/air-france-flight-compensation"],
      ["KLM", "/klm-flight-compensation"],
      ["Lufthansa", "/lufthansa-flight-compensation"],
      ["easyJet", "/easyjet-flight-compensation"],
      ["Ryanair", "/ryanair-flight-compensation"],
    ],
  },
  {
    label: "UK",
    airlines: [
      ["British Airways", "/british-airways-flight-compensation"],
      ["easyJet", "/easyjet-flight-compensation"],
      ["Ryanair", "/ryanair-flight-compensation"],
    ],
  },
] as const;

export default function AirlineGuidePicker({ source }: { source: string }) {
  const [href, setHref] = useState("");
  return (
    <div className="airline-guide-picker">
      <label htmlFor={`airline-guide-${source}`}>
        <strong>What airline were you on?</strong>
      </label>
      <div className="btns">
        <select
          id={`airline-guide-${source}`}
          value={href}
          onChange={(event) => setHref(event.target.value)}
          style={{ minHeight: 44, maxWidth: "100%", padding: "0 12px" }}
        >
          <option value="">Choose your airline</option>
          {GROUPS.map((group) => (
            <optgroup key={group.label} label={group.label}>
              {group.airlines.map(([name, path]) => (
                <option key={`${group.label}-${name}`} value={path}>
                  {name}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
        <a
          className="btn solid"
          href={href || "/free-guide"}
          onClick={() => trackClaimCta(source, "free-guide")}
        >
          Show my free claim guide
        </a>
      </div>
      <p className="hint">
        Your airline page shows the amounts, deadline, free filing steps and
        official airline claim link.
      </p>
    </div>
  );
}
