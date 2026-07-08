/* Lucerna BI Sandbox — Stage 3 classroom app (ADR-001 v1.0)
 * Layers: DuckDB-WASM (compute, Web Worker) · Perspective (every result: grid/pivot/chart)
 *         Observable Plot (canonical statistical charts) · this thin vanilla shell (orchestration only)
 * Shell v0.2: stepper navigation (one stage per view), Start + Context&Docs pages,
 * explicit run/your-turn cell affordances, live "Check my result" (client-side port of
 * validate_content.py's comparison — it checks the STUDENT's result, not the app).
 * Principle: visible, structured, guided — nothing locked.
 * Pinned CDN versions — bump here (and in index.html theme link) if a 404 appears on first deploy.
 */
const PIN = {
  duckdb: "https://cdn.jsdelivr.net/npm/@duckdb/duckdb-wasm@1.29.0/+esm",
  perspective: "https://cdn.jsdelivr.net/npm/@finos/perspective@3.1.0/dist/cdn/perspective.js",
  pViewer: "https://cdn.jsdelivr.net/npm/@finos/perspective-viewer@3.1.0/dist/cdn/perspective-viewer.js",
  pGrid: "https://cdn.jsdelivr.net/npm/@finos/perspective-viewer-datagrid@3.1.0/dist/cdn/perspective-viewer-datagrid.js",
  pD3: "https://cdn.jsdelivr.net/npm/@finos/perspective-viewer-d3fc@3.1.0/dist/cdn/perspective-viewer-d3fc.js",
  plot: "https://cdn.jsdelivr.net/npm/@observablehq/plot@0.6/+esm",
};
const TABLES = [
  "shopcloud_customers","shopcloud_orders","shopcloud_order_items","webshop_skus",
  "webshop_bundle_components","subflow_customers","subflow_subscriptions","subflow_renewals",
  "erp_articles","erp_customers","erp_orders","erp_order_items",
  "paysettle_transactions","agency_reports","packing_error_log","complaints","manual_customer_map",
];
const OPTIONAL_TABLES = ["winter_otif_weekly"];

const $ = (s, el = document) => el.querySelector(s);
const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html !== undefined) e.innerHTML = html; return e; };
const bootLog = (m) => { $("#boot-log").textContent = m; };
const bootFill = (f) => { $("#boot-fill").style.width = `${Math.round(f * 100)}%`; };
const fatal = (m) => { const b = $("#boot-error"); b.hidden = false; b.innerHTML = m; };

let db, conn, perspective, psWorker, Plot, content, docs;
let queue = Promise.resolve(); // serialize SQL runs on the single connection
const runSQL = (sql) => (queue = queue.then(() => conn.query(sql)));

// ---------- boot ----------
(async function boot() {
  if (location.protocol === "file:") {
    fatal(`This app cannot run from <code>file://</code> (browser security for WASM &amp; workers).<br>
      Use the hosted URL, or start a local server: double-click <code>start.command</code> / <code>start.bat</code>,
      or run <code>python3 serve.py</code> in this folder.`);
    return;
  }
  try {
    bootLog("loading content.json + docs.json …"); bootFill(0.05);
    [content, docs] = await Promise.all([
      fetch("./content.json").then((r) => r.json()),
      fetch("./docs.json").then((r) => r.json()),
    ]);

    bootLog("loading DuckDB-WASM engine …"); bootFill(0.12);
    const duckdb = await import(PIN.duckdb);
    const bundles = duckdb.getJsDelivrBundles();
    const bundle = await duckdb.selectBundle(bundles);
    const workerUrl = URL.createObjectURL(
      new Blob([`importScripts("${bundle.mainWorker}");`], { type: "text/javascript" })
    );
    const worker = new Worker(workerUrl);
    db = new duckdb.AsyncDuckDB(new duckdb.ConsoleLogger(duckdb.LogLevel.WARNING), worker);
    await db.instantiate(bundle.mainModule, bundle.pthreadWorker);
    URL.revokeObjectURL(workerUrl);
    conn = await db.connect();

    bootLog("loading data (the ELT step, live) …");
    const all = [...TABLES, ...OPTIONAL_TABLES];
    let done = 0;
    for (const t of all) {
      const ok = await loadTable(t, !OPTIONAL_TABLES.includes(t));
      done++; bootFill(0.15 + 0.6 * (done / all.length));
      bootLog(ok ? `loaded ${t}` : `skipped ${t} (optional, not found)`);
    }

    bootLog("loading Perspective (results & exploration) …"); bootFill(0.8);
    try {
      const pMod = await import(PIN.perspective);
      perspective = pMod.default ?? pMod;
      await import(PIN.pViewer); await import(PIN.pGrid); await import(PIN.pD3);
      psWorker = await perspective.worker();
    } catch (e) {
      console.warn("Perspective unavailable — falling back to plain tables.", e);
      perspective = null;
    }

    bootLog("loading Observable Plot (canonical charts) …"); bootFill(0.9);
    try { Plot = await import(PIN.plot); } catch (e) { console.warn("Plot unavailable.", e); Plot = null; }

    history.replaceState(null, "", location.pathname + location.search); // always start at Start
    buildShell();
    show("start");
    bootFill(1);
    $("#boot").remove();
    for (const id of ["topbar", "main", "footbar"]) $("#" + id).hidden = false;
  } catch (e) {
    console.error(e);
    fatal(`Startup failed: <code>${String(e).slice(0, 300)}</code><br>
      Common causes: no network on first load (CDN engines not yet cached / not vendored — see README),
      or missing files under <code>data/</code>. Details in the browser console.`);
  }
})();

async function loadTable(t, required) {
  // parquet first (canonical), CSV fallback (runs straight off the raw zip)
  for (const [path, kind] of [[`data/parquet/${t}.parquet`, "parquet"], [`data/${t}.csv`, "csv"]]) {
    try {
      const r = await fetch(path);
      if (!r.ok) continue;
      if (kind === "parquet") {
        await db.registerFileBuffer(`${t}.parquet`, new Uint8Array(await r.arrayBuffer()));
        await runSQL(`CREATE OR REPLACE VIEW ${t} AS SELECT * FROM parquet_scan('${t}.parquet')`);
      } else {
        await db.registerFileText(`${t}.csv`, await r.text());
        await runSQL(`CREATE OR REPLACE VIEW ${t} AS SELECT * FROM read_csv_auto('${t}.csv', header=true)`);
      }
      return true;
    } catch (e) { /* try next */ }
  }
  if (required) throw new Error(`required table missing: ${t} (put parquet under data/parquet/ or CSV under data/)`);
  return false;
}

// ---------- result plumbing ----------
function rowsFromArrow(table) {
  // apache-arrow ≥14 (duckdb-wasm bundles ^17) yields DATE/TIMESTAMP values as epoch-ms
  // numbers, not Date objects — detect temporal columns via the schema (Type.Date=8,
  // Type.Timestamp=10) and map them back to readable strings.
  const temporal = new Map(
    table.schema.fields
      .filter((f) => f.type.typeId === 8 || f.type.typeId === 10)
      .map((f) => [f.name, f.type.typeId])
  );
  const fmt = (v, typeId) => {
    const d = v instanceof Date ? v : new Date(Number(v));
    if (Number.isNaN(d.getTime())) return v;
    const iso = d.toISOString();
    return typeId === 8 ? iso.slice(0, 10) : iso.slice(0, 19).replace("T", " ");
  };
  const rows = table.toArray().map((r) => {
    const o = {};
    for (const [k, v] of Object.entries(r.toJSON ? r.toJSON() : r)) {
      o[k] = v == null ? v
        : temporal.has(k) ? fmt(v, temporal.get(k))
        : typeof v === "bigint" ? Number(v)
        : v instanceof Date ? v.toISOString().slice(0, 10) : v;
    }
    return o;
  });
  return rows;
}

async function showResult(container, rows, kind) {
  container.innerHTML = "";
  if (!rows.length) { container.append(el("div", "empty", "0 rows")); return; }
  if (kind && kind.startsWith("chart:") && Plot) {
    const fig = renderCanonicalChart(kind, rows);
    if (fig) { const wrap = el("div", "chart-wrap"); wrap.append(fig); container.append(wrap); }
  }
  if (perspective) {
    const viewer = document.createElement("perspective-viewer");
    viewer.setAttribute("theme", "Pro Light");
    viewer.style.height = Math.min(70 + rows.length * 22, 420) + "px";
    container.append(viewer);
    const table = await psWorker.table(rows);
    await viewer.load(table);
  } else {
    container.append(plainTable(rows));
  }
}

function plainTable(rows, cap = 500) {
  const cols = Object.keys(rows[0]);
  const t = el("table", "plain");
  t.append(el("thead", null, `<tr>${cols.map((c) => `<th>${c}</th>`).join("")}</tr>`));
  const tb = el("tbody");
  rows.slice(0, cap).forEach((r) => tb.append(el("tr", null, cols.map((c) => `<td>${r[c] ?? ""}</td>`).join(""))));
  t.append(tb);
  if (rows.length > cap) t.append(el("caption", null, `first ${cap} of ${rows.length} rows`));
  return t;
}

// ---------- canonical charts (Observable Plot) ----------
const mean = (a) => a.reduce((x, y) => x + y, 0) / a.length;
const stdev = (a) => { const m = mean(a); return Math.sqrt(mean(a.map((v) => (v - m) ** 2))); };

function renderCanonicalChart(kind, rows) {
  if (kind === "chart:control" && rows[0].rate_pct !== undefined) {
    const data = rows.map((r) => ({ d: new Date(r.d), rate: Number(r.rate_pct) }));
    const oct = data.filter((r) => r.d < new Date("2025-11-01")).map((r) => r.rate);
    const m = mean(oct), ucl = m + 3 * stdev(oct);
    return Plot.plot({
      height: 300, width: 900, marginLeft: 48,
      y: { label: "daily error rate (%)", grid: true },
      marks: [
        Plot.ruleY([m], { stroke: "#2563eb", strokeDasharray: "4 3" }),
        Plot.ruleY([ucl], { stroke: "#b91c1c", strokeWidth: 2 }),
        Plot.lineY(data, { x: "d", y: "rate", stroke: "#374151", strokeWidth: 1 }),
        Plot.dot(data, { x: "d", y: "rate", r: 2.5, fill: (r) => (r.rate > ucl ? "#dc2626" : "#374151") }),
        Plot.text([{ d: data[0].d, rate: ucl }], { x: "d", y: "rate", text: () => `October yardstick UCL ${ucl.toFixed(2)}%`, dy: -8, dx: 4, textAnchor: "start", fill: "#b91c1c" }),
      ],
    });
  }
  if (kind === "chart:control" && rows[0].otif_pct !== undefined) {
    const data = rows.map((r) => ({ d: new Date(r.week_start), v: Number(r.otif_pct) }));
    const plateau = data.filter((r) => r.d >= new Date("2026-02-02")).map((r) => r.v);
    const m = mean(plateau), s = stdev(plateau);
    return Plot.plot({
      height: 300, width: 900, marginLeft: 48,
      y: { label: "weekly OTIF (%)", grid: true, domain: [92, 100] },
      marks: [
        Plot.rectY([{}], { x1: data[0].d, x2: data[data.length - 1].d, y1: m - 3 * s, y2: Math.min(m + 3 * s, 100), fill: "#93c5fd", fillOpacity: 0.3 }),
        Plot.ruleY([m], { stroke: "#1d4ed8", strokeDasharray: "4 3" }),
        Plot.lineY(data, { x: "d", y: "v", stroke: "#374151" }),
        Plot.dot(data, { x: "d", y: "v", r: 4, fill: (r) => (r.v < m - 3 * s ? "#b45309" : "#166534") }),
      ],
    });
  }
  if (kind === "chart:waterfall" && rows[0].step !== undefined) {
    let running = 0; const bars = [];
    for (const r of rows) {
      const label = String(r.step), v = Number(r.chf);
      if (label.startsWith("memo")) continue;
      const isLevel = label.includes("=") || label.trim().startsWith("1 ");
      if (isLevel) { bars.push({ label, y1: 0, y2: v, level: true }); running = v; }
      else { bars.push({ label, y1: running, y2: running + v, level: false }); running += v; }
    }
    return Plot.plot({
      height: 320, width: 940, marginLeft: 64, marginBottom: 110,
      x: { tickRotate: -32, label: null }, y: { label: "CHF", grid: true },
      marks: [
        Plot.rectY(bars, { x: "label", y1: "y1", y2: "y2", fill: (b) => (b.level ? "#2563eb" : b.y2 < b.y1 ? "#dc2626" : "#16a34a") }),
        Plot.ruleY([0]),
      ],
    });
  }
  return null;
}

// ---------- checker (begin) ----------
// Client-side port of validate_content.py's comparison. It checks the STUDENT's
// last result against the canonical expectation of the cell. Keep semantics in
// lockstep with the validator; the node test (checker.test.mjs) runs every machine
// expectation in content.json through this code against the real data.
const MACHINE_KEYS = ["scalar", "row", "rows_contain", "row_count", "monthly", "above", "bridge"];
function hasMachineExpect(e) { return !!e && MACHINE_KEYS.some((k) => k in e); }
function closeVal(a, b, tol) {
  const x = typeof a === "number" ? a : parseFloat(a), y = typeof b === "number" ? b : parseFloat(b);
  if (Number.isFinite(x) && Number.isFinite(y)) return Math.abs(x - y) <= tol;
  return String(a) === String(b);
}
function checkExpect(e, rows) {
  const tol = e.tol ?? 0;
  if (!rows || !rows.length) return { ok: false, why: "no result rows to check — run the cell first" };
  if ("scalar" in e) {
    const v = Object.values(rows[0])[0];
    if (closeVal(v, e.scalar, tol)) return { ok: true, why: "" };
    if (e.after_normalization !== undefined && closeVal(v, e.after_normalization, tol))
      return { ok: true, why: "matches the step-2 result (normalized join)" };
    return { ok: false, why: `got ${v}, expected ${e.scalar}${e.after_normalization !== undefined ? ` (step 1) or ${e.after_normalization} (step 2)` : ""}` };
  }
  if ("row" in e) {
    const r0 = rows[0];
    for (const [k, want] of Object.entries(e.row)) {
      if (!closeVal(r0[k], want, tol)) return { ok: false, why: `${k}: got ${r0[k]}, expected ${want}` };
    }
    return { ok: true, why: "" };
  }
  if ("rows_contain" in e) {
    for (const want of e.rows_contain) {
      const hit = rows.some((r) => Object.entries(want).every(([k, v]) => closeVal(r[k], v, tol)));
      if (!hit) return { ok: false, why: `missing a row like ${JSON.stringify(want)}` };
    }
    return { ok: true, why: "" };
  }
  if ("row_count" in e) {
    if (Math.abs(rows.length - e.row_count) <= tol) return { ok: true, why: "" };
    return { ok: false, why: `got ${rows.length} rows, expected ${e.row_count}` };
  }
  if ("monthly" in e) {
    const rateCol = rows[0] && "rate_pct" in rows[0] ? "rate_pct" : "otif_pct";
    const got = {};
    for (const r of rows) got[r.month] = r[rateCol];
    for (const [m, want] of Object.entries(e.monthly)) {
      if (!closeVal(got[m], want, tol)) return { ok: false, why: `${m}: got ${got[m]}, expected ${want}` };
    }
    return { ok: true, why: "" };
  }
  if ("above" in e) {
    const got = {};
    for (const r of rows) got[r.phase] = [r.days_above_yardstick, r.days];
    const pk = got["Nov-Jan (the storm)"], po = got["post-fix (Feb 15+)"];
    const wantPk = e.above.peakJan, wantPo = e.above.post;
    if (pk && po && Math.abs(pk[0] - wantPk[0]) <= tol && Math.abs(po[0] - wantPo[0]) <= tol) return { ok: true, why: "" };
    return { ok: false, why: `storm: got ${pk ? pk[0] : "?"} days above (expected ${wantPk[0]}), post-fix: got ${po ? po[0] : "?"} (expected ${wantPo[0]})` };
  }
  if ("bridge" in e) {
    const got = {};
    for (const r of rows) got[r.step] = r.chf;
    const pairs = { "1_gross": "1  Gross", "5_placed": "5  = shipped", "8_settled_charges": "8  = charges", "11_net": "11 = NET", "memo_fees": "memo" };
    for (const [key, prefix] of Object.entries(pairs)) {
      const step = Object.keys(got).find((s) => s.startsWith(prefix));
      let want = e.bridge[key];
      let v = step !== undefined ? got[step] : undefined;
      if (key === "memo_fees") { v = v !== undefined ? -Math.abs(v) : undefined; want = -Math.abs(want); }
      if (step === undefined || !closeVal(v, want, tol))
        return { ok: false, why: `${key.replace(/_/g, " ")}: got ${v}, expected ${want}` };
    }
    return { ok: true, why: "" };
  }
  return { ok: false, why: "nothing machine-checkable in this cell" };
}
// ---------- checker (end) ----------

// ---------- shell: stepper router ----------
let VIEWS = [];
const built = new Set();

function buildShell() {
  VIEWS = [
    { id: "start", step: "Start", title: "Start here", build: buildStart },
    { id: "docs", step: "Data & systems", title: "Context & documentation — the data landscape", build: buildDocs },
    ...content.tasks.map((t) => ({
      id: t.id, step: `Task ${t.id.replace("task", "")}`,
      title: `Task ${t.id.replace("task", "")} — ${t.title}`, build: (node) => buildTask(node, t),
    })),
    { id: "bonus", step: "Bonus", title: `Bonus — ${content.bonus.title}`, build: (node) => buildBonus(node, content.bonus) },
    { id: "debrief", step: "Debrief", title: "Debrief — one detection query per defect", build: buildDebrief },
    { id: "explore", step: "Explore", title: "Explore — the raw tables, no SQL required", build: buildExplore },
  ];
  const nav = $("#nav");
  for (const [i, v] of VIEWS.entries()) {
    const b = el("button", "step", `<span class="step-n">${i + 1}</span>${v.step}`);
    b.dataset.view = v.id;
    b.onclick = () => show(v.id);
    nav.append(b);
  }
  const main = $("#main");
  for (const v of VIEWS) {
    const sec = el("section", "view");
    sec.id = `view-${v.id}`;
    main.append(sec);
  }
  $("#copy-schema").onclick = copySchemaForAI;
  // delegated navigation for in-content links: <a data-goto="viewId"> and <a data-cell="cellId">
  main.onclick = (ev) => {
    const a = ev.target.closest("[data-goto],[data-cell]");
    if (!a) return;
    ev.preventDefault();
    if (a.dataset.goto) show(a.dataset.goto);
    else gotoCell(a.dataset.cell);
  };
}

function show(id) {
  const v = VIEWS.find((x) => x.id === id);
  if (!v) return;
  const node = $(`#view-${id}`);
  if (!built.has(id)) {
    built.add(id);
    node.append(el("h2", "view-title", v.title));
    v.build(node);
    node.append(viewFooter(id));
  }
  for (const o of VIEWS) $(`#view-${o.id}`).classList.toggle("active", o.id === id);
  for (const b of document.querySelectorAll("#nav .step")) b.classList.toggle("active", b.dataset.view === id);
  window.scrollTo(0, 0);
}

function viewFooter(id) {
  const i = VIEWS.findIndex((v) => v.id === id);
  const f = el("div", "view-nav");
  if (i > 0) {
    const p = el("button", "nav-btn", `← ${VIEWS[i - 1].step}`);
    p.onclick = () => show(VIEWS[i - 1].id); f.append(p);
  }
  f.append(el("span", "spacer"));
  if (i < VIEWS.length - 1) {
    const n = el("button", "nav-btn next", `${VIEWS[i + 1].step} →`);
    n.onclick = () => show(VIEWS[i + 1].id); f.append(n);
  }
  return f;
}

function viewOfCell(cid) {
  if (/^t(\d)/.test(cid)) return "task" + cid[1];
  if (/^b/i.test(cid)) return "bonus";
  if (/^D\d/.test(cid)) return "debrief";
  return null;
}

function gotoCell(cid) {
  const vid = cid.startsWith("doc-") ? "docs" : viewOfCell(cid);
  if (!vid) return;
  show(vid);
  const card = document.getElementById(cid);
  if (card) {
    if (card.tagName === "DETAILS") card.open = true;
    card.scrollIntoView({ behavior: "smooth", block: "start" });
    card.classList.add("flash");
    setTimeout(() => card.classList.remove("flash"), 1600);
  }
}

// ---------- view: Start ----------
function buildStart(node) {
  node.append(el("div", "start", `
    <p class="lede">It is April 2026. Lucerna Coffee AG has spent two years learning — expensively — that
    “the numbers don't add up” is not a mood, it is a measurable condition. CFO <b>Anna Keller</b> has had one raw
    export pulled from every system, <i>nothing cleaned</i>, “so that we can finally see what is actually there.”
    That export is loaded in this sandbox, in your browser, right now. You are the analysts.</p>

    <h3>What you will do here</h3>
    <div class="start-tasks">
      <div class="st t1"><b>Task 1 — ${content.tasks[0].title}</b><br>${content.tasks[0].framing}</div>
      <div class="st t2"><b>Task 2 — ${content.tasks[1].title}</b><br>${content.tasks[1].framing}</div>
      <div class="st t3"><b>Task 3 — ${content.tasks[2].title}</b><br>${content.tasks[2].framing}</div>
      <div class="st tb"><b>Bonus — ${content.bonus.title}</b><br>${content.bonus.framing}</div>
    </div>

    <h3>How to work</h3>
    <ol class="howto">
      <li><b>Start with the data documentation</b> (next page): the system landscape, the ER model, and what
        every table and column means. That is your baseline — analysts read the map before driving.</li>
      <li>Each task page is a sequence of <b>SQL cells</b>. <span class="chip chip-run">▶ ready to run</span> cells are
        prepared evidence — run them and read the result. <span class="chip chip-todo">✍ YOUR TURN</span> cells are
        deliberately incomplete: follow the instructions in the SQL comments and write the missing piece yourself.</li>
      <li>Every cell is editable — change anything, break nothing. The data is loaded read-only in your browser;
        <b>reload = clean reset</b>.</li>
      <li><b>Check my result</b> compares <i>your</i> output against the canonical expectation and tells you in
        plain words whether you are there yet. It checks your work, not the app.</li>
      <li>Stuck? Each task has <b>Milestones</b> (one honest step at a time) and a <b>Canonical solution</b>
        (the full worked path). Opening them is your call — nothing is locked.</li>
      <li>Working with an AI assistant is allowed and encouraged: the <b>“Copy schema for your AI”</b> button
        (top right) puts every table definition on your clipboard.</li>
    </ol>

    <div class="start-cta">
      <a class="cta primary" data-goto="docs" href="#">Read the data documentation →</a>
      <a class="cta" data-goto="task1" href="#">I know the data — straight to Task 1</a>
    </div>
  `));
}

// ---------- view: Context & documentation ----------
function buildDocs(node) {
  const m = docs.meta;
  node.append(el("p", "purpose", `<b>${m.period}.</b> ${m.as_of}. ${m.framing}`));

  node.append(el("h3", "docs-h", "System landscape — where the data comes from"));
  node.append(el("div", "diagram", `<img src="assets/lucerna_system_architecture.svg" alt="Lucerna system landscape and data flows">`));

  const sysGrid = el("div", "sys-grid");
  for (const s of docs.systems) {
    const ids = Object.entries(s.ids).map(([k, v]) => `<span class="idchip">${k}: <code>${v}</code></span>`).join(" ");
    const tbls = s.tables.map((t) => `<a class="tlink" data-cell="doc-${t}" href="#">${t}</a>`).join(" · ");
    sysGrid.append(el("div", `sys-card sys-${s.id}`, `
      <h4>${s.name} <span class="sys-kind">${s.kind}</span></h4>
      <p>${s.role}</p>
      <p class="sys-int"><b>Integration:</b> ${s.integration}</p>
      ${ids ? `<p class="sys-ids">${ids}</p>` : ""}
      <p class="sys-tables">${tbls}</p>`));
  }
  node.append(sysGrid);

  node.append(el("h3", "docs-h", "Interfaces — how data moves (every arrow in the diagram)"));
  const itf = el("table", "itf");
  itf.append(el("thead", null, "<tr><th>From</th><th>To</th><th>Interface</th><th>What moves, and how</th></tr>"));
  const tb = el("tbody");
  for (const i of docs.interfaces) tb.append(el("tr", null, `<td>${i.from}</td><td>${i.to}</td><td><b>${i.label}</b></td><td>${i.desc}</td>`));
  itf.append(tb);
  node.append(itf);

  node.append(el("h3", "docs-h", "ER model — the intended design of the export"));
  node.append(el("p", "purpose", "Solid arrows are exported key relations; dashed arrows are references by convention (free-text fields, best-effort files). E-mail is the only customer attribute the three systems share."));
  node.append(el("div", "diagram", `<img src="assets/lucerna_er_model.svg" alt="Lucerna ER model of the sandbox export">`));

  node.append(el("h3", "docs-h", "Table documentation — grain, keys, and what every column means"));
  for (const s of docs.systems) {
    node.append(el("h4", "docs-sys-h", s.name));
    for (const t of s.tables) {
      const spec = docs.tables[t];
      const card = el("details", "tdoc");
      card.id = `doc-${t}`;
      card.append(el("summary", null, `<code>${t}</code> <span class="tdoc-meta">${spec.rows.toLocaleString("en-CH")} rows · grain: ${spec.grain} · PK: <code>${spec.pk}</code></span>`));
      const fkNote = spec.fks.length
        ? `<p class="tdoc-fks"><b>Joins:</b> ${spec.fks.map((f) => `<code>${f.col}</code> → <code>${f.ref}</code>${f.kind === "soft" ? " <i>(by convention)</i>" : ""}`).join(" · ")}</p>` : "";
      const rows = spec.columns.map((c) => `<tr><td><code>${c.name}</code></td><td class="ty">${c.type.toLowerCase()}</td><td>${c.desc}</td></tr>`).join("");
      card.append(el("div", "tdoc-body", `<p class="tdoc-note">${spec.note}</p>${fkNote}
        <table class="cols-doc"><thead><tr><th>Column</th><th>Type</th><th>Meaning</th></tr></thead><tbody>${rows}</tbody></table>`));
      node.append(card);
    }
  }

  node.append(el("h3", "docs-h", "SQL snippets — building blocks, not answers"));
  for (const sn of content.t0.snippets) {
    const card = el("div", "cell snippet");
    card.append(el("h4", null, `${sn.id} · ${sn.title}`));
    const pre = el("pre", null, escapeHtml(sn.sql));
    const cp = el("button", "mini", "Copy");
    cp.onclick = () => navigator.clipboard.writeText(sn.sql).then(() => (cp.textContent = "Copied ✓"));
    card.append(pre, cp);
    if (sn.note) card.append(el("p", "note", sn.note));
    node.append(card);
  }
  const aiBtn = el("button", "cta", "Copy schema for your AI — all 18 table definitions");
  aiBtn.onclick = copySchemaForAI;
  node.append(aiBtn);
}

// ---------- views: tasks / bonus / debrief / explore ----------
function buildTask(node, t) {
  const idx = t.id.replace("task", "");
  node.append(el("p", "purpose", `<b>For:</b> Doc 4, Task ${idx}. ${t.framing}`));
  for (const c of t.cells) node.append(cellCard(c));
  if (t.milestones?.length) node.append(batteries("Milestones — one honest step at a time (T1)", t.milestones));
  if (t.canonical?.length) node.append(batteries("Canonical solution — the full worked path (T2). Opening it is your call.", t.canonical, true));
}

function buildBonus(node, b) {
  node.append(el("p", "purpose", `<b>For:</b> Doc 4b (Winter's e-mail). <b>When:</b> after Task 3 — or whenever curiosity wins; peeking spoils nothing. ${b.framing}`));
  for (const c of b.cells) node.append(cellCard(c));
  if (b.canonical?.length) node.append(batteries("Canonical solution (T2)", b.canonical, true));
}

function buildDebrief(node) {
  node.append(el("p", "purpose", "<b>For:</b> the plenary debrief — every data defect in the export, with the query that exposes it. Cross-references point to the task cells where you already met them."));
  for (const d of content.detection_queries) {
    if (d.same_as) {
      const target = String(d.same_as).split("/")[0].trim();
      node.append(el("div", "xref", `<b>${d.defect}</b> — covered by <a data-cell="${target}" href="#">${d.same_as}</a>`));
    } else {
      node.append(cellCard({ id: d.defect, title: `${d.defect} — ${d.title}`, sql: d.sql, expect: d.expect || {}, note: "", kind: "table" }));
    }
  }
}

function buildExplore(node) {
  node.append(el("p", "purpose", "<b>For:</b> free discovery at any point. Pick a table; pivot, filter, and chart it by direct manipulation (drag fields in the viewer's config panel)."));
  const sel = el("select");
  sel.append(el("option", null, "— choose a table —"));
  for (const t of [...TABLES, ...OPTIONAL_TABLES]) { const o = el("option", null, t); o.value = t; sel.append(o); }
  const host = el("div", "explore-host");
  sel.onchange = async () => {
    if (!sel.value) return;
    host.innerHTML = "<div class='empty'>loading…</div>";
    try {
      const res = await runSQL(`SELECT * FROM ${sel.value}`);
      await showResult(host, rowsFromArrow(res));
    } catch (e) { host.innerHTML = `<div class='err'>${e}</div>`; }
  };
  node.append(sel, host);
}

// ---------- cells ----------
function batteries(label, entries, canonical = false) {
  const d = el("details", canonical ? "batteries canonical" : "batteries");
  d.append(el("summary", null, label));
  for (const c of entries) d.append(cellCard(c));
  return d;
}

function cellCard(c) {
  const card = el("div", "cell" + (c.todo ? " todo" : ""));
  card.id = c.id;
  const runnable = /\bSELECT\b/i.test(c.sql);
  const chip = c.todo ? '<span class="chip chip-todo">✍ YOUR TURN</span>'
    : runnable ? '<span class="chip chip-run">▶ ready to run</span>' : "";
  card.append(el("h4", null, `${c.id} · ${c.title} ${chip}`));
  if (c.todo) card.append(el("p", "todo-hint", "This cell is deliberately incomplete — follow the instructions in the SQL comments, edit the query, then run it."));
  const ta = el("textarea"); ta.value = c.sql; ta.rows = Math.min(Math.max(c.sql.split("\n").length + 1, 4), 24); ta.spellcheck = false;
  const bar = el("div", "cellbar");
  const run = el("button", "run", "▶ Run");
  const status = el("span", "status", "");
  bar.append(run, status);
  const out = el("div", "out");
  const verdict = el("div", "verdict-box");
  let lastRows = null;
  let check = null;
  if (hasMachineExpect(c.expect)) {
    check = el("button", "check", "Check my result");
    check.hidden = true;
    check.title = "Compares YOUR last result with the canonical expectation for this cell";
    check.onclick = () => {
      const { ok, why } = checkExpect(c.expect, lastRows);
      verdict.className = "verdict-box " + (ok ? "ok" : "no");
      verdict.innerHTML = ok
        ? `✓ Matches the expected result.${why ? " <i>" + why + "</i>" : ""}`
        : `✗ Not the expected result yet — ${why}. Re-read the cell note, adjust, run again.`;
    };
    bar.append(check);
  }
  run.onclick = async () => {
    status.textContent = "running…"; run.disabled = true;
    const t0 = performance.now();
    try {
      const res = await runSQL(ta.value);
      const rows = rowsFromArrow(res);
      lastRows = rows;
      await showResult(out, rows, c.kind);
      status.textContent = `${rows.length} rows · ${(performance.now() - t0).toFixed(0)} ms`;
      if (check) { check.hidden = false; }
      verdict.className = "verdict-box"; verdict.innerHTML = "";
    } catch (e) { out.innerHTML = ""; status.textContent = ""; out.append(el("div", "err", String(e))); }
    run.disabled = false;
  };
  card.append(ta, bar, out, verdict);
  if (c.note) card.append(el("p", "note", c.note));
  return card;
}

async function copySchemaForAI() {
  let text = "Lucerna BI Sandbox — DuckDB schema (fictional teaching data)\n";
  for (const t of [...TABLES, ...OPTIONAL_TABLES]) {
    try {
      const rows = rowsFromArrow(await runSQL(`DESCRIBE ${t}`));
      text += `\nTABLE ${t}\n` + rows.map((r) => `  ${r.column_name} ${r.column_type}`).join("\n") + "\n";
    } catch (e) { /* skip */ }
  }
  await navigator.clipboard.writeText(text);
  const b = $("#copy-schema"); const old = b.textContent;
  b.textContent = "Copied ✓ — paste into your AI"; setTimeout(() => (b.textContent = old), 2500);
}

function escapeHtml(s) { return s.replace(/&/g, "&amp;").replace(/</g, "&lt;"); }
