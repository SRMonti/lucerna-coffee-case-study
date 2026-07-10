# MODEL ANSWER — Case Stage 3b (Bonus)
# Lucerna Coffee AG: "Sixteen Weeks"

*Distributed after the bonus exercise. One strong answer, not the only defensible one — but the sentence Winter asked for has, in substance, one honest version.*

---

## The one sentence

> **"Not slipping: April's 95.8% against February's 96.1% lies well inside your process's normal weekly variation — the band is roughly 93.8% to 98.1%, and one ordinary week moves more than the 0.3 points in question — and the only weeks outside that band are January's early ones, which are your recovery, made visible."**

That is the whole answer. Everything below is the justification she didn't ask for but deserves to have on file.

## The arithmetic behind it

**The roll-up first** — her sixteen weeks, aggregated to months (each week counted in the month of its Thursday), reproduce exactly the two numbers the dispute was about:

| Month | Deliveries-weighted OTIF |
|---|---:|
| January (from the 12th — the program's start) | 94.71% |
| **February** | **96.13%** |
| March | 96.00% |
| **April** | **95.82%** |

**The yardstick** — built from the stable plateau (all weeks from February 2 onward, *deliberately excluding* January): mean ≈ **96.0%**, weekly standard deviation ≈ **0.73 percentage points**, band = mean ± 3σ ≈ **[93.8%, 98.1%]**.

**The verdict, week by week:** every February-to-April week sits inside the band — April's weakest (94.85%, the week of the 13th) included. The three tenths separating the monthly means are less than *half of one ordinary week's* movement. Anyone calling that a deterioration signal is reading tea leaves. The only out-of-band points in the whole file are January's first weeks (min 93.64%) — **below** the band, which is not a defect in the data but the January program climbing out of the December hole. The improvement everyone worked for is literally visible as three ascending points.

Human-scale version: sixteen weigh-ins, and the question is whether 0.3 kg between two monthly averages means anything when individual weigh-ins routinely differ by 0.7. It doesn't — and now that's *demonstrated*, not asserted.

## What else to tell her (the answer beyond the sentence)

1. **The recovery is on the chart.** January 12 → 26 climbs 93.6 → 95.3 → into the band and stays. Winter has spent months hearing promises; this is the first artifact that shows the program *working, week by week*. Say so — she has earned the chart, and giving credit to the person who kept the data is how the next data-keeper is recruited.
2. **Agree the rule forward, while nobody is alarmed.** The band turns her weekly report from a spreadsheet into an alarm system, but only if the trigger is agreed in calm weather: *a single week below ~93.8%, or several consecutive weeks drifting below the mean, means we call the accounts before the accounts call us.* That is the same pre-agreed-consequence logic as January's throttle trigger — Winter, of all people, will recognize and respect it.
3. **Keep it hers.** The measure, the file, the vigilance — they were Winter's before anyone built a sandbox. The method is the only thing that's new. The report should keep her name on it.

---

## The Six Sigma lens (deep dive)

*The bonus data is also the day's best laboratory for the method behind the yardstick. Everything below uses the full weekly set — thirteen plateau points, not two monthly means.*

### First, untangle two different σ's

The same Greek letter does two jobs, and confusing them is the most common Six Sigma error in practice. **The band σ is the voice of the process:** how much the process breathes on its own (Winter's weeks: 0.73 pp). **The sigma *level* is the voice of the customer:** how far the process mean sits from the *specification* — the promise made outward (here: the ≥95% expectation common in B2B supply). The band tells you whether the process *changed*; the sigma level tells you whether it is *good enough*. A process can be perfectly stable and nowhere near good enough — stability is a statement about consistency, not quality.

### Why the full set beats the monthly roll-up

Aggregating the thirteen plateau weeks into three monthly means does two kinds of damage at once: averaging shrinks the visible variation (weekly σ 0.73 pp → monthly-mean σ ≈ 0.35 pp), and it collapses the sample from thirteen observations to three. Winter's original two-point dispute was this damage taken to its limit. Rule: estimate variation from the finest honest grain you have.

### Does the verdict depend on the width of the band? (k = 2, 3, 4, 6)

![Winter's sixteen weeks under nested yardsticks at ±2σ, ±3σ, ±4σ: April inside every band including the tightest; January visible below the narrow bands but "normal" at ±4σ.](otif_sigma_bands.svg)

| Band | Range | April's weakest week (94.85) | January's recovery (min 93.64) |
|---|---|---|---|
| mean ± 2σ | [94.52, 97.42] | inside | **below — detected** |
| mean ± 3σ | [93.79, 98.15] | inside | **below — detected** |
| mean ± 4σ | [93.06, 98.87] | inside | inside — *invisible* |
| mean ± 6σ | [91.61, 100] | inside | inside — *invisible* |

Two lessons. **The verdict is unconditionally robust:** April sits inside even the *tightest* defensible band — no choice of k rescues the "it's slipping" reading. **But k is a real decision, not a formality:** widen the band and false alarms vanish — *and so does your ability to see true events*: at ±4σ, January's genuine recovery reads as "nothing happened." The classic ±3σ is the negotiated middle: roughly one false alarm per 370 in-control observations, while real shifts of practical size still surface. Choosing k is choosing which mistake you'd rather make.

### Small-sample honesty (Student's t)

Thirteen points make σ itself an estimate. The normal-curve band quietly assumes σ is *known*; Student's t-distribution charges the honest premium for estimating it from little data — fatter tails, wider band. At the same 99.73% confidence, the t-based prediction band for a single future week is **± 2.95 pp → [93.0, 98.9]**. April: still inside. That is what a robust conclusion looks like — it survives its own assumptions being questioned.

### From "is it stable?" to "how good is it?" — the staircase

![The sigma staircase at Lucerna's volume: 32 failed deliveries per week at 3σ, 19 today, 3 at 4σ, one per nine weeks at 5σ, one per twelve years at 6σ.](sigma_staircase.svg)

Lucerna's plateau runs at ~96% OTIF — a 4% failure rate, i.e. **40,000 defects per million opportunities (DPMO)**, which the industry convention (long-term 1.5σ shift) calls roughly a **3.25σ process**. At Winter's ~483 deliveries a week, the staircase reads, in deliveries a customer never had to chase:

- 3σ (93.3% yield): **32 failures a week**
- today, ≈3.25σ (96.0%): **19 a week**
- 4σ (99.38%): **3 a week**
- 5σ (99.977%): **one every nine weeks**
- 6σ (99.99966%): **one every twelve years**

Note what the yields whisper: the step from 93% to 96% and the step from 96% to 99.4% are the *same size step* on this ladder — and each following step removes ~90%+ of the *remaining* failures. Going from 4σ to 6σ eliminates 99.945% of what 4σ still lets through. The last decimals are the expensive ones; they are also where reputations live.

### The mindset change (why this alters world views on data)

Run the tape forward: at 6σ, Winter's weekly file would read **100.00% for years at a stretch**. The weekly percentage — the very number this whole exercise fought over — would die as a metric: a column of identical values carries no information. At that capability you stop charting rates and start treating each failure as an *event* with its own investigation — the regime of aviation, not of weather reports. That is the deepest lesson in the file: **measurement itself must mature with the process.** The controller's question evolves from "what is the number?" (Stage 1) to "is the number real?" (Stage 2) to "is the process stable?" (Stage 3) to — one day — "what is the story of this one failure?" Data maturity changes the questions, not just the answers.

---

## Mini-pitfalls (four — the first three happened, the fourth is waiting)

1. **The sentence without the band.** "It's noise" is an opinion; "it's inside 93.8–98.1, and here's how that band was built" is a finding. Winter asked one person a question she could have asked anyone — the band is why *this* answer ends the discussion.
2. **Building the band with January included.** The recovery weeks are real data but the wrong yardstick material — they describe a process *still changing*. Include them and the band widens until nothing could ever look abnormal: a yardstick made of the disruption cannot detect disruption. Calm period in, verdict out.
3. **Panicking at 94.85%.** April's weakest week sits a full point inside the band. Flagging it ("but one week dipped!") repeats the original error at weekly resolution — the entire lesson is that points *inside* the band are the process breathing, at any zoom level.
4. **Confusing the customer's line with the process's band.** The ≥95% expectation is a *specification* — crossing it breaks a promise to customers, whatever the statistics say. The band is the *process talking* — crossing it means something changed, whatever the customers noticed. A week at 94.9% is inside the band yet below the spec: statistically unremarkable, commercially real. Manage both lines; never let one impersonate the other.
