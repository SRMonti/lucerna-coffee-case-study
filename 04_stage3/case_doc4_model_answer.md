# MODEL ANSWER — Case Stage 3
# Lucerna Coffee AG: "What Is Actually There"

*Distributed after the Stage 3 discussion and theory block. This is **one strong answer, not the only defensible one** — your queries may differ in style and still be right. Every figure below comes from the sandbox data itself; the analysis environment's "canonical solution" batteries contain the exact queries.*

---

## Task 1 — One number, at last

Ten months ago, this was ten orders on a screen: eight shipped, one card declined, one test. Here is the same picture in full, in francs — the complete bridge from Marketing's June to Finance's June, with **no unexplained residual**:

| # | Step | CHF |
|---|---|---:|
| 1 | Gross — every June order record (Marketing's question: *"how much was ordered?"*) | **179,863** |
| 2 | − never paid (card declined at checkout) | −18,207 |
| 3 | − cancelled before shipping | −6,425 |
| 4 | − the team's own test orders | −1,653 |
| 5 | **= shipped order value** (order-dated) | **153,578** |
| 6 | + renewals billed but never shipped (they were *charged*, so the money side is CHF ~200 higher — Task 2 explains why) | +200 |
| 7 | − June-ordered money that settles in July (timing out) | −27,774 |
| 8 | + May-ordered money that settles in June (timing in) | +24,518 |
| 9 | **= charges settled in June** | **150,522** |
| 10 | − refunds settled in June | −1,878 |
| 11 | − chargebacks | −156 |
| 12 | **= NET SETTLED REVENUE (Finance's question: *"how much money arrived?"*)** | **148,488** |
| — | *memo: PSP fees — visible in the data, booked as operating cost, **not** a revenue deduction* | *(3,732)* |

Three teachings sit in this table. **First**, the two departments were answering different questions, and both answered correctly — the 18% gap is lines 2–4 plus timing, named to the franc. **Second**, the fees memo is the classic trap: several groups subtracted the 3,732 and "found" a worse number; per the company's own revenue definition, fees are cost, not a revenue reduction. **Third**, line 6 is forensics in miniature: the money trail is CHF ~200 *fatter* than the shipping trail, because a handful of subscription renewals were charged but never became orders — the gap between two systems, visible as a rounding-sized wrinkle in a reconciliation. Small numbers can be loud evidence.

## Task 2 — Weigh the dirt

The census, counted from the export, mapped to the December errors it caused:

| Data defect (found & counted) | In the data | December error category it fed | Dec count |
|---|---:|---|---:|
| Un-exploded bundle lines — a webshop SKU sitting where an article number belongs | **2,670** lines (2,049 of them the gift box) | Wrong item picked | 413 |
| Orders the script wrote twice — same source reference, two ERP orders | **364** duplicated refs, clustered on **12 dates** | Subscription duplicated/missed | 294 |
| Renewals billed but never shipped (error log, no ERP order) | **289** (104 in December) | Subscription duplicated/missed | 294 |
| Mangled customer records (`Ã¤` where `ä` belongs) | **3,157** rows — 9.1% of all ERP customers | Address/label error | 185 |
| Customers no system can match — *naive* e-mail join | **1,241** unmatched → **0** after normalization | *(blocks triage of everything above)* | — |

The claim from your assignment — *the data defects and the physical defects are the same defects* — holds line by line: every December error category traces to a countable artifact that was sitting in the export all along.

Two rankings matter, and they differ. **By count**, mojibake wins. **By business impact**, the order is different: the bundle orphans fed the single largest error category; the duplicate/missed renewals burned customer trust twice over (two boxes, or none, while "the system believed otherwise"); and the biggest franc figure of all sits in a table with only 51 rows — the agency reports, claiming **CHF 400,500** of June revenue in a channel whose actual net was 148,488, a **2.7×** fiction steering the company's largest discretionary spend. *Impact is not row count.*

And one meta-lesson: the unmatchable-customers defect produced no December error directly — it is the defect that made all the others **undiagnosable**. For two years, Furrer's private mapping file (70% coverage, ~3% wrong) stood in for what turned out to be one query: lower-case, trim, strip the `+alias` — and 1,241 unmatched customers become zero. Sometimes "we need a data integration project" is actually "we need a normalization rule, written down."

## Task 3 — Answer Keller's question

**Method in one sentence:** build a yardstick from a calm period, then ask whether later days stay inside it. October — after the summer's measurement discipline, before the Q4 storm — averaged a **3.79%** daily error rate; adding three times October's day-to-day wobble gives an upper band of **11.78%**. Any later day above that line is not "normal breathing."

![Daily D2C order error rate Oct–Mar vs. the October yardstick: calm baseline, the Nov–Jan storm with 10 days above the band (worst 25.2%, 23.2%, 22.6%, each adjacent to a dotted script-failure date), and the post-fix window with 0 of 32 days above — lower and steady.](stage3_yardstick_chart.svg)

*Figure: the yardstick chart, generated directly from the sandbox data (`stage3_yardstick_chart.svg`, vector — scales cleanly into slides and print). Blue: October baseline with mean (dashed) and upper band (solid). Dotted verticals: the duplicate-import failure dates from Task 2 — note how the red out-of-band days sit beside them. Green: the post-fix window.*

**What the yardstick shows:**
- **The storm (Nov–Jan):** **10 of 62 days** blew through the band — the worst three hit **25.2%, 23.2%, and 22.6%**, and each of those days sits within days of a duplicate-import date from Task 2. The process chart and the defect census describe *one system*: the spikes are the script failures, wearing a different unit.
- **Post-fix (Feb 15 onward):** **0 of 32 days** above the band, mean down to **4.69%**, and the day-to-day spread collapsed to roughly a third (σ 6.65pp → 2.33pp). Lower *and* steady — a 4% that swings 2–7% daily is a different, less trustworthy animal than a 4% that holds 3.5–4.5%; Lucerna now has the second kind.

**The slide for the June board gate** — four statements, each honest about how well it is known:

1. **Has the process changed? Yes — proven.** Mean daily error rate 6.7% (storm) → 4.7% (post-fix); variability down to a third.
2. **Is it stable? Yes — proven.** Zero of 32 post-fix days outside the October yardstick, versus 10 of 62 during the storm.
3. **Is OTIF slipping (95.8 vs. 96.1)? Honestly: not answerable from two monthly points — and saying so is the finding.** Keller's own standard allowed exactly this answer. The mechanism to answer it properly already exists — Winter's weekly report, running since January; put those weeks through the same yardstick. *(The bonus document does precisely that.)*
4. **The capacity decision? The stable ~4% process carries today's volume — but not next December's.** On the strategy's path that peak is ~1,520 orders/day against a two-shift ceiling of 1,200. Recommendation: the gate approves structural capacity (Doc 3's Option C), now sized on evidence — which is what was promised to the board in January.

Two things we know, one thing we honestly don't yet (with the fix named), and the decision the knowable things already support.

---

## Common pitfalls we observed (and why they matter)

1. **One grand average.** Computing a single mean over October–March buries the storm and the recovery in one number (~5%). Phases first, statistics second — the *story* of the series is that it has three chapters.
2. **The wrong denominator.** Dividing weekday errors by weekday-*placed* orders quietly drops weekend demand from the denominator and inflates every daily rate. Orders placed Saturday ship Monday; the `workday_map` snippet exists because this trap catches professionals routinely.
3. **Textbook limits on a real process.** Binomial formula limits declared even the *calm* period "out of control" — real processes carry more day-to-day character than the coin-flip model assumes. Build the band from the process's own observed behavior (the October wobble), not from a formula's idealized one.
4. **Forcing an OTIF verdict.** Groups that answered "slipping" or "noise" from the two monthly points were both guessing — confidently. The disciplined answer was the uncomfortable one; it was also, as the bonus shows, the correct one.
5. **Ranking dirt by row count.** 3,157 mojibake rows outnumber 51 agency-report rows; the 51 rows distorted a CHF 95k-per-month spending decision by a factor of 2.7. Weigh defects by the decisions they corrupt, not by the rows they occupy.
6. **Stopping at "the number went down."** Level without stability is luck. The board slide's power is the *pair*: lower AND holding — that is what "under control" means, and it is the difference between a trend you report and a process you can promise.
