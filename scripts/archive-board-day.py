#!/usr/bin/env python3
"""Archive one day of delayed/cancelled flights for the board.
Usage: python3 scripts/archive-board-day.py <csv> YYYY-MM-DD
CSV columns: region,flight,origin,destination,date,delay_minutes_or_cancelled,source
"""
import csv, json, pathlib, sys

csv_path, date = sys.argv[1], sys.argv[2]
root = pathlib.Path(__file__).resolve().parent.parent
board = root / "public/data/board"
rows = list(csv.DictReader(open(csv_path)))
flights = []
for r in rows:
    d = r["delay_minutes_or_cancelled"].strip()
    canc = d.lower().startswith("cancel")
    flights.append({
        "region": r["region"], "flight": r["flight"], "origin": r["origin"],
        "destination": r["destination"], "date": r["date"],
        "status": "cancelled" if canc else "delayed",
        "delayMinutes": None if canc else int(float(d)), "source": r["source"],
    })
flights.sort(key=lambda f: (0 if f["status"] == "cancelled" else 1, -(f["delayMinutes"] or 0)))
stats = {reg: {"delayed": sum(f["status"] == "delayed" for f in flights if f["region"] == reg),
               "cancelled": sum(f["status"] == "cancelled" for f in flights if f["region"] == reg)}
         for reg in ["Europe", "UK", "Canada", "US"]}
(board / f"{date}.json").write_text(json.dumps(
    {"date": date, "label": "Delayed and cancelled flights tracked daily",
     "stats": stats, "flights": flights}, indent=1))
index = json.loads((board / "index.json").read_text())
if date not in index["dates"]:
    index["dates"] = sorted(index["dates"] + [date])
    (board / "index.json").write_text(json.dumps(index, indent=1))
# Refresh the bundled first-screen data so the homepage renders the latest
# day with real numbers immediately, before any fetch.
bundled = root / "src/data/board"
latest = {"date": date, "label": "Delayed and cancelled flights tracked daily",
          "stats": stats,
          "flights": [{k: v for k, v in f.items() if k != "source"} for f in flights]}
(bundled / "latest.json").write_text(json.dumps(latest, separators=(",", ":")))
(bundled / "latest-index.json").write_text(json.dumps(index, separators=(",", ":")))
# Weekly totals: bundle the last 7 archived days so cards can show an
# honest "this week" / "since <first archive date>" total with its date
# range, never passed off as today. Daily data stays untouched.
week_dates = sorted(index["dates"])[-7:]
week_days = []
for d in week_dates:
    day = json.loads((board / f"{d}.json").read_text())
    week_days.append({
        "date": d, "label": day["label"], "stats": day["stats"],
        "flights": [{k: v for k, v in f.items() if k != "source"}
                    for f in day["flights"]],
    })
week = {"dates": week_dates, "days": week_days}
(bundled / "week.json").write_text(json.dumps(week, separators=(",", ":")))
(board / "week.json").write_text(json.dumps(week, indent=1))
print(date, len(flights), stats, "week", week_dates)
