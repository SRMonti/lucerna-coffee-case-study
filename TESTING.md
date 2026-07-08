# First-run smoke test (shell v0.2) — ~15 minutes

Environment: deployed Pages URL (or localhost via serve.py) with parquet or CSVs in data/.

1. BOOT: progress bar completes; no red banner; the app lands on the START page — never
   mid-content, regardless of any #hash in the URL. (file:// shows a helpful error by design.)
2. START & NAVIGATION: stepper shows 8 stages (Start → Data & systems → Tasks 1–3 → Bonus →
   Debrief → Explore); both CTAs work; Prev/Next at each view's foot walks the sequence.
3. DATA & SYSTEMS: architecture and ER SVGs render; interface table complete; all 18 table
   docs expand with column meanings; a table link from a system card jumps to and opens the
   right doc; snippet Copy works; "Copy schema for your AI" fills the clipboard (17+1 tables).
4. TASK 1: t1c1 → gross ≈ 179,863, "Check my result" → ✓. Canonical t1x1 → 12-line bridge,
   waterfall renders, NET = 148,488, check → ✓.
5. TASK 2: t2c1 → 364 rows (✓); t2c2 shows WS-XMAS-BOX 2,049 (✓); t2c4 as-is → 1,241 (✓ step 1);
   complete step 2 per the comment → 0, check reports the step-2 (normalized join) pass.
6. TASK 3: t3c1 monthly table Oct 3.5 → Mar 4.0 (✓); t3c2 control chart renders with real dates
   on the x-axis (Oct–Mar) and yardstick ≈ 11.78; t3c4 phases: storm 10/62, post 0/32 (✓).
7. BONUS: b2 → Feb 96.13 / Apr 95.82 (✓); bx1 renders the band chart (Jan points amber/below).
8. NEGATIVE CHECK: break t1c1 deliberately (e.g. remove the WHERE), run, "Check my result" →
   ✗ with a readable got/expected message. Fix it back, re-run, ✓ again.
9. DEBRIEF & EXPLORE: a cross-reference link (e.g. "covered by t2c1") switches view and
   highlights the cell; Explore loads shopcloud_orders (172k rows — a few seconds is normal);
   pivot by order_channel; switch grid → bar chart in the viewer config.
10. EVERY-CELL pass (thorough variant): run all cells including Milestones/Canonical batteries
    and the bonus; every cell with a "Check my result" button must report ✓ unmodified.
