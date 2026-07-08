# First-run smoke test (M2 gate) — ~15 minutes

Environment: deployed Pages URL (or localhost via serve.py) with parquet or CSVs in data/.

1. BOOT: progress bar completes; no red banner. (file:// shows a helpful error by design — verify once.)
2. REFERENCE: schema cards show all 17+1 tables; "Copy schema for your AI" fills the clipboard.
3. TASK 1: run t1c1 → gross ≈ 179,863. Run t1c2, t1c4. Run canonical t1x1 → 12-line bridge,
   waterfall renders, NET = 148,488.
4. TASK 2: t2c1 row count 364; t2c2 shows WS-XMAS-BOX 2,049; t2c4 step 1 → 1,241.
5. TASK 3: t3c1 monthly table Oct 3.5 → Mar 4.0; t3c2 renders the control chart with the
   yardstick line ≈ 11.78; t3c4 phases: storm 10/62, post 0/32.
6. BONUS: b2 → Feb 96.13 / Apr 95.82; bx1 renders the band chart (Jan points amber/below).
7. EXPLORE: load shopcloud_orders (172k rows — a few seconds is normal); pivot by order_channel.
8. PERSPECTIVE on any result: switch grid → bar chart via the viewer's config (top-left).
9. EVERY-CELL pass (thorough variant): run all 19 + 4 bonus cells; compare against the
   "expected shape" panel under each cell. Any mismatch → validate_content.py locally,
   then report.
10. DATE RENDERING check: t3c2 x-axis shows real dates (Oct–Mar). If dates look like epoch
    numbers, report — known cross-version Arrow nuance, one-line fix on my side.
