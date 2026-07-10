# MODEL ANSWER — Case Stage 1
# Lucerna Coffee AG: "Your First Week"

*Distributed after the Stage 1 discussion and theory block. This is **one strong answer, not the only defensible one** — several of your solutions may be equally valid with different emphases. Use it to compare structure and reasoning, not to grade yourself against a template. All figures trace to the case documents.*

---

## Task 1 — Establish the fact base

**Reliable** (single source, mechanically produced, no definitional ambiguity): orders ~5,400/month; registered customers ~14,000; active subscribers ~3,200; AOV CHF 28; advertising invoices CHF 95,000/month. These numbers come from systems doing what systems do — counting their own events.

**Contradictory** — two contradictions, one visible and one hidden:

1. *June revenue: ~CHF 178,000 (Marketing) vs. ~CHF 150,000 (Finance).* This is not an error — the two teams are answering **two different questions**. Marketing asks: *"How much was ordered?"* Finance asks: *"How much money actually arrived?"*
   Picture ten orders of CHF 28 each on the June screen. Eight ship and the money settles. One customer's card is declined — the coffee never leaves the building. One is Sanders' team testing the checkout. Marketing's report says CHF 280 (ten orders were placed — true). Finance's says CHF 224 (eight payments arrived — also true). That gap is exactly the ~18% in the case, and neither number is wrong. On top of this comes timing: an order placed June 29 that settles July 2 sits in Marketing's June and Finance's July.
   The company's actual mistake: it never agreed *which question the word "revenue" answers*.
2. *The one hidden in plain sight:* a blended ROAS of 4.2 on CHF 95,000 of spend implies the agencies collectively generated **~CHF 400,000 of revenue in a channel that took in ~CHF 150,000.** The agencies claim roughly 2.7× the revenue that exists. Hypothesis: each agency attributes honestly *within its own overlapping window* — the same order is credited three times. How that happens in practice: a customer scrolls past a Lucerna video ad on Tuesday, sees a social post on Thursday, and on Saturday googles "lucerna coffee" and clicks the search ad to place one CHF 28 order. The video agency counts it (a view within its 30-day cookie), the social agency counts it (a view within its 1-day view window), and the search agency counts it (a click within its 30-day window) — per Exhibit A, each is following its own stated rules. One real order, CHF 28 of real revenue, CHF 84 of *reported* revenue. Multiply that pattern across thousands of orders and the reported ROAS figures are internally true and collectively impossible. Consequence: the company is steering its largest discretionary spend with numbers that cannot be compared to reality.

**Missing** (unknown, and must be known): subscriber churn (SubFlow could report it; nobody pulls it). Why it matters this much: at 7% monthly churn, roughly a third of today's 3,200 subscribers — about 1,100 people — are gone within six months. Every new sign-up first replaces a leaver before it grows anything; without this number, "8,900 subscribers by December" cannot be planned, only hoped for; CAC (uncomputable while attribution is broken); a channel P&L (nobody can say whether D2C *earns* anything); refund/chargeback rates (they sit unopened in a mailbox).

**Three problems, in order:**
1. **One revenue definition** — every other number is judged against revenue; until "revenue" means one thing, no report can be defended.
2. **Honest marketing measurement (CAC + de-duplicated attribution)** — the CHF 95,000/month is **63% of channel revenue**; it is the biggest decision being made on the worst data.
3. **Measure churn** — the board's target requires doubling yearly; whether the subscriber base is a bucket or a sieve determines whether that is a growth plan or a treadmill.

## Task 2 — Make the board's sentence measurable

The statement has three commitments — growth (30% of group revenue by end of Y4), margin (channel contribution above blended wholesale ~22%), and protection (wholesale delivery performance). Each clause must own at least one measure; eight in total suffice. This is a strategy-to-KPI cascade in miniature — the theory block's Balanced-Scorecard/Hoshin logic applied to one sentence. Drawn as a breakdown along the organization, so every measure hangs under the area and person who owns it (clause traceability kept as tags: **C1** growth · **C2** margin · **C3** protection):

```mermaid
flowchart TD
  S["<b>Board strategy statement</b><br/><i>one sentence, three commitments:<br/>C1 growth · C2 margin · C3 protection</i>"]

  S --> F["<b>Finance & Controlling</b><br/>CFO A. Keller<br/>analytics: Controller D. Furrer"]
  S --> MK["<b>Marketing</b><br/>Head of Marketing M. Petrov"]
  S --> DG["<b>D2C / Digital</b><br/>Head of Digital L. Sanders"]
  S --> SL["<b>Sales B2B</b><br/>Head of Sales P. Winter"]

  F --> M1["#1 D2C net revenue — C1 · weekly<br/><i>goal: one agreed definition;<br/>run-rate on the doubling path (~2× in 12 months)</i>"]
  F --> M2["#2 Share of group revenue — C1 · monthly<br/><i>goal: trajectory toward 30% by end Y4</i>"]
  F --> M3["#3 Channel contribution margin — C2 · monthly<br/><i>goal: above blended wholesale (~22%)</i>"]
  F --> M6["#6 LTV : CAC — C2 · quarterly<br/><i>goal: ≥ 3 : 1 (reference sheet)</i>"]

  MK --> M4["#4 CAC, fully loaded — C2 · monthly<br/><i>goal: honest baseline first, then reduce</i>"]

  DG --> M5["#5 Subscriber churn — C1 · monthly<br/><i>goal: measure first, then push toward<br/>best-in-class (&lt;4%/month, reference sheet)</i>"]
  DG --> M8["#8 Complaint rate — C3 · monthly<br/><i>goal: hold ≤ 8 per 1,000 orders</i>"]

  SL --> M7["#7 Wholesale OTIF — C3 · weekly<br/><i>goal: hold ≥ 96.5% (today's baseline)</i>"]

  M5 -. feeds .-> M6
  M1 -. "keystone: definition feeds #2, #3, #4, #6" .-> M3
  style S fill:#2b2b2b,color:#ffffff
  style M1 stroke-width:3px
```

How to read it — follow any branch top to bottom: *board sentence → Sales B2B (P. Winter) → #7 OTIF, weekly, hold ≥ 96.5% (C3)*. One owner, one rhythm, one goal per measure. The bold **#1** is the keystone: four other measures inherit its definition — hence fix-first.

| # | Measure | Definition (the part that was missing) | Source | Owner | Freq. |
|---|---|---|---|---|---|
| 1 | D2C net revenue | Net settled receipts (after refunds, failed payments, chargebacks), attributed to **order month**; PSP fees are cost, not revenue deduction | PaySettle recon. w/ ShopCloud | Controlling (Furrer) | weekly |
| 2 | D2C share of group revenue | #1 annualized ÷ group revenue | Controlling | Controlling | monthly |
| 3 | D2C contribution margin | #1 − COGS − fulfillment − payment fees, **before** marketing (marketing shown as its own line) | Controlling build | Controlling | monthly |
| 4 | CAC, fully loaded | (Ad spend + agency fees) ÷ new customers, **de-duplicated, anchored to settled orders** | PaySettle-anchored attribution | Petrov, verified by Controlling | monthly |
| 5 | Subscriber churn | Cancelled ÷ active subscribers, per month; voluntary vs. failed-payment split | SubFlow-Billing | Sanders | monthly |
| 6 | LTV : CAC | Contribution-based lifetime value ÷ #4 (needs #3 and #5 first) | Controlling | Controlling | quarterly |
| 7 | Wholesale OTIF | Complete + on promised date, order level — **unchanged definition, now in the same report** | proMERA-ERP | Winter | weekly |
| 8 | Complaint rate | Complaints ÷ 1,000 shipped orders | Service log | Sanders | monthly |

**Fix first: the revenue definition (#1).** It is the denominator or input of #2, #3, #4 and #6 — fix it and half the table inherits the fix.

## Task 3 — Make one number trustworthy

**The number: revenue.** Chosen over CAC deliberately — CAC cannot be computed honestly until settled revenue exists to anchor attribution to; revenue is the keystone.

**The change:** one written definition (per #1 above), adopted in a short meeting with Keller, Petrov, Sanders, and Furrer and minuted; a **weekly reconciliation routine** — ShopCloud order records against PaySettle settlements, every difference assigned to a named component (cancelled / failed / test / refund / timing); Marketing's gross figure survives, relabeled as an operational leading indicator so nobody's number is "killed." Sanders' team flags test orders at creation — a five-minute fix that removes a permanent contaminant.

**The coalition** (you can instruct no one — so each participant must gain):

| Person | Ask | Their gain |
|---|---|---|
| Furrer | His private file becomes the official routine | Recognition; the work he did alone "since February" is legitimized — your first and easiest ally |
| Sanders | Flag test orders; tolerate one definition | Fewer finance escalations; her operational numbers stay untouched |
| Petrov | Accept the settled-revenue anchor | Framed precisely: *the agencies' windows are the problem, not his competence* — he gains a defensible budget instead of an indefensible one |
| Keller | Mandate the definition in the board pack | The number she can finally stand behind |

**Verification, four weeks out:** two consecutive weekly reconciliations in which the gross-net gap is fully explained by named components, with unexplained residual under 2%. If the residual doesn't close, the residual itself is the finding — escalate that specific component, don't relitigate the definition. (Plan, do, check, act — you have now run one full loop; the theory block gave it its name.)

---

## Common pitfalls we observed (and why they matter)

1. **Accepting the agency numbers at face value.** The single highest-value move in Stage 1 costs one multiplication: 4.2 × CHF 95,000. If your fact base didn't contain the CHF 400,000 impossibility, the most important problem in the case stayed invisible.
2. **Proposing the integration project.** "Connect the systems / build a data warehouse" is a 12-month answer to a 4-week question — and Stage 1's problems are definitional, not technical. (Note what the company actually fixed by September: definitions and routines. The script, the mailbox, and the ID chaos were all still there — remember that.)
3. **The 20-KPI dashboard.** Task 2 capped you at eight for a reason: every measure without an owner, source, and written definition is measurement theater. The company already *had* plenty of numbers; it lacked meaning.
4. **Definitions without gross/net and timing.** A KPI list that says "revenue, monthly" repeats the exact mistake the company made. The precision *is* the deliverable.
5. **Making Petrov the villain.** Plans built on "confront Marketing" die in the first meeting and ignore the facts: Petrov's summary is arithmetically faithful to reports that are individually honest. Attack the attribution mechanics and he becomes a beneficiary; attack him and you've spent your only mandate on an enemy.
6. **The fix without the routine.** A one-time reconciliation proves June; the *weekly* routine keeps every future month proven. If your Task 3 had no recurring mechanism and no named check date, the number drifts back — trust decays faster than it builds.
