/* Lucerna BI Sandbox — Stage 3 classroom app (ADR-001 v1.0)
 * Layers: DuckDB-WASM (compute, Web Worker) · Perspective (every result: grid/pivot/chart)
 *         Observable Plot (canonical statistical charts) · this thin vanilla shell (orchestration only)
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

let db, conn, perspective, psWorker, Plot, content;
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
    bootLog("loading content.json …"); bootFill(0.05);
    content = await (await fetch("./content.json")).json();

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

    render();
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

// ---------- rendering ----------
function render() {
  const main = $("#main"), nav = $("#nav");
  const sections = [];
  for (const t of content.tasks) sections.push(taskSection(t));
  sections.push(bonusSection(content.bonus));
  sections.push(debriefSection(content.detection_queries));
  sections.push(exploreSection());
  sections.push(referenceSection(content.t0));
  for (const s of sections) {
    main.append(s.node);
    const a = el("a", null, s.title); a.href = `#${s.node.id}`;
    nav.append(a);
  }
  $("#copy-schema").onclick = copySchemaForAI;
}

function sectionShell(id, title, purpose, accent) {
  const node = el("section", `stage ${accent || ""}`); node.id = id;
  node.append(el("h2", null, title));
  node.append(el("p", "purpose", purpose));
  return { node, title };
}

function taskSection(t) {
  const idx = t.id.replace("task", "");
  const s = sectionShell(t.id, `Task ${idx} — ${t.title}`,
    `<b>For:</b> Doc 4, Task ${idx}. <b>When:</b> the Stage-3 hands-on block. ${t.framing}`, `accent${idx}`);
  for (const c of t.cells) s.node.append(cellCard(c));
  if (t.milestones?.length) s.node.append(batteries("Milestones — one honest step at a time (T1)", t.milestones));
  if (t.canonical?.length) s.node.append(batteries("Canonical solution — the full worked path (T2). Opening it is your call.", t.canonical, true));
  return s;
}

function bonusSection(b) {
  const s = sectionShell("bonus", `Bonus — ${b.title}`,
    `<b>For:</b> Doc 4b (Winter's e-mail). <b>When:</b> after Task 3 — or whenever curiosity wins; peeking spoils nothing. ${b.framing}`, "accentB");
  for (const c of b.cells) s.node.append(cellCard(c));
  if (b.canonical?.length) s.node.append(batteries("Canonical solution (T2)", b.canonical, true));
  return s;
}

function debriefSection(dq) {
  const s = sectionShell("debrief", "Debrief — one detection query per defect (D1–D8)",
    "<b>For:</b> the plenary debrief — every data defect in the export, with the query that exposes it. Cross-references point to the task cells where you already met them.");
  for (const d of dq) {
    if (d.same_as) {
      const target = String(d.same_as).split("/")[0].trim();
      s.node.append(el("div", "xref", `<b>${d.defect}</b> — covered by <a href="#${target}">${d.same_as}</a>`));
    } else {
      s.node.append(cellCard({ id: d.defect, title: `${d.defect} — ${d.title}`, sql: d.sql, expect: d.expect || {}, note: "", kind: "table" }));
    }
  }
  return s;
}

function exploreSection() {
  const s = sectionShell("explore", "Explore — the raw tables, no SQL required",
    "<b>For:</b> free discovery at any point. Pick a table; pivot, filter, and chart it by direct manipulation (drag fields in the viewer's config panel).");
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
  s.node.append(sel, host);
  return s;
}

function referenceSection(t0) {
  const s = sectionShell("reference", "Reference — snippets & schemas (T0)",
    "<b>For:</b> never being blocked on syntax or table names. Copy freely; the snippets are building blocks, not answers.");
  for (const sn of t0.snippets) {
    const card = el("div", "cell snippet");
    card.append(el("h4", null, `${sn.id} · ${sn.title}`));
    const pre = el("pre", null, escapeHtml(sn.sql));
    const cp = el("button", "mini", "Copy");
    cp.onclick = () => navigator.clipboard.writeText(sn.sql).then(() => (cp.textContent = "Copied ✓"));
    card.append(pre, cp);
    if (sn.note) card.append(el("p", "note", sn.note));
    s.node.append(card);
  }
  const schemaHost = el("div", "schemas", "<h3>Table schemas</h3>");
  s.node.append(schemaHost);
  buildSchemaCards(schemaHost);
  return s;
}

async function buildSchemaCards(host) {
  for (const t of [...TABLES, ...OPTIONAL_TABLES]) {
    try {
      const res = await runSQL(`DESCRIBE ${t}`);
      const rows = rowsFromArrow(res);
      const card = el("div", "schema-card");
      card.append(el("h4", null, t));
      card.append(el("div", "cols", rows.map((r) => `<span>${r.column_name}</span> <em>${r.column_type}</em>`).join("<br>")));
      host.append(card);
    } catch (e) { /* optional table absent */ }
  }
}

function batteries(label, entries, canonical = false) {
  const d = el("details", canonical ? "batteries canonical" : "batteries");
  d.append(el("summary", null, label));
  for (const c of entries) d.append(cellCard(c));
  return d;
}

function cellCard(c) {
  const card = el("div", "cell" + (c.todo ? " todo" : ""));
  card.id = c.id;
  card.append(el("h4", null, `${c.id} · ${c.title}` + (c.todo ? ' <span class="badge">YOUR TURN</span>' : "")));
  const ta = el("textarea"); ta.value = c.sql; ta.rows = Math.min(Math.max(c.sql.split("\n").length + 1, 4), 24); ta.spellcheck = false;
  const bar = el("div", "cellbar");
  const run = el("button", "run", "▶ Run");
  const status = el("span", "status", "");
  bar.append(run, status);
  const out = el("div", "out");
  run.onclick = async () => {
    status.textContent = "running…"; run.disabled = true;
    const t0 = performance.now();
    try {
      const res = await runSQL(ta.value);
      const rows = rowsFromArrow(res);
      await showResult(out, rows, c.kind);
      status.textContent = `${rows.length} rows · ${(performance.now() - t0).toFixed(0)} ms`;
    } catch (e) { out.innerHTML = ""; status.textContent = ""; out.append(el("div", "err", String(e))); }
    run.disabled = false;
  };
  card.append(ta, bar, out);
  if (c.note) card.append(el("p", "note", c.note));
  if (c.expect && Object.keys(c.expect).length) {
    const d = el("details", "expect");
    d.append(el("summary", null, "expected shape (self-check)"));
    d.append(el("pre", null, escapeHtml(JSON.stringify(c.expect, null, 1))));
    card.append(d);
  }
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
