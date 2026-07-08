# Lucerna BI Sandbox — Stage 3 classroom app

Pure client-side WASM app (no backend): DuckDB-WASM computes, Perspective renders
every result (pivot/filter/chart by direct manipulation), Observable Plot draws the
canonical statistical charts. All content comes from `content.json` — the same single
source as the instructor query pack and the model answers.

## Deploy (GitHub Pages — the primary)
1. Put the data in place (once, from the dataset toolchain):
   - preferred: `python3 build_artifacts.py <csv_dir>` → copy `dist_data/parquet/*.parquet` into `data/parquet/`
   - fallback: copy the raw CSVs (incl. `winter_otif_weekly.csv`) into `data/` — the app auto-detects
2. Push this folder to a repo → Settings → Pages → deploy from branch, root.
3. Open the Pages URL. First load fetches the engines from jsDelivr (pinned in `app.js`);
   if a pin ever 404s, bump the version constants at the top of `app.js` (+ the theme CSS link in `index.html`).

## Run locally / offline (lecturer fallback)
Browsers refuse WASM/workers from `file://` — a local HTTP server is required (localhost is fine):
double-click `start.command` (macOS) / `start.bat` (Windows), or `python3 serve.py`.
For a fully offline venue, run `python3 vendor.py` once (with network) to download the pinned
engines into `vendor/` and switch the pins — see the script header.

## Structure (visible, structured, guided — nothing locked)
Tasks 1–3 (guided cells, YOUR-TURN cells marked) · collapsed batteries: Milestones (T1) and
Canonical solution (T2, explicit reveal) · Bonus (after Task 3 — peeking spoils nothing) ·
Debrief (detection queries D1–D8) · Explore (all raw tables, no SQL) · Reference (snippets,
schemas, "Copy schema for your AI").
