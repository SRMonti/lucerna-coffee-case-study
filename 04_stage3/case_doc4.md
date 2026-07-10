# CASE DOCUMENT 4
# Lucerna Coffee AG: What Is Actually There

*All companies, persons, brands, and systems in this case are fictional. Any resemblance to real entities is coincidental. Figures are illustrative.*

*This document concludes the case begun in Documents 1–3. It is now April of Y1 — four months after the December crisis.*

*Reading time: approx. 7 minutes. You will work on the assignment at the end of this document, in pairs, using the analysis environment provided in class.*

---

## What the winter brought

The program you proposed in January held, and so did its deadline. The board approved the plan — including the clause everyone privately expected to be tested: if wholesale delivery performance was not back above 96% by the end of February, advertising would throttle automatically. Through January the measures went in one after another: a written pick-and-pack standard, and for the first time something to actually train the temporary workers from; the parcel staging moved out of the wholesale loading zone for good; from the first of February, no webshop product could go on sale without its article mapping in place — the December gift box got its mapping the same day; and in mid-February, IT replaced the nightly import with a version that knows what it has already imported and reports every morning what it did. The refund task force worked the queue down to nothing by the middle of March.

At the end-of-February checkpoint, wholesale OTIF stood at **96.1%**. The throttle was never pulled. Petra Winter read the number in the weekly report she now receives, and sent back a reply of exactly four words: *"Keep it that way."*

The error rate told a similar story — 4.7% in February, 4.1% in March, and, more striking to anyone watching the daily figures posted at the packing line, *steadier*: the wild day-to-day swings of December had visibly calmed since mid-February.

## The question that remains

April's numbers are good. Orders run at roughly 19,500 a month; active subscriptions have passed 11,400; acquisition cost sits near CHF 27 and monthly churn near 4.8%. The month-end close has come back down to twelve working days — better than December's fourteen, still nobody's idea of good.

And yet two questions hang over the quarter, and they are really the same question.

The first is small and sharp. The April OTIF reading is **95.8%** — three tenths below February's checkpoint. Winter noticed within the hour. Is the process slipping again as volume climbs, or is this the normal breathing of a number that will never sit perfectly still? Nobody in the building can answer that with anything better than an opinion — and opinions, on this particular number, have a history.

The second is large and expensive. The strategy's arithmetic has not gone away: on the current path, *next* December lands at roughly **twice last December's volume**. The board has set a decision gate for Q2 — a second consumer-packing line, or a co-packer for the peaks — and Keller has made her position plain: *"Last January I promised the board a mechanism, a timeline, and a measurable exit condition, and we delivered all three. I am not going back in June with a gut feeling. Either we can show that this process is stable and say what it can carry — or we cannot, and then that is the finding."*

## The sandbox

Which is why, in the second week of April, Keller signed off on something the company has never had: a working copy of everything, in one place. The IT lead extracted it over a weekend; you set up the analysis environment on Monday.

What landed in the sandbox is an honest export, not a polished one: the full ShopCloud order and customer data; SubFlow's subscriptions and every billing event it ever ran; the ERP's order tables *as the nightly script wrote them over seventeen months — including everything it wrote twice*; the PaySettle settlement files concatenated straight out of the shared mailbox; the agencies' monthly report figures re-typed into one table; the packing-floor error log, which exists digitally only from October onward — before that it was paper, and the paper was never typed up; and Daniel Furrer's private customer-matching file, seventy-odd percent complete, which for two years was the only bridge anyone had between three systems that do not share a single identifier.

"Nothing has been cleaned," Keller said when she handed you the access. "That is deliberate. For once I want to see what is actually there."

Furrer stopped by your desk the same afternoon and looked at the table list for a long moment. "Two years," he said, "and this is the first time it's all in one place. I have questions I've been saving up."

---

## Your assignment (Stage 3)

Work in pairs in the analysis environment. Any tool or assistance you find useful is fair game — the environment is yours. Prepare your findings for a short plenary discussion.

**Task 1 — One number, at last.**
Reconstruct June of Y0 from the raw data: Marketing's revenue figure, Finance's figure, and the full bridge between them in francs, component by component.

**Task 2 — Weigh the dirt.**
Find and count each kind of data defect in the export (duplicated orders, unmapped articles, mangled records, unmatchable customers), rank them by business impact, and connect your ranking to the December error categories. Test the claim: *the data defects and the physical defects are the same defects.*

**Task 3 — Answer Keller's question.**
Determine from the daily error log whether the process genuinely changed after the February measures — and whether it is now stable within a predictable band. Apply the same lens to April's 95.8% vs. February's 96.1% OTIF, and close with one slide for the June board gate: what the process can reliably carry.

---

## Exhibit A — The sandbox inventory (as loaded)

| Export | Source system | Contents | Approx. rows |
|---|---|---:|---:|
| Orders + customers + order lines | ShopCloud | Every order ever placed, all statuses, both channels | ~172,000 / ~49,000 / ~195,000 |
| Subscriptions + billing events | SubFlow-Billing | Full history incl. failed and retried billings | ~16,000 / ~119,000 |
| Orders + order lines + customers + articles | proMERA-ERP | As written by the nightly script, Nov Y-1 – Mar Y1 | ~145,000 / ~175,000 / ~35,000 / 14 |
| Settlement transactions | PaySettle | Charges, refunds, chargebacks, fees; one row each | ~296,000 |
| Agency report figures | Marketing (re-typed) | Monthly spend + reported attributed revenue per agency | 51 |
| Packing error log | Production | Digital from Oct 1 Y0; paper before, never digitized | ~4,400 |
| Customer-matching file | D. Furrer | Partial cross-system mapping, mixed confidence | ~11,300 |

## Exhibit B — Where things stand (April Y1 vs. the February checkpoint)

| Measure | End-Feb checkpoint | April Y1 |
|---|---:|---:|
| Wholesale OTIF | **96.1%** | **95.8%** |
| D2C order error rate | 4.7% (Feb) → 4.1% (Mar) | trending just under 4% |
| D2C orders / month | ~15,800 (Feb) | ~19,500 run-rate |
| Active subscribers | ~10,400 | 11,400 |
| Customer acquisition cost | ~CHF 28 | ~CHF 27 |
| Subscriber churn / month | ~5.1% | 4.8% |
| Month-end close | 13 wd | 12 wd |
| Refund backlog | cleared by mid-March | — |

*The board's Q2 capacity gate: June. On the strategy's path, next December ≈ 2× last December's volume.*

---

## Appendix — Terms

All terms from the appendices of Case Documents 1–3 continue to apply. No new terms are introduced in this document; the analysis environment and the accompanying theory session introduce the remaining methods of this course.
