# CASE DOCUMENT 2
# Lucerna Coffee AG: Your First Week

*All companies, persons, brands, and systems in this case are fictional. Any resemblance to real entities is coincidental. Figures are illustrative.*

*This document continues Case Document 1. Dates use the same convention: "Y0" is the present year of the case.*

*Reading time: approx. 7–8 minutes. You will work on the assignment at the end of this document.*

---

## The mandate

In June of Y0 you join Lucerna Coffee AG. Your appointment letter, signed by CFO Anna Keller, contains the following passage — she wrote it herself, and she chose the words carefully:

> *"You are appointed Senior Manager Business Transformation & Controlling, reporting directly to the CFO. Your mandate is to make the direct-to-consumer expansion steerable: the management board expects to see, reliably and regularly, where the channel stands, whether it is on the path the board has set, and what must change if it is not.*
>
> *You will have no direct reports. You will work through and with the line organization. Where you need cooperation, you are expected to win it."*

In your first conversation, Keller is more direct. "The board approved a strategy," she says, "and every month I stand in front of them with numbers I cannot fully defend. Marketing tells me one thing, the payment provider's statements tell me another, and when I ask why, I get explanations instead of answers. I don't need more explanations. I need numbers that mean something — and a way of working that keeps them meaning something. That's your job. Start wherever it hurts most."

## What you find

**Monday.** You ask for the D2C channel's standard reporting. There is no standard reporting. There is a folder. In the folder: three agency reports (PDF), a monthly summary Marko Petrov's team assembles in a spreadsheet, an export Lea Sanders' team pulls from ShopCloud when someone asks, and a reconciliation file one of the eight finance staff — a controller named Daniel Furrer — maintains "on the side, since about February, because something kept not adding up."

**Tuesday.** You read the agency reports side by side. Each agency reports its own spend, its own conversions, and its own return on ad spend (ROAS). Each measures success with its own attribution method and window. Together they invoice CHF 95,000 per month (Exhibit A). Each report, on its own, looks excellent. Petrov's summary blends their reported figures, weighted by spend, to a ROAS of about 4.2 — CHF 4.20 of agency-attributed revenue for every franc of advertising spend — and describes the channel's marketing as "performing efficiently at scale." Out of curiosity, you estimate what the reports collectively claim: the blended ROAS times the monthly spend. The result seems far too large for a channel of this size — something does not add up, and you mark it for later.

**Wednesday.** Petrov's monthly summary states June revenue "on track toward CHF 178,000." Furrer's reconciliation of PaySettle settlement files — money that actually arrived, net of refunds, failed payments, and chargebacks — supports roughly CHF 150,000 for the same month. When you ask which number goes to the board, the answer is: it depends who prepares the slide. Marketing counts what ShopCloud records when an order is placed, including orders later cancelled, refunded, or never paid, and including the test orders Sanders' team creates when they deploy changes. Finance counts what settles. Nobody has written down which definition the company means when it says "revenue," and the two figures are never shown side by side — Furrer's file, you realize, is the only place in the company where anyone has tried.

**Thursday.** You visit Sanders. Her team of six is competent, fast, and completely absorbed in the next fourteen days: a packaging refresh, a subscription gift option before the holiday season, an A/B test on the checkout. Their operational numbers — orders, registered customers, active subscribers — are solid and current: about 5,400 orders in June, roughly 14,000 registered customers, about 3,200 active subscriptions at an average order value of CHF 28. When you ask how many subscribers *cancelled* last month, there is a pause. "SubFlow could tell us that," says Sanders. "Nobody's ever pulled it regularly. Honestly, I couldn't tell you if we're filling a bucket or a sieve. New sign-ups look great, though." When you ask what it costs to acquire one new customer, she laughs, not unkindly: "Ask the agencies. You'll get three answers. Four if you ask Marko."

**Friday.** Furrer walks you through the month-end. The freelancer's nightly import script from ShopCloud into proMERA-ERP fails "maybe once or twice a week — we notice when the numbers look strange, then we re-run it." PaySettle's settlement files sit in a shared mailbox and are processed manually into a spreadsheet. Subscription renewals live in SubFlow-Billing under customer IDs that match neither ShopCloud's nor the ERP's, so nobody can say with confidence whether a given payment belongs to a subscription, a one-off order, or a refund of either. June's close took the finance team eleven working days, "and the D2C part is the reason it isn't nine."

On your way out on Friday evening, you pass Petra Winter in the corridor. She is friendly, brief, and precise: "Welcome. A word of advice — whatever you build for the webshop people, keep it away from my delivery performance. The day a wholesale truck leaves late because of parcel chaos, you and I will have a different kind of conversation." She smiles and is gone.

## The situation, in short

The channel is real: coffee ships, customers subscribe, money arrives. The board's sentence — thirty percent, at superior margin, without harming wholesale — hangs over everything, and on current run-rate the channel stands at roughly 3.5% of group revenue. Between here and there sits a way of working in which every function keeps its own numbers, defined its own way, in its own tool, reconciled by one controller's private file — and in which the honest answer to most of Keller's questions is: *it depends which spreadsheet you open.*

Keller expects your first structured view at the end of the month. She has told the board you are here. Winter is watching. Petrov believes the numbers are fine. Sanders is too busy shipping to care about definitions. You have a mandate, a desk, and no direct reports.

---

## Your assignment (Stage 1)

Work through the three tasks below. There is no prescribed method and no prescribed tool — use whatever you judge effective, and work alone or in groups as you prefer. Prepare each result so you can present it to the plenary in a few minutes (one page or one flipchart per task). You will not have time to do everything perfectly; deciding what matters most is part of the work.

**Task 1 — Establish the fact base.**
Map the channel's numbers: which are reliable, which contradict each other (with your hypothesis why), and which are missing entirely. Close with the three problems you would tackle first, in order.

**Task 2 — Make the board's sentence measurable.**
Translate the strategy statement into at most eight measures Keller can defend in front of the board. For each: precise definition (gross or net, which period), source system, owner, frequency. Name the one definition you would fix first.

**Task 3 — Make one number trustworthy.**
Pick the most critical broken number from Task 1 and design its fix: what exactly changes, who must cooperate and how you win them without authority to instruct, and how — and when — you will check whether it worked.

---

## Exhibit A — Agency reporting summary, June Y0 (as compiled by Marketing)

| Agency / channels | Monthly spend (CHF) | Agency-reported ROAS | Attribution basis (as stated in each report) |
|---|---:|---:|---|
| Agency 1 — Search | 40,000 | 4.8 | "Click-based, 30-day window" |
| Agency 2 — Social | 35,000 | 3.9 | "Click + view, 7-day click / 1-day view" |
| Agency 3 — Video & affiliate | 20,000 | 3.6 | "Last-touch, 30-day cookie" |
| **Total / blend** | **95,000** | **≈ 4.2 (spend-weighted)** | |

*Source: monthly agency reports; blend as calculated in Marketing's summary spreadsheet.*

## Exhibit B — Two views of June revenue

| View | Amount (CHF) | Counted by | Counting what |
|---|---:|---|---|
| Marketing summary | ~178,000 | ShopCloud order records | Order value at time of order placement (gross; incl. later cancellations, refunds, failed payments, test orders) |
| Finance reconciliation | ~150,000 | PaySettle settlement files | Net settled receipts (after refunds, failed payments, chargebacks; by settlement date) |

*Source: Petrov monthly summary; Furrer reconciliation file.*

---

## Appendix — Additional terms used in this document

- **CAC — Customer Acquisition Cost** — total marketing/sales spend ÷ number of newly acquired customers.
- **LTV — Customer Lifetime Value** — expected total contribution from a customer over the whole relationship; must exceed CAC.
- **Churn** — share of subscribers cancelling per period; the leak in the subscription bucket.
- **ROAS — Return on Ad Spend** — ad-attributed revenue ÷ ad spend; sensitive to *who* attributes and over *which time window*.
- **Attribution / attribution window** — the method and time span by which a sale is credited to an advertisement; different platforms use different, overlapping windows, so summed platform-attributed revenue can exceed real revenue.
- **Chargeback** — a payment forcibly reversed by the cardholder's bank after a dispute.
- **Data reconciliation** — verifying that the same business fact (e.g., June revenue) matches across independent systems.

*(Terms from Case Document 1's appendix continue to apply.)*
