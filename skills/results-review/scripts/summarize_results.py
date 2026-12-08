#!/usr/bin/env python3
"""Summarize an autoresearch-style results.tsv.

Usage:
    summarize_results.py results.tsv [--higher-better] [--compare other.tsv]

The TSV must have a header row. The second column is the metric, the fourth
is the status (keep / discard / crash / fail). Extra columns are ignored.
"""

from __future__ import annotations

import argparse
import csv
import sys
from pathlib import Path


def load(path: Path) -> list[dict[str, str]]:
    with path.open(newline="", encoding="utf-8") as fh:
        rows = list(csv.DictReader(fh, delimiter="\t"))
    if not rows:
        sys.exit(f"{path}: no data rows")
    return rows


def metric_col(rows: list[dict[str, str]]) -> str:
    cols = list(rows[0].keys())
    if len(cols) < 4:
        sys.exit("expected at least 4 columns: commit, metric, ..., status, description")
    return cols[1]


def summarize(rows: list[dict[str, str]], higher_better: bool) -> dict:
    col = metric_col(rows)
    keeps = [r for r in rows if r.get("status") == "keep"]
    counts = {}
    for r in rows:
        counts[r.get("status", "?")] = counts.get(r.get("status", "?"), 0) + 1
    baseline = float(keeps[0][col]) if keeps else None
    best_row = None
    for r in keeps:
        v = float(r[col])
        if best_row is None or (v > float(best_row[col]) if higher_better else v < float(best_row[col])):
            best_row = r
    best = float(best_row[col]) if best_row else None
    return {
        "metric": col,
        "total": len(rows),
        "counts": counts,
        "baseline": baseline,
        "best": best,
        "best_commit": best_row["commit"] if best_row else None,
        "delta": (best - baseline) if (best is not None and baseline is not None) else None,
        "keeps": keeps,
    }


def print_summary(label: str, s: dict) -> None:
    print(f"== {label}")
    print(f"metric: {s['metric']}  runs: {s['total']}  " + "  ".join(f"{k}: {v}" for k, v in sorted(s["counts"].items())))
    if s["baseline"] is None:
        print("no keep rows: nothing to report")
        return
    print(f"baseline: {s['baseline']:.6f}  best: {s['best']:.6f} ({s['best_commit']})  delta: {s['delta']:+.6f}")
    print("keeps:")
    prev = None
    for r in s["keeps"]:
        v = float(r[s["metric"]])
        step = "" if prev is None else f"  ({v - prev:+.6f})"
        print(f"  {r['commit']}  {v:.6f}{step}  {r.get('description', '')}")
        prev = v


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("tsv", type=Path)
    ap.add_argument("--higher-better", action="store_true", help="treat a higher metric as better")
    ap.add_argument("--compare", type=Path, help="a second results.tsv to summarize side by side")
    args = ap.parse_args()

    print_summary(str(args.tsv), summarize(load(args.tsv), args.higher_better))
    if args.compare:
        print()
        print_summary(str(args.compare), summarize(load(args.compare), args.higher_better))


if __name__ == "__main__":
    main()
