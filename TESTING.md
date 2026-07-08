# First-run smoke test (shell v0.2 · content v0.3) — ~20 minutes

Environment: deployed Pages URL (or localhost via serve.py) with parquet or CSVs in data/.

1. BOOT: progress bar completes; no red banner; the app lands on the START page — never
   mid-content, regardless of any #hash in the URL. (file:// shows a helpful error by design.)
2. START & NAVIGATION: stepper shows 8 stages (Start → Data & systems → Tasks 1–3 → Bonus →
   Debrief → Explore); both CTAs work; Prev/Next at each view's foot walks the sequence.
3. DATA & SYSTEMS: architecture and ER SVGs render; interface table complete; all 18 table
   docs expand; a table link from a system card jumps to and opens the right doc; snippet
   Copy works; "Copy schema for your AI" fills the clipboard (17+1 tables).
4. TASK TABS: every task (and the Bonus) opens on ✏ Exercise; the ✓ Exemplary solution tab
   renders on first click (why-intro, worked cells, Milestones, Canonical). A Debrief
   cross-reference (e.g. "covered by t2c1") switches task AND lands on the solution tab.
5. EXERCISE FLOW (Task 1, t1e1): questions visible; "Hint — where to look" reveals tables;
   "Hint — SQL skeleton" reveals the skeleton + "Copy skeleton into the cell"; complete the
   skeleton, run → gross ≈ 179,863, "Check my result" → ✓. FREE DRAW at the page foot:
   "+ add another scratch cell" works; any SQL runs; viz presets flip the result
   Grid → Bar → Line → Heatmap; "⚙ fields" opens the pivot config.
6. SOLUTION FLOW (Task 1): intro paragraph renders; t1c1 → ✓; canonical t1x1 → 12-line
   bridge, waterfall renders, NET = 148,488, check → ✓.
7. TASK 3: exercise t3e3 via skeleton → mean 3.79 / UCL 11.78, ✓. Solution tab: t3c1 monthly
   Oct 3.5 → Mar 4.0 (✓); t3c2 control chart with real dates (Oct–Mar) and yardstick ≈ 11.78;
   t3c3 → 3.79/11.78 (✓); t3c4 storm 10/62, post 0/32 (✓).
8. BONUS: exercise be2 (fill the INTERVAL) → Feb 96.13 / Apr 95.82 ✓; solution b2 same; bx1
   renders the band chart (Jan points amber/below).
9. NEGATIVE CHECK: run a deliberately wrong query in any checked exercise step → ✗ with a
   readable got/expected message; "Check my result" before any run → "run the cell first".
10. EVERY-CELL pass (thorough variant): all solution cells incl. batteries + all checkable
    exercise steps (via skeletons) report ✓ unmodified; Explore loads shopcloud_orders
    (172k rows), pivot by order_channel, grid → bar via preset.
