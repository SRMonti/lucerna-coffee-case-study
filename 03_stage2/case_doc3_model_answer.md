# MODEL ANSWER — Case Stage 2
# Lucerna Coffee AG: "A Different Kind of Conversation"

*Distributed after the Stage 2 discussion and theory block. This is **one strong answer, not the only defensible one** — several of your solutions may be equally valid with different emphases. Use this document to compare structure and reasoning, not to grade yourself against a template. All figures trace to the case documents.*

---

## Task 1 — Map the flow

**The map.** The D2C order-to-cash process, as it actually runs:

```mermaid
flowchart LR
  A[Customer order<br/>ShopCloud] --> B[Payment authorization<br/>PaySettle]
  S[Subscription renewal<br/>SubFlow-Billing] --> B
  A -->|nightly script<br/>fails 1-2x/week, re-run| C[Order import<br/>proMERA-ERP]
  S -.->|own customer IDs,<br/>no ERP link| C
  C -->|bundle explosion<br/>by hand, stale list| D[Pick & pack<br/>pouch line, 600/day]
  D --> E[Dispatch<br/>shared loading zone<br/>with wholesale]
  E --> F[Delivery]
  F -->|complaints| G[Service<br/>2 of 6 FTE]
  B -->|settlement files<br/>to shared mailbox| H[Manual reconciliation<br/>Furrer]
  G -->|refunds| H
  H --> I[Month-end close<br/>14 working days]
```

**Where errors originate vs. where they are detected** — the analytical core of this task:

| Process step | Errors that *originate* here | Errors *detected* here |
|---|---|---|
| Order capture / systems (ShopCloud, SubFlow, script) | Duplicated subscription shipments (script re-runs, no idempotency); address corruption (import encoding); un-exploded bundles (missing mapping) | — almost none |
| Pick & pack | Some mis-picks (untrained temps, similar pouches); damage (rushed packing, wrong cartons) | Mis-picks *partially*; the log starts here |
| Dispatch / carrier | Late dispatch (capacity backlog) | Damage, some address errors |
| Customer | — | **Everything else**: wrong items, duplicates, missed shipments — often via complaint |
| Finance (mailbox) | Refund backlog (manual processing drowned) | Duplicates and mismatches — weeks later |

**The key insight:** the majority of December's 1,088 errors *originate upstream in data and process design* (missing bundle mapping, non-idempotent import, ID fragmentation) but are *detected downstream* — at the packing bench, by the carrier, or by the customer. Every step of detection lag multiplies cost: a missing bundle mapping caught at SKU go-live costs minutes; caught by a customer at Christmas, it costs a pick error, a complaint, a refund, a support contact, and margin. The process has no early detection points at the steps where the errors are actually born. (This origin-vs-detection separation is exactly what your end-to-end map is *for* — a department-level view cannot show it, which is why local firefighting kept failing.)

## Task 2 — Attack what matters

**Step 1: Rank (Pareto).** Sorting Exhibit C by count:

| Rank | Category | Count | Share | Cumulative |
|---|---|---:|---:|---:|
| 1 | Wrong item or quantity picked | 413 | 38% | 38% |
| 2 | Subscription shipment duplicated or missed | 294 | 27% | **65%** |
| 3 | Address or label error | 185 | 17% | 82% |
| 4 | Damaged in transit | 120 | 11% | 93% |
| 5 | Dispatch later than promised | 76 | 7% | 100% |

Two categories are 65% of the problem; three are 82%. Resources are scarce and the board meets in January — so the answer to "what do we attack?" is: **ranks 1 and 2, with rank 3 riding along** (it shares a root cause with the import path). Ranks 4 and 5 are largely *symptoms of overload* and shrink by themselves once capacity and flow are addressed in Task 3.

**Step 2: Root causes (fishbone logic, evidenced by case facts).**

*Mis-picks (413 · 38% of all errors · cumulative 38%):*
- **Method:** no documented pick standard; bundle explosion by hand from a laminated sheet printed in October — the December gift box was never added; no go-live checklist forcing a mapping before a new webshop SKU sells.
- **People:** eight temporary workers with *nothing written down to train them from* — the knowledge lives in experienced packers' heads.
- **System:** the webshop sells bundles; the ERP knows only individual articles — the translation step is structurally manual.
- **Environment:** overtime, Saturdays, congestion — error-friendly conditions.
→ Root cause in one sentence: **an undocumented, manually-bridged product-data gap, operated under peak load by untrained staff.** The temps are the *trigger*, not the cause.

*Duplicated/missed subscription shipments (294 · 27% · cumulative 65%):*
- **System:** the nightly import script is not idempotent — it doesn't know what it already imported; re-running it after a failure re-creates the day's orders.
- **Method:** "we notice when the numbers look strange, then we re-run it" — an informal practice, not a controlled procedure; no import monitoring or alerting.
- **Data:** three incompatible customer ID schemes mean a duplicate cannot even be *triaged* quickly — nobody can tell a duplicated order from a legitimate second shipment.
→ Root cause: **a fragile integration operated blind, with no dedup key and no monitoring.**

*Address/label errors (185 · 17% · cumulative 82%):* corrupted characters from the import path plus manual re-keying — same import root as above; fixes travel together.

**Step 3: Countermeasures — and the standard that keeps each fix fixed.** A fix without a standard decays; this column is the difference between firefighting and improvement:

| Countermeasure (what changes now) | The standard (what keeps it fixed) | Owner |
|---|---|---|
| Current, complete bundle→article mapping in the system, not on paper; December gift box mapped immediately | **New-SKU go-live checklist:** no webshop SKU sells until its ERP mapping exists and is verified — a mandatory gate, not a habit | Sanders (shop) + Baumann (ERP articles) |
| Documented pick & pack standard (photos, pick sequence, carton selection), used to train the temps *this week* | SOP with owner and revision date; every new worker trained from it before first shift; standard updated when the assortment changes | Baumann |
| Script made *idempotent* — in plain terms: running it twice can no longer create the same order twice, because it checks the ShopCloud order reference before writing; failed imports alert IT instead of being silently re-run | **Import monitoring standard:** daily automated import report (rows expected / imported / rejected); re-runs only via documented procedure | IT lead, sponsored by Keller |
| One-off dedup cleanup of the ERP order history; refund backlog worked down with a temporary task force | Weekly refund-queue report (count, value, oldest case) on the Tuesday page — the queue becomes visible before it becomes a backlog | Furrer |

Note what is *not* on this list: replacing the ERP, buying an integration platform, hiring a data team. Those may come later — but every measure above is achievable in weeks, with current staff, and each one removes a *cause*, not a symptom.

## Task 3 — Protect the promise

**Framing for the board:** the third clause of the strategy statement is breached (OTIF 93.1% vs. the historic 96.5%), and the breach has a mechanism, not a villain: D2C demand (~762 orders/day in December) exceeded the pouch line's nominal 600/day, and the overflow — overtime, temps, parcel staging in the wholesale loading zone — taxed the wholesale operation that clause 3 protects. **The constraint is the packing/dispatch stage — concretely: a pouch line built for 600 orders a day receiving 762.** The 162 daily orders it could not swallow did not disappear; they turned into overtime, Saturday shifts, eight untrained temps, and parcel pallets staged in the wholesale loading zone — until, in week 50, a top-10 OCS truck left four hours late because parcels stood where pallets belonged. That is the slowest step setting the pace for the entire company, including the part it was never supposed to touch — in December it happened *by accident*. The proposal to the board: manage the same constraint *on purpose* — decide explicitly what queues when capacity runs out (parcels) and what never waits (wholesale trucks).

**Three options (Keller asked for options):**

- **Option A — Throttle demand.** *What:* cap advertising until the flow is fixed. *Why it exists:* it is the only lever that acts within days, and clause 3 is being breached now. *Expected effect, in numbers:* cutting spend from CHF 138k back to 95k means ~1,500 fewer new customers a month (at CAC 29: 4,760 → 3,280) — roughly 70 fewer orders a day. Against a 162-a-day overflow, that is relief, not a solution — which is exactly why it is **the pre-agreed emergency valve, not the plan.** January is when the valve is cheapest: demand falls from 16,000 to ~14,200 orders on its own.
- **Option B — Fix the flow and decouple wholesale (recommended core).** *What:* four measures — separate parcel staging from the wholesale loading zone; formalize the second shift with SOP-trained staff instead of ad-hoc overtime; implement all Task 2 countermeasures; and one written priority rule: *parcels queue, wholesale trucks don't — the 7:00 truck loads first.* *Why:* December's damage had two mechanisms — defects and collision with wholesale — and both are removable in weeks, with current people, at near-zero capital. *Expected effect, in numbers:* the staging separation makes the week-50 and week-51 incidents impossible by design, protecting OTIF immediately; the error countermeasures take the rate from 6.8% toward ~4% — at December volume ~450 fewer defective orders a month, and since every defect consumes picking, packing, refunding, and answering, **fewer errors is recovered capacity**. *One concrete chain:* mapping the December gift box is an afternoon of work — it ends the hand-explosion from an outdated laminated sheet, and with it collapses the largest single error source on the floor (413 mis-picks, 38% of everything).
- **Option C — Structural capacity.** *What:* a second consumer-packing line, or a co-packer for the peaks. *Why it must be on the table:* Option B restores today's promise, but it cannot survive next December — on the strategy's path that is ~32,000 orders a month, ~1,520 a day, and one semi-automatic line maxes out at 1,200 even running two full shifts. The ceiling itself must move. *Why not decide it in January:* it is a capital/partner decision that needs evidence — peak forecast, a stable error rate, cost per order — which the measurement discipline built last summer can now produce. *Therefore:* prepare it with data and bring it to the board as a **Q2 decision gate**, sized against the Q4 forecast.

**Who must cooperate, and what each gains:**

| Person | Contribution needed | Their stake |
|---|---|---|
| Baumann (COO) | SOPs, training, shift plan, staging separation | Relief for his floor, a credible headcount/line case for Option C, an end to being the crisis's face |
| Winter (Sales) | Define the OTIF protection rule with us; short weekly check-in | Clause 3 enforced structurally, weekly OTIF transparency, agreed escalation right if it slips again — she becomes the *guardian* of the rule she demanded |
| Sanders (Digital) | Go-live checklist adoption; shop-side mapping discipline | Her team stops drowning in complaints and returns to the roadmap |
| Petrov (Marketing) | Accept the pre-agreed throttle trigger (Option A) as insurance | The growth path stays open; no arbitrary budget cuts |
| Keller (CFO) | Sponsorship, IT priority, board narrative | Options with a mechanism, a timeline, and a measurable exit condition |

(You hold none of these levers yourself — the mandate letter was explicit. The table *is* the plan: every measure is owned by the person with line authority over it; your role is architecture, evidence, and the weekly loop.)

**Verification — the six-week loop (board: mid-January; checkpoint: end of February):**
- **Weekly:** wholesale OTIF (target trajectory back toward ≥96%); daily D2C error rate posted at the packing line (the floor sees its own number); refund queue count/value/oldest.
- **Checkpoint definition of success (end Feb):** OTIF ≥96% and holding; D2C error rate below 4.5% and — as important — *stable week to week*, not just lower (a 4% average that swings between 2% and 7% daily is a different, less trustworthy animal than a 4% that stays between 3.5% and 4.5%); refund backlog below two weeks of intake.
- **Pre-agreed consequence:** if OTIF is not ≥96% at the checkpoint, Option A triggers automatically — advertising throttles until it is. Agreeing the consequence *before* the six weeks is what makes the promise to the board credible.

---

## Common pitfalls we observed (and why they matter)

1. **Solving at the detection point.** "More quality checks at packing" treats where errors *surface*, not where they're *born* — it adds cost and catches the 413 mis-picks after the mapping gap already created them. Inspect less, prevent more.
2. **Jumping to the big system fix.** "Replace the ERP / buy an integration platform" may eventually be right, but it's a 12-month answer to a 6-week question — and without process standards, a new system faithfully automates the old chaos.
3. **The fix without the standard.** Updating the laminated sheet fixes December; the go-live checklist fixes every December after. If your countermeasure list had no "and this is how it stays fixed" column, the errors return with the next new SKU.
4. **Proposing with authority you don't have.** Plans written as instructions to Baumann and Winter ignore the mandate's central constraint. The strongest answers made each measure *owned by its line holder* and made cooperation individually rational.
5. **Promising without a consequence.** "OTIF will recover" is hope; "OTIF ≥96% by end of February or the throttle triggers" is a plan. Boards fund the second kind.
6. **Ignoring the interaction between error rate and capacity.** Rework *is* capacity loss: at 6.8% and December volume, roughly 1,100 orders' worth of picking, packing, refunding, and answering was spent producing nothing. Quality and throughput are the same project here.
