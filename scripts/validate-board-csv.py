#!/usr/bin/env python3
"""Validate a daily board CSV before archiving. Stdlib only, no network.

Usage: python3 scripts/validate-board-csv.py <csv> YYYY-MM-DD [--airports public/data/board/index.json]

Checks: required columns, region values, date match, delay >= 45 or
cancelled, origin != destination, duplicate flight+origin+date rows,
missing source. Warns (does not fail) when origin is not a launch
airport, because arrival-side samples can legitimately include them;
the departure-airport picker will not surface those rows.
Exit 1 on any error, 0 otherwise.
"""
import csv, json, pathlib, sys

REGIONS = {"Europe", "UK", "Canada", "US"}
REQUIRED = ["region", "flight", "origin", "destination", "date",
            "delay_minutes_or_cancelled", "source"]

def main() -> int:
    if len(sys.argv) < 3:
        print(__doc__); return 2
    csv_path, date = sys.argv[1], sys.argv[2]
    root = pathlib.Path(__file__).resolve().parent.parent
    index_path = root / "public/data/board/index.json"
    if "--airports" in sys.argv:
        index_path = pathlib.Path(sys.argv[sys.argv.index("--airports") + 1])
    launch = set()
    if index_path.exists():
        launch = {a["iata"] for a in json.loads(index_path.read_text()).get("airports", [])}

    rows = list(csv.DictReader(open(csv_path, newline="", encoding="utf-8-sig")))
    errors, warnings, seen = [], [], {}
    if not rows:
        errors.append("no rows")
    elif [c for c in REQUIRED if c not in rows[0]]:
        errors.append(f"missing columns: {[c for c in REQUIRED if c not in rows[0]]}")
    for n, r in enumerate(rows, start=2):
        tag = f"line {n} {r.get('flight','?')} {r.get('origin','?')}->{r.get('destination','?')}"
        if r.get("region") not in REGIONS:
            errors.append(f"{tag}: region {r.get('region')!r} not in {sorted(REGIONS)} (use US, not USA)")
        if r.get("date") != date:
            errors.append(f"{tag}: date {r.get('date')!r} != {date}")
        if not r.get("flight") or not r.get("origin") or not r.get("destination"):
            errors.append(f"{tag}: blank flight/origin/destination")
        if r.get("origin") == r.get("destination"):
            errors.append(f"{tag}: origin == destination (placeholder record, exclude)")
        if not (r.get("source") or "").strip():
            errors.append(f"{tag}: missing source")
        d = (r.get("delay_minutes_or_cancelled") or "").strip()
        if not d.lower().startswith("cancel"):
            try:
                if float(d) < 45:
                    errors.append(f"{tag}: delay {d} below 45-minute store threshold")
            except ValueError:
                errors.append(f"{tag}: delay {d!r} is neither minutes nor cancelled")
        key = (r.get("flight"), r.get("origin"), r.get("date"))
        if key in seen:
            errors.append(f"{tag}: duplicate of line {seen[key]} (check codeshares)")
        seen[key] = n
        if launch and r.get("origin") not in launch:
            warnings.append(f"{tag}: origin not a launch airport, picker will not surface it")
    for w in warnings: print("WARN", w)
    for e in errors: print("ERROR", e)
    print(f"{csv_path}: {len(rows)} rows, {len(errors)} errors, {len(warnings)} warnings")
    return 1 if errors else 0

if __name__ == "__main__":
    raise SystemExit(main())
