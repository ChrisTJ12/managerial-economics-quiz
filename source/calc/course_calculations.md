# MGMTFE 405 Managerial Economics — Catalog of Calculation Types

Built for Eng's study-guide calculators. Written Dec 8, 2026 (Pacific time). Final exam: Sat Dec 12, 2026.

**What this is.** Every distinct calculation the course materials actually require, with formulas, worked examples that use the course's own numbers, common traps, and a one-line calculator spec. Nothing here comes from outside the course.

**Rules used.**
- Every worked example comes from a course file. The source path (and question number, line range or item id where there is one) is given with it.
- Anything I computed that the source does not state is labelled **(my arithmetic)**. Anything that is my own algebraic rearrangement of a course formula is labelled **(my algebra)**.
- I re-computed every example in Python and checked each cited number against the source text (see the last section, "Verification").
- This file does not use the existing files in this folder (ANCHORS.md, anchors.json, SHEET_NOTES.md, calc_logic.js …). Those came from Eng's Google Sheet, not from course materials.

---

## Source key (all paths start with `/workspace/ucla/me/`)

| Code | File |
|---|---|
| SF | `sample-final.txt` (25-question sample final) |
| SFS | `sample-final-solutions.txt` (same, with solutions; question numbers are the same) |
| TA-W1 … TA-W8 | `m3pack/ta/TA_Fall26_WeekN_transcript_CLEANED.txt` (TA Geer Ang's sessions, cleaned transcripts) |
| SL-W1 … SL-W8 | `ta_slides/wN.txt` (the TA's slide text) |
| G-xxx | `quiz/geer_items.json`, item id `g-mN-qNN` (the instructors' practice site) |
| ITEMS | `quiz/items.json` (all 142 practice items; ids like `t16`, `s4`) |
| M1-IP | `m1text/M1_inperson__m1_inperson.txt` |
| M1-async | `m1text/async__<title>.txt` |
| M2-async | `m2pack/<title>.txt` (e.g. `m2pack/Elasticities.txt`) |
| M3-async | `m3pack/txt/<title>.txt` |
| M3-IP | `m3pack/txt/Slides Module 3 In-Person Lecture (will update after class).txt` |
| M3-1031 | `m3pack/cap/26F MGMTFE 405 Sec 01_ Perez Truglia on 10_31_2026 2_00 PM_Captions_English (United States).txt` (live class, Oct 31) |
| M4-async | `m4pack/txt/<title>.txt` |
| M4-IP | `m4pack/txt/Slides Module 4 In-Person Lecture (will update after class).txt` |
| M4-live | `m4pack/cap/live_11_7.txt`, `m4pack/cap/live_11_14.txt` |
| M5-async | `m5pack/<title>.txt` |
| M5-IP | `m5pack/Slides Module 5 In-Person Lecture (will update after class).txt` |
| MODn | `guide_html/content/moduleN.md` (my own earlier write-up; used only as a cross-check) |

## Conventions that apply to every entry

- **Sign of own-price elasticity.** The Law of Demand makes it negative. The TA says a positive own-price elasticity "is likely wrong" (TA-W2). Slides write the markup rule with $|E|$; the lecture notes write it with signed $E_D$. Same rule.
- **Two ways to get elasticity (TA-W2).** Method 1: you are given two data points, so you approximate (base-point or arc/midpoint). Method 2: you are given the whole demand curve, so you compute the exact point elasticity.
- **Inverse vs. regular demand.** Regular demand has $Q$ on the left. Inverse demand has $P$ on the left. Elasticity needs the slope of the regular demand ($\frac{dQ}{dP}$). MR needs the inverse form.
- **Units.** Per-unit vs. total, thousands vs. millions (Boeing is in $ millions), cents vs. dollars (electricity example). The TA joked she may take points off for missing units (TA-W5).
- **Exam format.** The final is multiple choice, so exactly one option is right; a question can have "not enough information" as the right answer (SF Q2).

---

## Index of calculation types

| # | Calculation type | Module(s) |
|---|---|---|
| C1 | Firm value (present discounted value of profits) | M1, M5 |
| C2 | Marginal cost from a cost table; marginal benefit vs. marginal cost | M1, M3 |
| C3 | Quantity demanded from a willingness-to-pay schedule | M1, M3 |
| C4 | Consumer surplus (discrete and triangle) | M1, M3, M4 |
| C5 | Linear demand and supply: regular ⇄ inverse form, and shifts | M1, M2 |
| C6 | Competitive equilibrium (linear demand and supply), incl. shifts and fixed supply | M1, M4 |
| C7 | Comparative statics (direction of change in P and Q) | M1 |
| C8 | Own-price elasticity from two data points (base-point, arc) | M2 |
| C9 | Own-price point elasticity from a demand function; elasticity along a line | M2 |
| C10 | Income elasticity | M2 |
| C11 | Cross-price elasticity | M2 |
| C12 | Predicting the quantity change and the revenue change from elasticity | M1, M2 |
| C13 | Marginal revenue from linear demand (three-step method) | M2, M4 |
| C14 | Marginal revenue ⇄ price and elasticity | M2 |
| C15 | Profit-maximizing quantity and price (price searcher / monopoly) | M2, M4, M5 |
| C16 | Markup rule (optimal price from MC and elasticity) | M2, M3 |
| C17 | Estimating demand by regression, and elasticity from the estimate | M2 |
| C18 | Break-even quantity | M2 |
| C19 | Economic profit vs. accounting profit | M2 |
| C20 | Revenue-maximizing price vs. profit-maximizing price; choke price | M2 |
| C21 | Cost dictionary and cost curves (TC, FC, VC, ATC, AVC, AFC, MC; minimum ATC; economies of scale) | M3, M4 |
| C22 | Production: marginal product, diminishing returns, returns to scale | M3 |
| C23 | Cost-effectiveness (benefit per dollar) | M3 |
| C24 | Sunk vs. avoidable costs (finish or stop) | M3 |
| C25 | First-degree price discrimination | M3 |
| C26 | Segment (third-degree) pricing, incl. arbitrage / monitoring comparison | M3 |
| C27 | Adding demand curves | M3 |
| C28 | Simple pricing from a total-WTP table (marginal WTP) | M3 |
| C29 | Flat fee | M3 |
| C30 | Two-part tariff | M3 |
| C31 | Auctions: bidding and winner's surplus | M3 |
| C32 | Price-taker profit maximization (P = MC) and profit | M4 |
| C33 | Shutdown rule (operate vs. shut down) | M4 |
| C34 | Long-run competitive equilibrium and number of firms | M4 |
| C35 | Monopoly vs. perfect competition: price, quantity, profit, CS, DWL | M4, M5 |
| C36 | Cournot duopoly: reaction functions and equilibrium | M4 |
| C37 | Bertrand duopoly and the market-structure comparison | M4 |
| C38 | Two-player payoff tables: best response, dominant strategy, Nash equilibrium | M4 |
| C39 | CS, PS and DWL from linear demand and supply | M4 |
| C40 | Per-unit tax (and tariff): tax wedge, incidence, revenue, DWL | M4 |
| C41 | Price floor / minimum wage | M4 |
| C42 | Beauty contest (two-thirds of the average) | M4 |
| C43 | Market share and the Herfindahl-Hirschman Index (HHI) | M5 |
| C44 | Switching costs: challenger's maximum price | M5 |
| C45 | Principal-agent incentive math (realtor commission) | M5 |
| C46 | Adverse selection: the unravelling offer | M5 |

Eng's expected types, mapped: elasticities = C8–C12; MR from linear demand = C13; monopoly profit-max Q and P = C15 and C35; competitive equilibrium = C6 (and C34); CS and PS = C4 and C39; DWL = C35, C39, C40; markup rule = C16 (the name "Lerner" is not used in the course; see the Not-in-course section); cost curves = C21; breakeven = C18; game theory payoffs = C38 (and C36); price discrimination = C25, C26, C29, C30; NPV = C1 (formula only, no numeric example). See "Not in course" at the end.

---

## MODULE 1 TYPES

### C1. Firm value (present discounted value of profits)

**Modules:** M1 (Firm Value), M5 (course review slide says "Firm Value: Net Present Value of Profits").
**Coverage in the course: formula only. There is no numeric exercise, no practice item and no sample-final question that computes a present value.** The course calls it "present discounted value" (PDV) in M1 and "NPV" on the M5 review slide.

**Inputs.**
- $R_t$: revenue in year $t$ (year 0 = today).
- $C_t$: cost in year $t$.
- $r$: discount rate (the lecture says "you can think of the market rate of interest for now"; choosing it is left to the finance course).

**Formula** (as I transcribed it from the slide "Goal: Maximize Long-Term Profitability" in MOD1 §2; the slide equation is an image, and the text file confirms only the words "present discounted value of future profits" and "Where does 1+r come from?"):

$$V = (R_0 - C_0) + \frac{R_1 - C_1}{1 + r} + \frac{R_2 - C_2}{(1 + r)^2} + \frac{R_3 - C_3}{(1 + r)^3} + \dots$$

**Worked example.** None with numbers exists in the materials. Qualitative cases: Ford CEO's "beat GM's market share" goal made the stock fall; Amazon, Uber and Lyft had years of losses yet were valued in the billions. Sources: M1-IP lines 136–156; `quiz/geer_items.json` id `g-m1-q01` ("Firm Value vs. Market Share"); `m5pack/Slides Module 5 In-Person Lecture (will update after class).txt` line ~270 ("Firm Value: net Present Value of Profits").

**Common traps.**
- Defining value as market share, revenue, subscribers or this quarter's profit. The course answer is the stream of profits over time.
- Treating brand or innovation as having value of their own; they matter only through profits.
- Using $(1+r)^{t}$ with $t$ off by one: year 0's profit is not discounted.

**Calculator spec.** Inputs: list of annual profits (or $R_t$ and $C_t$) for years 0…N, and $r$. Output: $V$ and each year's discounted contribution. Edge cases: $r \le -1$ invalid; $r = 0$ gives a plain sum; an infinite stream is not covered. Label it "formula only; the course gives no numeric example" so students do not expect it on the exam.

---

### C2. Marginal cost from a table; marginal benefit vs. marginal cost (marginal analysis)

**Modules:** M1 (Marginal Analysis, "Principle of Maximum Net Advantage"), reused in M3 (cost tables) and M4.

**Inputs.**
- $TC_{old}$, $TC_{new}$: total cost at the old and new quantity.
- $Q_{old}$, $Q_{new}$: the two quantities.
- $MB$: marginal benefit (for a firm, the extra revenue from one more unit).

**Formulas.**

$$MC = \frac{\Delta TC}{\Delta Q} = \frac{TC_{new} - TC_{old}}{Q_{new} - Q_{old}}$$

$$\text{Optimal scale: } MB = MC.\quad \text{If } MB > MC \text{ do more; if } MB < MC \text{ do less.}$$

If a table never shows $MB$ exactly equal to $MC$, stop at the last unit whose $MB$ is still above its $MC$ (`quiz/geer_items.json` id `g-m1-q03` explanation).

**Worked examples.**
1. **Workout sessions.** 1 session costs $26; 2 sessions cost $48. $MC_2 = 48 - 26 = \$22$. The "accountant" answer $48 \div 2 = \$24$ is wrong. Source: M1-IP lines 185–187.
2. **Barry's classes.** 3 classes cost $750; 4 cost $920. $MC_4 = 920 - 750 = \$170$. Not $920 \div 4 = \$230$. Source: `quiz/geer_items.json` id `g-m1-q02`.
3. **Leo's Tacos Truck.** (MB, MC) per truck: 1st ($900, $400), 2nd ($700, $500), 3rd ($600, $550), 4th ($400, $650). Net gains: +$500, +$200, +$50, −$250. Send **3 trucks**. Source: `quiz/geer_items.json` id `g-m1-q03`.

**Common traps.**
- Dividing total cost by quantity (that is average cost, not marginal).
- Stopping at 2 trucks because "MB − MC is shrinking". Any positive net gain is worth taking.

**Calculator spec.** Inputs: a table of (Q, TC) or (unit, MB, MC). Outputs: MC per step; the optimal number of units (last unit with MB ≥ MC). Edge: the first unit's MC is $TC(1) - TC(0)$ where $TC(0) = FC$.

---

### C3. Quantity demanded from a willingness-to-pay (WTP) schedule

**Modules:** M1 (Law of Demand, Diminishing Marginal Utility), M2 (survey demand), M3 (marginal WTP, see C28).

**Inputs.** A list of WTP values (many buyers with one unit each, or one buyer's marginal WTP for each successive unit); a price $P$.

**Formula.**

$$Q_D(P) = \#\{\text{buyers (or units) with } WTP \ge P\}$$

**Worked example.** The Perez-Nunez family's WTP for a pizza slice: Ricardo $12, Alma $9, Nicolas $6, Lucas $3, Marina $0. At price $12 → 1 slice; $9 → 2; $6 → 3; $3 → 4; $0 → 5. Source: `m1text/async__Consumer Surplus.txt` (and `m1text/async__The Law of Demand.txt`).

**Common traps.**
- A buyer whose WTP equals the price still buys (with zero surplus).
- The staircase orders people by WTP; it does not say the price "goes down over time".

**Calculator spec.** Input: WTP list and a price (or a list of prices). Output: $Q_D$ at each price (step demand). Edge: price above the maximum WTP gives 0.

---

### C4. Consumer surplus (discrete and triangle)

**Modules:** M1 (Consumer Surplus), M3 (flat fee / two-part tariff use the CS triangle), M4 (CS in regulation).

**Inputs.** Discrete: each buyer's $WTP_i$ and the price $P$. Triangle (linear demand): $Q$ = quantity sold at the price, $P_{choke}$ = price at which demand is zero (price intercept of inverse demand), $P$ = price paid.

**Formulas.**

$$CS = \sum_{\text{buyers who buy}} (WTP_i - P) \qquad CS = \frac{1}{2} \times Q \times (P_{choke} - P) \qquad \text{Revenue} = P \times Q$$

**Worked examples.**
1. **Pizza at $3.** Ricardo 12 − 3 = 9, Alma 9 − 3 = 6, Nicolas 6 − 3 = 3, Lucas 3 − 3 = 0; Marina does not buy. $CS = 9 + 6 + 3 = \$18$. Revenue $= 3 \times 4 = \$12$. Source: `m1text/async__Consumer Surplus.txt`.
2. **Dodgers tickets.** WTP: Ana $80, Ben $65, Chloe $50, Dev $35; price $50. Ana, Ben and Chloe buy. $CS = 30 + 15 + 0 = \$45$. Revenue $= 50 \times 3 = \$150$. The wrong answer $30 subtracts $15 for Dev, who does not buy. Source: `quiz/geer_items.json` id `g-m1-q04`.
3. **Triangle.** Inverse demand $P = 20 - Q$, price $10$: $Q = 10$, $CS = \frac{1}{2} \times 10 \times (20 - 10) = \$50$. Source: TA-W5 (MODn: M3 §9, practice item t36 in ITEMS).

**Common traps.**
- Subtracting the price from the WTP of people who do not buy.
- Using the whole choke price as the height instead of $P_{choke} - P$.
- Forgetting the $\frac{1}{2}$. Confusing revenue (rectangle) with surplus (triangle).

**Calculator spec.** Two modes. Mode A: WTP list + price → CS, revenue, number of buyers. Mode B: (choke price, quantity at price, price) or (inverse demand intercept and slope, price) → CS. Edge: price above the choke price gives 0; discrete mode ignores buyers with WTP < P.

---

### C5. Linear demand and supply: regular ⇄ inverse form, and shifts

**Modules:** M1 (Mathematical representation of demand and supply), M2 (needed before elasticity and MR).

**Inputs.** Intercept and slope of a line in one form.

**Formulas.**

$$\text{Regular: } Q = b + aP \qquad \text{Inverse demand: } P = \alpha - \beta Q_D \qquad \text{Inverse supply: } P = \gamma + \delta Q_S$$

Switching a demand line: $Q = A - BP \iff P = \frac{A}{B} - \frac{1}{B}Q$.
A shift "by $x$ units at every price" adds $x$ to the intercept of the regular (quantity-form) line.

**Worked examples.**
1. $P = 400 - 0.25Q$ flips to $Q = 1600 - 4P$. Source: `m2pack/Calculus Refresher and Point Elasticity.txt` (also `m2pack/Calculating Marginal Revenue.txt`).
2. TA office-hour curves: $P = 5 - 0.005Q_D$ and $P = 1 + 0.005Q_S$. Flipped, demand is $Q = 1000 - 200P$ (my arithmetic). Source for the curves: `m1text/ta__TA_Fall26_Week1_annotated.txt`.
3. "Demand rises by 100 at every price": $Q_D = 300 - 10P$ becomes $Q_D = 400 - 10P$. Source: TA-W1.

**Common traps.**
- Adding the shift to the price intercept instead of the quantity intercept.
- Setting a price expression equal to a quantity expression (mixed forms).
- Forgetting to flip before computing elasticity.

**Calculator spec.** Input: form (regular or inverse), intercept, slope. Output: the other form, plus the choke price and the quantity at $P = 0$. Edge: zero slope (horizontal or vertical line) has no inverse.

---

### C6. Competitive equilibrium (linear demand and supply), shifts and fixed supply

**Modules:** M1 (Equilibrium and Comparative Statics), M4 (Perfect Competition equilibrium, taxes).

**Inputs.** Demand and supply in the same form: either $Q_D = a_d - b_dP$ and $Q_S = a_s + b_sP$, or $P = \alpha - \beta Q$ and $P = \gamma + \delta Q$.

**Formulas.**

$$Q_D = Q_S \Rightarrow P^*, \quad Q^* = Q_D(P^*) = Q_S(P^*)$$

Inverse forms: $\alpha - \beta Q^* = \gamma + \delta Q^*$, so

$$Q^* = \frac{\alpha - \gamma}{\beta + \delta}, \qquad P^* = \alpha - \beta Q^*.$$

Fixed (vertical) supply $Q_S = \bar{Q}$: $Q^* = \bar{Q}$, and $P^*$ comes from demand.

**Worked examples.**
1. **Haircuts, US.** $Q_D = 300 - 10P$, $Q_S = -300 + 20P$. $300 - 10P = -300 + 20P \Rightarrow 600 = 30P \Rightarrow P = 20$; $Q = 300 - 10(20) = 100$. Source: TA-W1.
2. **Haircuts, France.** Same demand, $Q_S = -33.33 + 6.67P$: $333.33 = 16.67P$, $P = 20$, $Q = 100$. Source: TA-W1.
3. **Demand rises by 100 at every price (US).** $400 - 10P = -300 + 20P \Rightarrow P = 23.33$, $Q \approx 166.7$. France: $400 - 10P = -33.33 + 6.67P \Rightarrow P = 26$, $Q = 140$. Source: TA-W1 (ITEMS t5 and t6).
4. **TA office-hour curves.** $5 - 0.005Q = 1 + 0.005Q \Rightarrow Q = 400$, $P = 3$ (my arithmetic from the slide's two curves). Source: `m1text/ta__TA_Fall26_Week1_annotated.txt`.
5. **Fixed supply.** Exactly 10,000 limited-edition sneakers exist; demand shifts right. Price rises, quantity stays 10,000. Source: `quiz/geer_items.json` id `g-m1-q07`.

**Common traps.**
- Solving for $P$ and stopping. Report $P$ and $Q$.
- Assuming a 100-unit demand shift raises quantity by 100. Price rises, so quantity moves along supply (166.7, not 200).
- Reusing the US result for France (same demand, different supply).
- After a demand shift, supply does not shift; the market moves along it.

**Calculator spec.** Inputs: demand line and supply line (in either form), optional demand or supply intercept shift. Outputs: $P^*$, $Q^*$, before and after. Edge: parallel lines (no equilibrium); negative $Q^*$ or $P^*$ (no trade); vertical supply.

---

### C7. Comparative statics (direction of change in P and Q)

**Modules:** M1 (Equilibrium and Comparative Statics, Factors Affecting Demand).
**Qualitative only; no arithmetic.**

**Inputs.** Which curve(s) shift and in which direction; whether the event is a change in demand (income, substitute or complement price, tastes, expectations, number of buyers) or in supply (input costs, technology, weather, number of sellers). A change in the good's own price is a movement along the curve (a change in quantity demanded).

**Rules.**

| Shift | $P^*$ | $Q^*$ |
|---|---|---|
| Demand right | up | up |
| Demand left | down | down |
| Supply right | down | up |
| Supply left | up | down |
| Both right | ? | up |
| Both left | ? | down |
| Demand right, supply left | up | ? |
| Demand left, supply right | down | ? |

(The last four rows follow from combining the single-shift rows; the TA's rule is that with both shifting you know exactly one of the two directions.)

**Worked examples.**
1. Both demand and supply of live-event tickets shift left (pandemic): $Q$ falls, $P$ is ambiguous. Correct answer: "Not enough information". Source: SFS Q2.
2. Which event raises the demand for tea: a rise in the price of coffee (substitute). Source: SFS Q9.
3. Which event raises both $P$ and $Q$ of $x$: a fall in the price of complement $y$. Source: SFS Q16.

**Common traps.** Calling "cheaper tea" an increase in demand (it is more quantity demanded). Shifting supply after a demand shock. Treating input cost or harvest shocks as demand events. Claiming a price direction when both curves shift and no sizes are given.

**Calculator spec.** Inputs: shift of D (left/right/none), shift of S (left/right/none). Outputs: direction of $P$ and $Q$, or "ambiguous". Edge: both shift in the same direction as the sum rule above; cross-price and income sign rules map an event to a demand shift.

---
## MODULE 2 TYPES

### C8. Own-price elasticity from two data points (base-point and arc)

**Modules:** M2 (Elasticities; TA Week 2 "Method 1").

**Inputs.**
- $(P_0, Q_0)$: initial price and quantity. $(P_1, Q_1)$: new price and quantity.
- Method choice: base-point (first point is the base) or arc (midpoint).

**Formulas.**

$$E_{\text{base}} = \frac{\%\Delta Q}{\%\Delta P} = \frac{\dfrac{Q_1 - Q_0}{Q_0}}{\dfrac{P_1 - P_0}{P_0}}$$

$$E_{\text{arc}} = \frac{\dfrac{Q_1 - Q_0}{(Q_1 + Q_0)/2}}{\dfrac{P_1 - P_0}{(P_1 + P_0)/2}}$$

Classification: elastic $E < -1$ (i.e. $|E| > 1$); unit elastic $E = -1$; inelastic $-1 < E < 0$.
Reading it: a 1% price rise is associated with a $|E|$% fall in quantity.
Both methods are acceptable for grading; "they will tell you which is preferred, or the answer choices will be close enough that either works" (TA-W2). The TA's preference is base-point.

**Worked examples.**
1. **Red Hot Cigars.** 1,000 units at $10; 950 units at $11. $\%\Delta Q = \frac{950 - 1000}{1000} = -5\%$; $\%\Delta P = \frac{11 - 10}{10} = +10\%$; $E = \frac{-5}{10} = -0.5$, inelastic. Revenue rises from $10 \times 1000 = \$10{,}000$ to $11 \times 950 = \$10{,}450$ (my arithmetic). Source: SL-W2 (slide "Practice problem", Red Hot Cigars; lines ~300–330).
2. **Coffee shop.** $(P, Q) = (45, 1200)$ and $(30, 1800)$. Base-point: $E = \frac{600/1200}{-15/45} = \frac{0.5}{-1/3} = -1.5$. Arc: $E = \frac{600/1500}{-15/37.5} = \frac{0.4}{-0.4} = -1.0$. Source: TA-W2 lines ~184–218 (also TA-W3 line 231). The TA used base-point, and says both are fine.
3. **Rivian R3 (async lecture).** Price +11% leads to units sold −40%: $E = \frac{-40}{11} = -3.636$ (very elastic). Source: `m2pack/Elasticities.txt` lines 93–95.
4. **Real estimates.** Ford Escort $E = -6.1$ (a 1% price rise cuts quantity demanded by 6.1%); Lexus and BMW around −3. Source: `m2pack/Examples of Elasticities.txt`.

**Common traps.**
- Reporting a positive elasticity (it should be negative by the Law of Demand).
- Base-point and arc can put a borderline case on opposite sides of −1 (coffee shop: −1.5 vs. −1.0). Use the method the question asks for.
- Using the wrong base: the base-point formula divides by the **initial** values $Q_0$ and $P_0$.
- Mixing up elastic/inelastic with "steep/flat".

**Calculator spec.** Inputs: $P_0, Q_0, P_1, Q_1$; method (base or arc). Outputs: $\%\Delta P$, $\%\Delta Q$, $E$, label (elastic/unit/inelastic). Edge: $P_0 = 0$ or $Q_0 = 0$ (base undefined); $P_1 = P_0$ (division by zero); a positive result should trigger a warning.

---

### C9. Own-price point elasticity from a demand function; elasticity along a linear demand curve

**Modules:** M2 (Calculus Refresher and Point Elasticity; TA Week 2 "Method 2").

**Inputs.** The demand function $Q(P)$ (or inverse demand to flip first) and a price $P$.

**Formulas.**

$$E = \frac{dQ}{dP} \times \frac{P}{Q}$$

For $Q = A - BP$: $\displaystyle E = -B \times \frac{P}{Q}$ with $Q = A - BP$ evaluated at the given $P$.

Four steps (TA-W2): (1) get $Q = \dots$ (flip the inverse demand); (2) take $\frac{dQ}{dP}$, the coefficient on $P$; (3) find $Q$ at the given $P$; (4) plug in.

Along a straight line the slope is constant but $\frac{P}{Q}$ changes: elastic above the midpoint, unit elastic at the midpoint, inelastic below it. For $Q = A - BP$ the midpoint is at $P = \frac{A}{2B}$, $Q = \frac{A}{2}$ (my algebra).

Constant-elasticity demand $Q = A \cdot P^{\varepsilon}$ has $E = \varepsilon$ at every point.

**Worked examples.**
1. **Slides: $P = 400 - 0.25Q$ at $P = 200$.** Flip: $Q = 1600 - 4P$. $\frac{dQ}{dP} = -4$. $Q(200) = 800$. $E = -4 \times \frac{200}{800} = -1$. Source: `m2pack/Calculus Refresher and Point Elasticity.txt`.
2. **Boeing.** Demand $Q = 250 - P$ with $P$ in $ millions. At $P = 140$: $Q = 110$. $E = -1 \times \frac{140}{110} = -\frac{14}{11} \approx -1.27$ (elastic). Source: TA-W2 (PS1 Q2 part B, lines ~223–265) and SL-W3 (slide: "Sanity check with PS1 Q2: P = 140, ED = −14/11").
3. **TA line $Q = 10 - 4P$.** $P = 2, Q = 2$: $E = -4 \times \frac{2}{2} = -4$. $P = 1.25, Q = 5$: $E = -4 \times \frac{1.25}{5} = -1$ (midpoint). $P = 0.5, Q = 8$: $E = -4 \times \frac{0.5}{8} = -0.25$. Source: TA-W2 (section "Elasticity varies along a linear demand curve"; `ta_slides/w2.txt`).
4. **Gin after plugging in $P_{tonic} = 2$, $Y = 0.5$:** $Q = 2176.55 - 56.6P$. At $P = 20$: $Q = 1044.55$. $E = -56.6 \times \frac{20}{1044.55} = -1.084$. Source: SL-W4 lines ~136–151.
5. **Constant elasticity.** $Q = \frac{10}{P} = 10P^{-1}$ has $E = -1$ everywhere. Source: TA-W2 / SL-W2 (ITEMS t16).

**Common traps.**
- Using the slope of the **inverse** demand (e.g. −0.25 instead of −4). The TA's warning: flip first.
- Reporting the slope as the elasticity.
- Inverting the ratio (−0.79 instead of −1.27 for Boeing): it is $\frac{P}{Q}$, not $\frac{Q}{P}$.
- Forgetting to compute $Q$ at the given price before dividing.
- Assuming a straight line has one elasticity.
- For multi-variable demand, hold the other variables at their given values before differentiating.

**Calculator spec.** Inputs: demand as $Q = A - BP$ (or inverse $P = \alpha - \beta Q$, auto-flipped) and a price $P$. Outputs: $Q(P)$, $E$, label, and the unit-elastic price $\frac{A}{2B}$. Edge: $Q = 0$ at the choke price (E undefined/−∞); $P$ above the choke price gives negative $Q$ (flag it); also offer a constant-elasticity mode $Q = AP^{\varepsilon}$.

---

### C10. Income elasticity of demand

**Modules:** M2 (Elasticities).

**Inputs.** Percent change in quantity demanded and percent change in consumer income (or the regression coefficient on income).

**Formula.**

$$E_I = \frac{\%\Delta Q}{\%\Delta \text{Income}}$$

$E_I > 0$ normal good; $E_I > 1$ luxury good (a normal good whose demand rises more than proportionally); $E_I < 0$ inferior good.

**Worked examples.**
1. **Maruchan ramen.** A 5% rise in average income cuts quantity demanded by 2%: $E_I = \frac{-2\%}{5\%} = -0.4$ (inferior good). Source: SFS Q14 (answer b).
2. **Rivian R3.** Income +10% raises demand +20%: $E_I = \frac{20}{10} = 2$ (luxury good). Source: `m2pack/Elasticities.txt` lines 47–50, 79–82.

**Common traps.** Dropping the sign (the answer options include 0.4, −0.4, 2.5, −2.5, so the inverse and the sign both matter). Dividing income change by quantity change (2.5 instead of 0.4). Calling a negative value "bad" (inferior is not a value judgment).

**Calculator spec.** Inputs: $\%\Delta Q$ and $\%\Delta$ income. Outputs: $E_I$ and label (inferior / normal / luxury). Edge: income change of 0. For regression output the same ratio is coefficient × (income ÷ Q) at a point; the course only labels the sign.

---

### C11. Cross-price elasticity of demand

**Modules:** M2 (Elasticities; TA Week 2 carrots example).

**Inputs.** Percent change in the quantity of my good and percent change in the price of the other good (or the demand function's coefficient on the other price, plus the other price and $Q$).

**Formula.**

$$E_{\text{cross}} = \frac{\%\Delta Q_{\text{mine}}}{\%\Delta P_{\text{other}}} = \frac{\partial Q}{\partial P_{\text{other}}} \times \frac{P_{\text{other}}}{Q}$$

$E_{\text{cross}} > 0$: substitutes. $E_{\text{cross}} < 0$: complements.

**Worked examples.**
1. **Cereal.** Cross-price elasticity of Frosted Flakes with respect to the price of Corn Flakes is 0.15: if the price of Corn Flakes rises 10%, quantity of Frosted Flakes rises 1.5% (substitutes). Source: `m2pack/Examples of Elasticities.txt`.
2. **Organic carrots.** $Q_o = 75 - 5P_o + P_c + 2I$. With $P_o = 10$, $I = 10$: if $P_c$ rises from 5 to 10, $Q_o$ goes from 50 to 55. At the start, $E_{\text{cross}} = 1 \times \frac{5}{50} = +0.1$, substitutes. Source: SL-W2 (slide "Demand for organic carrots", lines ~120–150). The 50 → 55 check is my arithmetic from the demand equation.
3. **Gin and tonic (regression).** $Q_{gin} = 2202 - 56.6P_{gin} - 23.3P_{tonic} + 42.3Y$; the negative tonic coefficient means tonic is a complement of gin. Source: SL-W4 lines ~99–113.

**Common traps.** A change in a **different** good's price shifts demand (it is not a change in quantity demanded). Positive means substitutes, negative means complements; do not reverse. Hold other variables at their given values.

**Calculator spec.** Inputs: $\%\Delta Q$, $\%\Delta P_{other}$ (or a linear demand with the cross coefficient, the other price and $Q$). Outputs: value and label (substitutes/complements). Edge: zero change in the other price.

---

### C12. Predicting quantity and revenue changes from elasticity

**Modules:** M1 (revenue when the price changes), M2 (elasticity and total revenue).

**Inputs.** $E$ (or two points), a percent price change, the starting $P$ and $Q$.

**Formulas.**

$$\%\Delta Q = E \times \%\Delta P \qquad TR = P \times Q \qquad \%\Delta TR \approx \%\Delta P + \%\Delta Q$$

| Demand | Price up | Price down |
|---|---|---|
| Elastic ($E < -1$) | TR falls | TR rises |
| Unit elastic ($E = -1$) | TR unchanged | TR unchanged |
| Inelastic ($-1 < E < 0$) | TR rises | TR falls |

**Worked examples.**
1. **Coffee shop.** $E = -1.5$ and a 10% price rise: $\%\Delta Q = -1.5 \times 10\% = -15\%$; with $\%\Delta TR \approx +10 - 15 = -5\%$ (my arithmetic), revenue falls (TA: elastic, so raising price lowers revenue). With the arc elasticity ($-1.0$) the prediction is a 10% decrease and revenue is roughly a wash ($1.1 \times 0.9 = 0.99$). Source: TA-W2 lines ~184–248 and TA-W3 line 231–248.
2. **TA table.** Start $P = \$10$, $Q = 100$, $TR = 1000$; price +10% to $11$. $E = -0.5$: $Q = 95$, $TR = 1045$. $E = -1$: $Q = 90$, $TR = 990$. $E = -2$: $Q = 80$, $TR = 880$ (my arithmetic from the slide's rule). Source: SL-W3.
3. **Red Hot Cigars.** See C8 example 1: $E = -0.5$, revenue $10{,}000 \to 10{,}450$. Source: SL-W2.
4. **Game studio (no elasticity needed).** $2 × 9,000 = $18,000$; $3 × 5,000 = $15,000$; change $= -\$3{,}000$. Source: `quiz/geer_items.json` id `g-m1-q08`.

**Common traps.** "Raise the price → more revenue" is not always true. Direction mix-up: **elastic: raise price, TR falls; inelastic: raise price, TR rises.** Dividing instead of multiplying when predicting $\%\Delta Q$. Using $E$ of the wrong sign.

**Calculator spec.** Inputs: $E$ (or the two points), $\%\Delta P$ (or new $P$), starting $P$, $Q$. Outputs: $\%\Delta Q$, new $Q$, old and new $TR$, direction of $TR$. Edge: large price changes make the linear approximation poor; note that the exact new $Q$ from a full demand curve should be used when one is given.

---

### C13. Marginal revenue from linear demand (three-step method)

**Modules:** M2 (Calculating Marginal Revenue), M4 (price taker: $MR = P$; searcher: $MR = a - 2bQ$).

**Inputs.** Linear demand (in either form), a quantity $Q$.

**Formulas.** Step 1: write inverse demand $P = \alpha - \beta Q$. Step 2: $TR = P \times Q = \alpha Q - \beta Q^2$. Step 3: differentiate.

$$MR = \frac{dTR}{dQ} = \alpha - 2\beta Q$$

Same intercept, **twice** the slope. Derivative rules used: $\frac{d}{dQ}(bQ) = b$, $\frac{d}{dQ}(cQ^2) = 2cQ$. Price taker: $MR = P$ (flat demand).
Table method (check): $MR_n \approx TR(n) - TR(n-1)$.

**Worked examples.**
1. **Slides, $Q = 1600 - 4P$.** $P = 400 - 0.25Q$; $TR = 400Q - 0.25Q^2$; $MR = 400 - 0.5Q$. At $Q = 9$: $MR = 400 - 4.5 = \$395.50$; the table method gives $\$395.75$, a 25-cent difference. Source: `m2pack/Calculating Marginal Revenue.txt` lines ~31, 87, 99.
2. **Electricity.** $P = 50 - 0.5Q$ (cents). At $P = 30$, $Q = 40$. $MR = 50 - Q = 10$ cents. Source: SL-W3 (slide line ~171, "MR(Q = 40) = 10 cents").
3. **Boeing.** $Q = 250 - P$ ($P$ in $ millions): $P = 250 - Q$, $MR = 250 - 2Q$; at $Q = 110$, $MR = 250 - 220 = \$30$ million. Source: SL-W3 / TA-W3.
4. **Sprinkles cupcakes (regression).** $Q = 9099.533 - 1022.37P$ gives $P = 8.9004304 - 0.00097812Q$ and $MR = 8.9004304 - 0.00195624Q$. Source: SFS Q22.

**Common traps.** Skipping step 1 and differentiating the demand function. Halving the slope instead of doubling it. Reporting the price as MR. The derivative of $cQ^2$ is $2cQ$, not $cQ$. Mixing units (cents vs. dollars).

**Calculator spec.** Inputs: linear demand (either form), optional $Q$ or $P$. Outputs: inverse demand, $TR(Q)$, $MR(Q)$ as an equation, $MR$ at the chosen point, and the quantity where $MR = 0$ ($Q = \frac{\alpha}{2\beta}$ in the inverse form). Edge: $MR < 0$ beyond the midpoint; price taker mode returns $MR = P$.

---

### C14. Marginal revenue ⇄ price and elasticity

**Modules:** M2 (Marginal Revenue and Price; Marginal Revenue and Demand Elasticity).

**Inputs.** Price $P$ and own-price elasticity $E$ (use $|E|$), or $P$ and $MR$.

**Formulas.**

$$MR = P\left(1 - \frac{1}{|E|}\right) \qquad\qquad E = -\frac{P}{P - MR}$$

The second form is "use 2" on the TA Week 3 slide ($E_D = -P/(P - MR)$).

**Worked examples.**
1. **Universal Studios.** $P = \$150$, $E = -5$: $MR = 150\left(1 - \frac15\right) = 150 \times 0.8 = \$120$. Source: `quiz/geer_items.json` id `g-m2-q03`.
2. **Boeing, elasticity back from MR.** $P = 140$, $MR = 30$: $E = -\frac{140}{140 - 30} = -\frac{14}{11}$, the same as the direct calculation in C9. Source: SL-W3 lines ~125–131.
3. **Gin check.** At $P = 20$: $MR = 20\left(1 - \frac{1}{1.084}\right) \approx \$1.55$, the same as the three-step method ($38.455 - 36.910 = \$1.55$). Source: SL-W4 lines ~135–155. The TA notes to keep 3–4 decimals of $E$ when it is close to −1.
4. **Why MR < P.** Cutting the price from $80 to $60 to go from 1 to 2 units: $MR = 60 - 20 = \$40 < \$80$. Source: `m2pack/Marginal Revenue and Price.txt`.

**Common traps.** Forgetting the absolute value in $P(1 - \frac{1}{|E|})$ (the TA's flagged slip). Reporting $P/|E|$ ($30 for Universal) or adding instead of subtracting ($180). Setting $MR = P$ for a firm with downward-sloping demand. Calculus route and elasticity route can differ by rounding; both get full credit.

**Calculator spec.** Inputs: ($P$, $E$) or ($P$, $MR$). Outputs: $MR$ or $E$. Edge: $|E| < 1$ gives $MR < 0$; $|E| = 1$ gives $MR = 0$; $|E| = \infty$ gives $MR = P$ (price taker); $MR = P$ makes $E$ undefined.

---

### C15. Profit-maximizing quantity and price (price searcher / monopoly)

**Modules:** M2 (Profit Maximization), M4 (Monopoly), M5 (TA monopoly practice).

**Inputs.** Either $TR(Q)$ and $TC(Q)$ as functions, or linear inverse demand $P = a - bQ$ plus marginal cost (constant or linear).

**Formulas.**

$$MR = MC \Rightarrow Q^*, \qquad P^* = P(Q^*) \text{ read off demand (not off MC)}, \qquad \text{Profit} = (P^* - ATC) \times Q^*$$

Linear demand, constant $MC$ (my algebra from $a - 2bQ = MC$; matches the Airbus/Boeing numbers below):

$$Q_M = \frac{a - MC}{2b}, \qquad P_M = \frac{a + MC}{2}$$

Not at the optimum if $MR > MC$ (raise quantity by cutting price) or $MR < MC$ (cut quantity by raising price). The optimum lies in the elastic region ($|E| > 1$) because $MR \ge 0$ is needed with $MC \ge 0$ (SFS Q24).

**Worked examples.**
1. **AI startup (SFS Q15).** $TR = 50Q - 0.5Q^2$, $TC = 100 + 2Q^2$. $MR = 50 - Q$, $MC = 4Q$. $50 - Q = 4Q \Rightarrow Q = 10$. Source: SFS Q15 (answer b).
2. **Airbus and Boeing as a single firm.** $P = 100 - Q$, $MC = 10$: $MR = 100 - 2Q = 10 \Rightarrow Q = 45$, $P = 55$. Profit $= (55 - 10) \times 45 = 2025$ (my arithmetic; no fixed cost). The lecture states only the answer ($P = 55$, $Q = 45$; "you can do the math as homework"), so the $MR = MC$ steps are mine. Source: `m4pack/txt/Bertrand Competition.txt` lines 53–56; the demand and cost ($P = 100 - Q$, $MC = 10$) are set up in `m4pack/txt/Cournot Competition.txt` lines ~68–72.
3. **TA practice, $P = 100 - Q$, $MC = ATC = 20$.** Monopoly: $100 - 2Q = 20 \Rightarrow Q = 40$, $P = 100 - 40 = 60$ (off demand), profit $= (60 - 20) \times 40 = 1600$. Source: SL-W8 lines ~85–93 and TA-W8.
4. **Gin from revenue max to profit max.** Inverse demand $P = 38.455 - \frac{Q}{56.6}$, $MC = 5$: $38.455 - \frac{Q}{28.3} = 5 \Rightarrow Q = 946.78$, $P = \$21.73$. Source: SL-W4 lines ~166–175.
5. **Should Sprinkles change its price? (SFS Q22).** $P = 6$, $MC = 2$. $Q = 9099.533 - 1022.37(6) = 2965.313$. $MR = 8.9004304 - 0.00195624(2965.313) = 3.0995665 > MC = 2$, so increase quantity by lowering the price (answer b). Source: SFS Q22.

**Common traps.**
- Reading the price off the MC curve. Use $MR = MC$ for $Q$, then go **up to demand** for $P$.
- Setting $P = MC$ (that is the price taker rule, SFS Q24 option c) or $MR = AC$.
- Doubling the slope wrongly, or using the demand slope in $MR$.
- Operating in the inelastic region ($MR < 0$) is never optimal.

**Calculator spec.** Mode A: $TR$ and $TC$ polynomials (up to quadratic) → derivatives, $Q^*$, $P^*$, profit. Mode B: linear inverse demand + $MC$ (constant, or linear) → $Q^*$, $P^*$, profit given $FC$ (optional), plus the competitive benchmark ($P = MC$). Mode C: given current $P$ → compare $MR$ vs. $MC$ and say raise/lower/keep. Edge: $Q^* < 0$ (corner: do not produce); second-order condition ($MR$ slope below $MC$ slope).

---

### C16. Markup rule (optimal price from marginal cost and elasticity)

**Modules:** M2 (Marginal Revenue and Demand Elasticity), M3 (segment pricing, iPhone), M2 TA Weeks 3–4.
**Terminology.** The slides call this "Ramsey pricing" and the TA calls it "the markup rule". "Lerner" appears nowhere in the course materials; $\frac{P - MC}{P} = \frac{1}{|E|}$ is the same relation (see Not-in-course section).

**Inputs.** $MC$, $|E|$ (own-price elasticity at the optimum, with $|E| > 1$), or $P$ and $MC$ to back out $E$.

**Formulas.** From $MR = P\left(1 - \frac{1}{|E|}\right) = MC$:

$$P^* = \frac{MC}{1 - \dfrac{1}{|E|}} \qquad\qquad \frac{P - MC}{P} = \frac{1}{|E|}$$

Lecture-note version with signed $E_D$: $P = \frac{MC}{1 + \frac{1}{E_D}}$. Reverse: $|E| = \frac{P}{P - MC}$.

**Worked examples.**
1. **Slides.** $MC = \$10$, $E = -2$: $P = \frac{10}{1 - \frac12} = \frac{10}{0.5} = \$20$. Source: `m2pack/Marginal Revenue and Demand Elasticity.txt`.
2. **BMW.** Price $36,000, $MC = \$20{,}000$. US $E = -2$: $MR = 36{,}000 \times \frac12 = \$18{,}000 < MC$, so raise the price. Germany $E = -3$: $MR = 36{,}000 \times \frac23 = \$24{,}000 > MC$, so lower the price. With constant elasticity, optimal prices: US $\frac{20{,}000}{0.5} = \$40{,}000$; Germany $\frac{20{,}000}{2/3} = \$30{,}000$. Source: `m2_inperson.txt` lines 92–102 (BMW slides) and TA-W3.
3. **iPhone.** $P = \$1100$, $MC = \$500$: $1100\left(1 - \frac{1}{E_d}\right) = 500 \Rightarrow E_d = \frac{1100}{600} \approx 1.83$. Source: M3-IP.
4. **Gin check.** At the profit-max point $E \approx -1.30$ and $\frac{5}{1 - 1/1.299} = \$21.73$, matching $MR = MC$. Source: SL-W4 line ~174.

**Common traps.** Using $E$ with its minus sign inside the formula (use $|E|$). Applying the rule when $|E| \le 1$ (no solution, since $MR \le 0$). Forgetting that lower $|E|$ (less price-sensitive buyers) means a higher price. Using the constant-elasticity price as the exact optimum when demand is linear (elasticity changes along the curve, so check $E$ at the new point; the gin check does this).

**Calculator spec.** Inputs: $MC$ and $|E|$ (or $P$ and $MC$ to back out $|E|$; or $P$, $E$ to get the implied $MR$ and compare with $MC$: raise price if $MR < MC$, lower if $MR > MC$). Outputs: $P^*$, markup share $\frac{P - MC}{P}$, markup ratio. Edge: $|E| \le 1$ → error "no finite optimum"; $|E| \to \infty$ → $P = MC$.

---

### C17. Estimating demand by regression, and elasticity from the estimate

**Modules:** M2 (Linear Regression: The Basics, in MS Excel, Interpreting Regression Output; TA Week 4).

**Inputs.** Estimated equation $Q = a + bP$ (or multivariate $Q = a + b_1P + b_2P_{comp} + b_3\,\text{Income} + \dots$); a price $P$; (for multivariate) values of the other variables; regression statistics ($t$, $R^2$).

**Formulas.**

$$Q = a + bP, \qquad E = b \times \frac{P}{Q} \quad \text{with } Q = a + bP \text{ at the chosen } P$$

Reading output: each coefficient $b_i$ is the change in $Q$ from a one-unit rise in that variable, **holding the others fixed**. Rule of thumb: $|t| > 2$ means significant. $R^2$ = fraction of the variation in $Q$ explained by the whole model. To get MR or the optimal price, flip the estimated line (C5) and use C13/C15.

**Worked examples.**
1. **Airline route.** $Q = 478.55 - 1.63P$. At $P = \$230$: $Q = 478.55 - 374.9 = 103.65$ seats. $E = -1.63 \times \frac{230}{103.65} = -3.617$. Source: `m2pack/Linear Regression Interpreting Regression Output.txt` lines 24–81 (the same example is also in `m2pack/live_10_17.txt` line ~208).
2. **Multivariate airline demand.** Own price −2.124 seats per $1; competitor price +1.035 seats per $1; income +3.089 seats per $1,000. $t$ on price $= 4.45$ (> 2, significant); $R^2 = 0.58$. Source: `m2pack/Linear Regression Interpreting Regression Output.txt`.
3. **Gin and tonic.** $Q_{gin} = 2202 - 56.6P_{gin} - 23.3P_{tonic} + 42.3Y$, $R^2 = 0.8542$. At $P_{tonic} = 2$, $Y = 0.5$, $P_{gin} = 20$: $Q = 2202 - 1132 - 46.6 + 21.15 = 1044.55$; $E = -56.6 \times \frac{20}{1044.55} = -1.084$. Source: SL-W4 lines ~99–155.
4. **Sprinkles (SFS Q22).** Price coefficient −1022.37 with $t = -15.78$ (very significant); see C15 example 5 for the decision. Source: SFS Q22.

**Common traps.** Treating the slope as an elasticity (it is in units of $Q$ per dollar; multiply by $\frac{P}{Q}$). Plugging the wrong price into $\frac{P}{Q}$ (use the $Q$ predicted at that same price). Reading a coefficient without "holding other variables constant". Reading the intercept as meaningful. Attaching $R^2$ to one variable. Units of the income coefficient (per $1,000). Regression of $Q$ on $P$ recovers demand only if demand was the curve that stayed put (`quiz/geer_items.json` id `g-m2-q09`, gasoline example).

**Calculator spec.** Inputs: intercept, price coefficient, optional other coefficients with their given values, and $P$. Outputs: predicted $Q$, $E$, inverse demand, $MR$ at that $Q$, and "raise/lower/keep price" vs. a given $MC$. Edge: predicted $Q \le 0$; $E$ not defined if $Q = 0$.

---

### C18. Break-even quantity

**Modules:** M2 (TA Week 2, Problem Set 1 Q2).

**Inputs.** $FC$ fixed cost; $P$ price per unit; $AVC$ average variable cost per unit (constant).

**Formulas.** Break-even means profit $= 0$, i.e. $TC = TR$:

$$Q_{BE} = \frac{FC}{P - AVC}, \qquad \text{Profit} = (P - AVC)\,Q - FC$$

$P - AVC$ is the per-unit contribution. Then compare the break-even volume with the quantity actually demanded at that price.

**Worked example (Boeing new aircraft).** $FC = \$6$ billion, $AVC = \$100$ million per plane, $P = \$140$ million. $140Q = 6000 + 100Q \Rightarrow 40Q = 6000 \Rightarrow Q_{BE} = 150$ aircraft. Demand $Q = 250 - P$ gives $Q = 110$ at $P = 140$, below 150, so Boeing is **losing money** (TA: comparing quantities is enough). Profit $= 15.4 - 17 = -\$1.6$ billion; the TA labelled this a checked calculation, "not stated as a final number in session". Source: TA-W2 lines 223–265 (the TA made a first-pass error on the left side, corrected in session to $\$40M \times Q$).

**Common traps.** Dividing $FC$ by price (43) or by $AVC$ (60) instead of the contribution. Mixing units ($ billions vs. $ millions). Stopping at "price > variable cost": check the volume against break-even too.

**Calculator spec.** Inputs: $FC$, $P$, $AVC$, optional demand to compare the achievable $Q$. Outputs: $Q_{BE}$, contribution per unit, profit at a given $Q$, "above/below break-even". Edge: $P \le AVC$ means no break-even exists.

---

### C19. Economic profit vs. accounting profit

**Modules:** M2 (Opportunity cost).

**Inputs.** Revenue, explicit costs, opportunity cost (best alternative, e.g. forgone salary).

**Formulas.**

$$\text{Accounting profit} = \text{Revenue} - \text{explicit costs} \qquad \text{Economic profit} = \text{Revenue} - \text{costs} - \text{opportunity cost}$$

**Worked examples.**
1. **Cindy's startup.** Revenue $300,000, costs $200,000, accounting profit $100,000. She gives up a $150,000 job: economic profit $= 100{,}000 - 150{,}000 = -\$50{,}000$. Source: `m2_inperson.txt`.
2. **Priya's vintage shop.** Revenue $500,000, costs $380,000, forgone salary $90,000: accounting profit $120,000, economic profit $= 120{,}000 - 90{,}000 = \$30{,}000$. Source: `quiz/geer_items.json` id `g-m2-q05`.

**Common traps.** Reporting the accounting profit ($120,000) or the opportunity cost ($90,000) as the economic profit. **Adding** the forgone salary. Counting a cost that is the same under every option (the band fee, `quiz/geer_items.json` id `g-m2-q06`) as relevant.

**Calculator spec.** Inputs: revenue, costs, opportunity cost. Outputs: accounting profit, economic profit, sign. Edge: negative values allowed.

---

### C20. Revenue-maximizing price vs. profit-maximizing price; choke price

**Modules:** M2 (TA Weeks 2–4).

**Inputs.** Linear demand; optional $MC$.

**Formulas.**

$$\text{Max revenue: } MR = 0 \Rightarrow E = -1 \qquad \text{Max profit: } MR = MC \Rightarrow \text{higher price.}$$

Choke price: set $Q(P) = 0$ and solve for $P$ (equivalently the price intercept of the inverse demand). With other variables in the demand function, hold them at their given values first.

**Worked examples.**
1. **Electricity (cents).** $P = 50 - 0.5Q$. $MR = 50 - Q = 0 \Rightarrow Q = 50$, $P = 50 - 25 = 25$ cents; $E = -2 \times \frac{25}{50} = -1$. Source: SL-W3 (around line 171).
2. **Gin.** $MR = 0$ gives $Q = 1088.28$, $P = \$19.23$ ($E = -1$). With $MC = \$5$ the profit-max price is higher, $\$21.73$. The current $20 is neither. Source: SL-W4 lines ~156–175.
3. **Organic carrots, choke price.** $Q_o = 75 - 5P_o + P_c + 2I$ with $P_c = 5$, $I = 10$: $Q_o = 100 - 5P_o$, inverse $P_o = 20 - 0.2Q_o$. The choke price is **$20** (the 100 is the quantity at $P = 0$). Source: SL-W2 lines ~120–150.

**Common traps.** Using $MR = MC$ when no cost is given (use $MR = 0$). Giving the profit-max price when the question asks for revenue-max, or the reverse. Reading the quantity intercept as the choke price.

**Calculator spec.** Inputs: linear demand, optional $MC$. Outputs: $P^{rev}, Q^{rev}$ (and $TR$), $P^{\pi}, Q^{\pi}$ if $MC$ given, choke price, unit-elastic point. Edge: $MC \ge$ choke price (no profitable sale).

---
## MODULE 3 TYPES

### C21. Cost dictionary and cost curves (TC, FC, VC, ATC, AVC, AFC, MC; minimum ATC; economies of scale)

**Modules:** M3 (Average and Marginal Cost; TA Week 6; economies of scale), M4 (used in every price-taker problem).

**Inputs.** Either a cost table (Q, TC or Q, AFC, AVC, ATC, MC) or a cost function $TC(Q) = FC + VC(Q)$.

**Formulas.**

$$TC = FC + VC \qquad MC = \frac{\Delta TC}{\Delta Q} = \frac{dTC}{dQ}$$

$$ATC = \frac{TC}{Q} \qquad AFC = \frac{FC}{Q} \qquad AVC = \frac{VC}{Q} \qquad ATC = AFC + AVC$$

Calculus rules used: derivative of a constant is 0, of $bQ$ is $b$, of $cQ^2$ is $2cQ$. $FC$ is the constant term of $TC$; $VC$ is the rest. Shape facts: $ATC$ falls while $MC < ATC$ and rises when $MC > ATC$, so $ATC$ is lowest where $MC = ATC$ (not where $MC$ is lowest). Economies of scale: average cost $\frac{TC}{Q}$ falls as $Q$ rises.

**Worked examples.**
1. **$TC = 10 + 2Q + Q^2$.** $TC(0) = 10$, $TC(1) = 13$, $TC(2) = 18$. $MC$ from 0 to 1: $3$; from 1 to 2: $5$. Calculus: $MC = 2 + 2Q$, which is 4 at $Q = 1$. Source: `m3pack/txt/Average and Marginal Cost.txt`.
2. **TA Week 6: $TC = 10 + 5Q + 0.5Q^2$.** $FC = 10$, $VC = 5Q + 0.5Q^2$, $MC = 5 + Q$, $AVC = 5 + 0.5Q$, $ATC = \frac{10}{Q} + 5 + 0.5Q$. Source: SL-W6 and TA-W6 (ITEMS t50, t51). The minimum of $ATC$: $5 + Q = \frac{10}{Q} + 5 + 0.5Q \Rightarrow Q^2 = 20$, $Q \approx 4.47$ (my arithmetic).
3. **Lecture textbook example: $TC = 1000 + 100Q + 10Q^2$.** $MC = 100 + 20Q$, $ATC = \frac{1000}{Q} + 100 + 10Q$, $AVC = 100 + 10Q$, $AFC = \frac{1000}{Q}$. Minimum $ATC$ at $MC = ATC$: $10Q = \frac{1000}{Q} \Rightarrow Q = 10$, $ATC = MC = 300$ (my arithmetic; the slide shows the picture, not this number). Source: M3-IP lines ~582–608.
4. **Cost table (SFS Q19–21), firm X.** $Q = 5$: $AFC = 16.00$, $AVC = 15.40$, $ATC = 31.40$, $MC = 12$; $AFC \times Q = 80$ at every output, so $FC = 80$. Source: SFS Q19–21 (table on page 11).
5. **Economies of scale.** Sriracha: $\frac{30{,}000}{5{,}000} = \$6$ per bottle; $\frac{50{,}000}{10{,}000} = \$5$ per bottle. Average cost falls, so economies of scale. Source: `quiz/geer_items.json` id `g-m3-q09`.
6. **Average fixed cost.** $1,800 over 300 sandwiches is $6; over 600 sandwiches $3. Source: `quiz/geer_items.json` id `g-m3-q08`.
7. **iPhone.** $TC = FC + 500Q$ gives $MC = AVC = 500$ and $ATC = \frac{FC}{Q} + 500$. Source: M3-IP.

**Common traps.** $MC$ is the change in total cost, not $\frac{TC}{Q}$ (Barry's: $920 - 750 = 170$, not $230$). The derivative of $2Q^2$ is $4Q$, not $2Q$. $FC$ appears only in $ATC$ and $AFC$, not in $AVC$ or $MC$. Reading "min ATC" from where $MC$ bottoms out.

**Calculator spec.** Mode A: quadratic $TC = FC + bQ + cQ^2$ → all six curves as equations, values at a chosen $Q$, minimum-ATC point $Q = \sqrt{FC/c}$ (my algebra; it reproduces 4.47 and 10). Mode B: table → differences for $MC$, divisions for averages, flag the $Q$ where $MC$ crosses $ATC$. Edge: $Q = 0$ (averages undefined); constant $MC$ (linear $TC$) has no interior minimum of $ATC$.

---

### C22. Production: marginal product, diminishing returns, returns to scale

**Modules:** M3 (The Production Function, Law of Diminishing Returns, Returns to Scale).

**Inputs.** An output table $Q = F(K, L)$; for returns to scale, output before and after doubling all inputs.

**Formulas.**

$$MP_L = \frac{\Delta Q}{\Delta L} \quad (\text{capital fixed})$$

$$\text{Double all inputs: } F(2K, 2L) \;\begin{cases} = 2F & \text{constant returns} \\ > 2F & \text{increasing returns} \\ < 2F & \text{decreasing returns} \end{cases}$$

Diminishing returns: $MP_L$ is positive but falling as $L$ rises with $K$ fixed (a short-run concept). Returns to scale is a long-run concept (all inputs change).

**Worked examples.**
1. **1 machine, workers 5 to 10.** Output 263, 293, 321, 346, 368, 388. $MP_L$: $30, 28, 25, 22, 20$. Source: `m3pack/txt/Law of Diminishing Returns.txt` lines 40–56 (the text states 30, 28, then "to 25, and all the way down to 20"; the 22 is my arithmetic: $368 - 346$, from the table's output column).
2. **Returns to scale.** 1 worker + 1 machine gives 93; 2 workers + 2 machines gives 190. $2 \times 93 = 186 < 190$, so increasing returns. Source: `m3pack/txt/Returns to Scale.txt` lines 26–33.
3. **Production table.** 1 worker + 1 machine = 93; 1 worker + 2 machines = 120; 1 machine + 10 workers = 388. Source: `m3pack/txt/The Production Function.txt` lines 35–41.

**Common traps.** Mixing up diminishing returns (one input varied) with decreasing returns to scale (all inputs scaled). Calling output "falling" when only $MP_L$ is falling. Doubling the wrong input.

**Calculator spec.** Inputs: output sequence by number of workers (or a before/after pair). Outputs: $MP_L$ per step and whether it is falling; returns-to-scale label. Edge: negative $MP_L$ (output falls); equal output (constant returns). The Cobb-Douglas form is marked "not on the exam" in the lecture.

---

### C23. Cost-effectiveness (benefit per dollar)

**Modules:** M3 (Principle of Cost Effectiveness).

**Inputs.** For each option: a benefit (e.g. productivity index) and a cost (e.g. wage per hour).

**Formula.**

$$\text{Cost-effectiveness} = \frac{\text{benefit}}{\text{cost}} = \frac{\text{productivity index}}{\text{wage per hour}}$$

Choose the option with the highest ratio, not the lowest cost.

**Worked example.** Country, wage per hour, productivity index: Mexico ($2.10, 25) gives $\frac{25}{2.10} = 11.90$; Spain ($12.66, 100) gives $7.90$; U.S. ($16.98, 61) gives $3.59$; Britain ($13.74, 44) gives $3.20$. Mexico is the most cost-effective. Britain's wage ($13.74) is lower than the U.S. wage ($16.98), but the U.S. gets "a bigger bang for the buck", so going for the cheapest option would be an error ("lo barato sale caro"). Source: `m3pack/txt/Principle of Cost Effectiveness.txt` (text confirms the wages 12.66, 2.10, 13.74, 16.98, Spain = 100, Italy = 50 and the 11.9 for Mexico). The productivity values for Mexico (25), U.S. (61) and Britain (44) are from the slide table as I transcribed it in MOD3 §20 (the slide is an image); the ratios 7.90, 3.59 and 3.20 are my arithmetic from the table.

**Common traps.** Picking the lowest wage. Reading the productivity index as a count of units: it is normalized so Spain = 100 (Italy = 50 means Spanish workers produce twice as much per hour).

**Calculator spec.** Inputs: rows of (name, benefit, cost). Outputs: ratio per row, ranking, best option. Edge: cost = 0.

---

### C24. Sunk vs. avoidable costs (finish or stop)

**Modules:** M3 (Fixed Costs and Sunk Costs), M4 (short-run shutdown logic, see C33).

**Inputs.** Expected revenue; total budget to finish; amount already spent (sunk).

**Formula.**

$$\text{Remaining cost} = \text{budget} - \text{sunk}; \quad \text{finish if } \text{expected revenue} \ge \text{remaining cost}$$

Ignore sunk costs.

**Worked example (Waterworld, 1995).** Expected revenue about $150M. In December the budget is $175M with $100M sunk. Remaining (relevant) cost $= 175 - 100 = \$75$M, which is less than the $150M revenue, so finish. Finish: the project loses $25M overall ($150M revenue vs. $175M total budget). Stop: lose the $100M already spent. "Losing 100 million or losing 25 million? You want to finish." Source: `m3pack/txt/Fixed Costs and Sunk Costs.txt` lines 57–80.

**Common traps.** Including the sunk $100M in the decision (that would say stop). Comparing revenue with the total budget.

**Calculator spec.** Inputs: expected revenue, total budget, sunk amount. Outputs: remaining cost, net from finishing, net from stopping, recommendation. Edge: revenue equals remaining cost (indifferent).

---

### C25. First-degree price discrimination

**Modules:** M3 (Introduction to Complex Pricing; TA Week 5).

**Inputs.** Each customer's WTP (or a linear inverse demand), and marginal cost $MC$.

**Formulas.** Charge each customer their exact WTP and serve every customer whose WTP $\ge MC$:

$$\text{Profit} = \sum_{WTP_i \ge MC} (WTP_i - MC)$$

With linear inverse demand $P = a - bQ$ and constant $MC$ (my formula, the area of the triangle between demand and MC):

$$Q^{pd} = \frac{a - MC}{b}, \qquad \text{Profit} = \frac{1}{2} \times Q^{pd} \times (a - MC)$$

Compared with simple pricing, quantity **rises**, profit rises, consumer surplus falls, total surplus rises.

**Worked examples.**
1. **Alice, Bob, Candy, Gina.** WTP 8, 7, 6, ..., Gina 1; $MC = 2$. Charge Alice 8, Bob 7, Candy 6, and so on; do not serve Gina (WTP 1 < MC 2). Under a single monopoly price the same firm would sell 3 units at 6. Source: `m3pack/txt/Introduction to Complex Pricing.txt` lines ~50–69.
2. **Sample final Q1.** Switching a monopolist from simple pricing to first-degree discrimination: producer surplus up, consumer surplus down, profits up, total surplus up; the incorrect statement is "the quantity sold will decrease" (answer e). Source: SFS Q1.
3. **Linear-demand check (my arithmetic).** $P = 20 - Q$, $MC = 10$: $Q^{pd} = 10$, profit $= \frac12 \times 10 \times 10 = 50$, which equals the two-part tariff profit in C30 example 1. Demand and $MC$ from `m3pack/txt/Volume Pricing Two-Part Tariff.txt` (MoviePass).

**Common traps.** Believing price discrimination reduces quantity (SFS Q1). Forgetting the cutoff (serve only WTP ≥ MC). First-degree needs exact individual WTP; segment pricing needs only a verifiable group trait.

**Calculator spec.** Inputs: WTP list + $MC$, or linear demand (intercept, slope) + $MC$. Outputs: who is served, prices, profit, quantity, and the comparison with the simple monopoly price (C15). Edge: all WTP < MC (nobody served).

---

### C26. Segment (third-degree) pricing, including the arbitrage / monitoring comparison

**Modules:** M3 (Segment Pricing, Impediments to Segment Pricing; TA Week 5), M2 (markup rule per segment; practice item on arbitrage).

**Inputs.** For each segment $i$: demand (or $|E_i|$), and the common $MC$. For the arbitrage problem: profits under each option and the monitoring cost.

**Formulas.** Treat each segment as its own profit-maximization problem:

$$MR_i(Q_i) = MC \;\Rightarrow\; Q_i^*, \quad P_i^* = P_i(Q_i^*) \qquad\text{or}\qquad P_i^* = \frac{MC}{1 - \dfrac{1}{|E_i|}}$$

Higher $|E_i|$ means a lower price. Arbitrage decision (TA rule):

$$\text{Segment profit} - \text{monitoring cost} \quad \text{vs.} \quad \text{uniform-price profit} \;\Rightarrow\; \text{pick the larger}$$

Uniform pricing across markets: add the demands (C27), keep $MC$ unchanged, then $MR = MC$.

**Worked examples.**
1. **US market, PS2 Q1 (US vs. Brazil medication, "US part").** $Q_A = 2{,}000{,}000 - 20{,}000P_A$, $MC = \$5$. Inverse: $P = 100 - \frac{Q}{20{,}000}$. $MR = 100 - \frac{Q}{10{,}000} = 5 \Rightarrow Q = 950{,}000$. $P = 100 - \frac{950{,}000}{20{,}000} = \$52.50$. Source: TA-W5 lines 159–205 (also SL-W5). With the total cost $TC_A = 40{,}000{,}000 + 5Q_A$ in the problem, profit $= 52.5 \times 950{,}000 - (40{,}000{,}000 + 5 \times 950{,}000) = 49{,}875{,}000 - 44{,}750{,}000 = \$5{,}125{,}000$ (my arithmetic; the session did not state it). The Brazil part was not worked in session (TA: same steps with Brazil's demand and total cost; expect a lower price).
2. **BMW.** Constant-elasticity segments: US $|E| = 2$ gives $P = \$40{,}000$; Germany $|E| = 3$ gives $P = \$30{,}000$ ($MC = \$20{,}000$). Same source as C16 example 2.
3. **Which statement is true (SFS Q25).** Price discrimination increases profit for a price searcher selling in two submarkets **if the price elasticity of demand differs in the two markets**; easy resale between the markets undermines it. Source: SFS Q25 (answer b).
4. **Arbitrage.** Rams jerseys: season-ticket holders pay $80, others $100; holders resell at $90, which is arbitrage. Source: `quiz/geer_items.json` id `g-m2-q07`.

**Common traps.** Choosing "buyers can easily resell" as a help (it is an impediment). Doubling $MC$ when merging markets. Forgetting the number-of-customers multiplier when demand is per customer. Confusing segment pricing (one product, groups priced by a verifiable trait) with versioning (customer chooses a version; the TA said versioning is "definition only, no quantitative work").

**Calculator spec.** Mode A: linear demand per segment + $MC$ → $Q_i^*$, $P_i^*$, profit per segment, total. Mode B: $|E_i|$ + $MC$ → $P_i$ via markup. Mode C: segment total minus a monitoring fee vs. uniform price (add demands, solve once). Edge: segment with choke price below $MC$ (not served); no-arbitrage assumption.

---

### C27. Adding demand curves

**Modules:** M3 (Adding Demand Curves; TA Week 5).

**Inputs.** Demand functions of the groups (in regular form), and the number of identical customers if per-customer.

**Formula.** Add quantities at each price; a negative quantity counts as 0:

$$Q_{joint}(P) = Q_1(P) + Q_2(P) \quad (\text{each term} \ge 0)$$

$N$ identical customers with demand $Q_i$ give market demand $N \times Q_i$.

**Worked examples.**
1. **Boba chain.** $Q_{SM} = 100 - 0.5P$ and $Q_W = 150 - P$. At $P = 190$: Santa Monica 5, Westwood $150 - 190 = -40 \to 0$, joint 5. At $P = 100$: 50 + 50 = 100. At $P = 50$: 75 + 100 = 175. For $P < 150$ the joint demand is $250 - 1.5P$ (check at 50: $250 - 75 = 175$). Source: `m3pack/txt/Adding Demand Curves.txt` and TA-W5. The $250 - 1.5P$ line is my algebra.
2. **Supercomputer renters.** 10 business customers with $Q = 10 - P$ and 10 academic customers with $Q = 8 - P$: combined $= 10(10 - P) + 10(8 - P) = 180 - 20P$. Source: TA-W5.

**Common traps.** Adding a negative quantity (−35 instead of 0). Adding prices or averaging curves. Using the combined formula where one group has already dropped out ($P > 150$ in the boba example). Forgetting $N$.

**Calculator spec.** Inputs: list of (intercept, slope, count). Outputs: piecewise joint demand (kinks where each group's choke price is reached), $Q$ at a given price. Edge: kink points.

---

### C28. Simple pricing from a total-WTP table (marginal WTP)

**Modules:** M3 (sample final Q4, Q5).

**Inputs.** Table of total willingness to pay by quantity; $MC$ (zero in the sample).

**Formulas.**

$$\text{Marginal WTP}_n = \text{Total WTP}_n - \text{Total WTP}_{n-1}$$

At a per-unit price $P$ the customer buys every unit whose marginal WTP $\ge P$:

$$\text{Profit}(P) = (P - MC) \times \#\{n : \text{MWTP}_n \ge P\}$$

Optimal simple price: the $P$ that maximizes this over the table's marginal-WTP values.

**Worked example (SFS Q4).** Total WTP by movies/year: 1: 25, 2: 48, 3: 69, 4: 88, 5: 105, 6: 120, 7: 133, 8: 144, 9: 153, 10: 160, 11: 165, 12: 168, 13: 169, 14: 169. Marginal WTP: 25, 23, 21, 19, 17, 15, 13, 11, 9, 7, 5, 3, 1, 0. At $P = 13$ the customer buys 7 movies, revenue $7 \times 13 = \$91$ (the maximum of price × movies; for example $15 \times 6 = 90$, $11 \times 8 = 88$, $17 \times 5 = 85$). The best simple price is **$13**. Source: SF Q4 (table) and SFS Q4/Q5 (the $91 is stated in the solution). The marginal-WTP row is my arithmetic from the table; the solution states the price of $13 and revenue of $91.

**Common traps.** Using total WTP ($169) as a price per movie. Using the MC ($0) as the price. Picking the price from the "total WTP" column instead of marginal WTP.

**Calculator spec.** Inputs: total-WTP list, $MC$. Outputs: marginal-WTP list, profit at each candidate price, optimal price, quantity, profit; also the maximum flat fee (total WTP at the quantity where MWTP ≥ MC) for C29. Edge: ties between prices; zero marginal WTP.

---

### C29. Flat fee

**Modules:** M3 (Volume Pricing: Flat Fee; TA Week 5; sample final Q5).

**Inputs.** Demand (linear inverse $P = a - bQ$ per customer) or a total-WTP table; $MC$.

**Formulas.** A flat fee is charged for unlimited use (the unit price is 0). The customer buys if the fee does not exceed total value. With $P = a - Q$ and $MC = 0$:

$$\text{Simple: } MR = a - 2Q = 0 \Rightarrow Q = P = \frac{a}{2},\ \text{profit} = \frac{a^2}{4} \qquad \text{Flat fee} = \text{area under demand} = \frac{1}{2} \times a \times a = \frac{a^2}{2}$$

Usage under a flat fee: set $P = 0$ in demand and solve for $Q$. With $MC > 0$, customers overuse, so use a two-part tariff (C30).

**Worked examples.**
1. **Netflix, $P = 20 - Q$, $MC = 0$.** Simple: $MR = 20 - 2Q = 0$, $Q = 10$, $P = 10$, profit $\$100$. Flat fee: the customer watches all 20 movies, value $\frac12 \times 20 \times 20 = \$200$, fee $\$200$. Source: `m3pack/txt/Volume Pricing Flat Fee.txt`.
2. **Gold's Gym.** Demand $P = 30 - 3Q$. At $12 per visit she makes 6 visits. Under a flat fee, $P = 0$: $0 = 30 - 3Q$, $Q = 10$ visits. Source: `quiz/geer_items.json` id `g-m3-q03`.
3. **Sample final Q5.** Flat fee $125 vs. the optimal simple price of $13 (revenue $91). The customer values 14 movies at $169 > $125, so she buys. Incremental profit $= 125 - 91 = \$34$ (answer b). Source: SFS Q5.

**Common traps.** Answering $125 (the flat-fee profit) when asked for the **increase** over simple pricing. Using a flat fee when $MC > 0$. Using total WTP as a per-unit price.

**Calculator spec.** Inputs: linear demand or WTP table; $MC$; a proposed fee. Outputs: simple-price profit, maximum flat fee, whether the proposed fee is accepted, usage at $P = 0$, profit with $MC$ times usage, incremental profit. Edge: positive $MC$ → warn about overuse.

---

### C30. Two-part tariff

**Modules:** M3 (Volume Pricing: Two-Part Tariff; TA Week 5; practice item on a burger pass).

**Inputs.** Per-customer linear demand $P = a - bQ$, $MC$, number of customers (and customer types if different).

**Formulas.**

$$\text{Usage fee} = MC \qquad \text{Fixed fee} = CS \text{ at that usage fee} = \frac{1}{2} \times Q(MC) \times (P_{choke} - MC)$$

$$\text{Profit per customer} = \text{Fixed fee} \quad (\text{usage revenue} - \text{usage cost} = 0)$$

$Q(MC)$ is the quantity the customer buys when the unit price equals $MC$. With $N$ identical customers, multiply by $N$.

**Worked examples.**
1. **MoviePass, $P = 20 - Q$, $MC = \$10$.** Simple: $MR = 20 - 2Q = 10$, $Q = 5$, $P = \$15$, profit $= 75 - 50 = \$25$. Flat fee: customer watches 20 movies, value $\$200$, cost $20 \times 10 = \$200$, profit $\$0$. Two-part: usage fee $10$, $Q = 10$, fixed fee $= \frac12 \times 10 \times (20 - 10) = \$50$; revenue $50 + 10 \times 10 = 150$, cost $100$, profit $\$50$. Source: `m3pack/txt/Volume Pricing Two-Part Tariff.txt` and TA-W5.
2. **Coffee shop (TA practice), $Q = 12 - 2P$, $MC = \$1$.** Simple: $P = 6 - \frac{Q}{2}$, $MR = 6 - Q = 1$, $Q = 5$, $P = \$3.50$, profit $\$12.50$. Flat fee: $Q = 12$, value $\frac12 \times 12 \times 6 = \$36$, cost $\$12$, profit $\$24$. Two-part: usage fee $\$1$, $Q = 10$, fixed fee $= \frac12 \times 10 \times (6 - 1) = \$25$, profit $\$25$. Ranking: two-part (25) > flat fee (24) > simple (12.50). Source: TA-W5 (ITEMS practice items).
3. **Supercomputer rental (PS2 Q2), $MC = 2$.** Business customer $Q = 10 - P$: usage fee 2, $Q = 8$, fee $= \frac12 \times 8 \times (10 - 2) = 32$. Academic $Q = 8 - P$: $Q = 6$, fee $= \frac12 \times 6 \times (8 - 2) = 18$. With 10 of each: $10 \times 32 + 10 \times 18 = 500$. Single price instead: combined demand $180 - 20P$, $P = 9 - \frac{Q}{20}$, $MR = 9 - \frac{Q}{10} = 2$, $Q = 70$, $P = 5.5$, profit $= (5.5 - 2) \times 70 = 245$. Two-part (500) beats a single price (245). Source: TA-W5 (lines containing 245, 500, 180).

**Common traps.** Using the simple-price answer ($15, $3.50) as the usage fee (it is **MC**). Forgetting the $\frac12$ (gives $100 instead of $50). Stopping at per-customer fees; multiply by the number of customers. Computing the fee at the quantity under the simple price. Flat fee with $MC > 0.$

**Calculator spec.** Inputs: per-customer demand (intercept in price form, slope), $MC$, customer counts by type. Outputs: usage fee, $Q$, fixed fee per type, total profit; side-by-side with simple-price and flat-fee profits. Edge: $MC \ge$ choke price (fee 0); customers with different demands must each be assigned the same two-part tariff only if the provider can charge one tariff (the course charges each type its own fee in the PS2 problem).

---

### C31. Auctions: bidding and winner's surplus

**Modules:** M3 (live class Oct 31; sample final Q6; practice items g-m3-q05 to q07).
**The Oct 31 class says the exam will not have numerical auction exercises with options ("I won't do like numerical exercises with options"); the questions are intuition.**

**Inputs.** Your value $v$; rivals' bids (private-value, uniform on $[0, 10]$ in the class example); the format (first-price or second-price sealed bid).

**Formulas.**

$$\text{Surplus} = \begin{cases} v - p & \text{if you win (pay } p) \\ 0 & \text{otherwise} \end{cases}$$

Second-price sealed bid: winner pays the second-highest bid; best bid is your true value, regardless of the number of rivals. First-price sealed bid: shade below your value.
First-price class example (value 10, rival bids uniform on $[0, 10]$):

$$\Pr(\text{win}) = \frac{B}{10}, \quad E[\text{surplus}] = \frac{B}{10}(10 - B) \qquad\text{(one rival; two rivals use } \left(\tfrac{B}{10}\right)^2\text{)}$$

Revenue equivalence: expected revenue is the second-highest value in all four formats.

**Worked examples.**
1. **One rival, value 10.** $B = 5$: $0.5 \times 5 = 2.5$ (the best bid). $B = 1$: $0.1 \times 9 = 0.9$; $B = 9$: $0.9 \times 1 = 0.9$. Source: M3-1031 lines ~350–480 ("0.5 times five, we get 2.5").
2. **Two rivals.** Probability of winning $= \left(\frac{B}{10}\right)^2$; the maximum is at $B = 6.66$, higher than 5. Source: M3-1031 lines ~500–530. (My generalization to $n$ bidders, $\left(\frac{B}{10}\right)^{n-1}(10 - B)$ with optimum $B = 10 \cdot \frac{n-1}{n}$, is not in the materials.)
3. **LA Zoo tour (second-price).** Bids $150, $240, $310, $400; tour worth $400 to the top bidder. Winner pays $310; surplus $= 400 - 310 = \$90$. Source: `quiz/geer_items.json` id `g-m3-q06`.
4. **Sample final Q6.** True: "In a first-price sealed-bid auction, each bidder should bid higher if they expect a greater number of bidders" (answer a). False: second-price bid depends on rivals; first-price gives more revenue; revenue equals the top valuation. Source: SFS Q6.

**Common traps.** Applying "more bidders, bid higher" to the second-price auction. Mixing up who pays the second-highest bid. Believing first-price raises more revenue (revenue equivalence). Winner's curse in a common-value auction: the most optimistic estimator wins, so shade more (no numerics in the course).

**Calculator spec.** Inputs: value, format, number of rivals, bids. Outputs: winner and price, winner's surplus; for first-price, the expected-surplus table by bid for 1 or 2 rivals. Edge: ties; bid above value.

---
## MODULE 4 TYPES

### C32. Price-taker profit maximization ($P = MC$) and profit

**Modules:** M4 (Perfect Competition in the Short Run; TA Weeks 6–7; practice item g-m4-q05).

**Inputs.** Market price $P$ (a price taker's $MR = P$); marginal cost $MC(Q)$ (or $TC(Q)$ to differentiate); $ATC$ or $TC$ for profit.

**Formulas.**

$$MR = P \quad\Rightarrow\quad P = MC(Q^*) \;\Rightarrow\; Q^* \qquad\qquad \text{Profit} = (P - ATC)\,Q^* = TR - TC$$

**Worked examples.**
1. **Danielle the soybean farmer.** $TC = 2Q + 2.5Q^2$, market price $\$602$ per ton. $MC = 2 + 5Q$. $602 = 2 + 5Q \Rightarrow Q = 120$ tons. Profit $= 602 \times 120 - (2 \times 120 + 2.5 \times 120^2) = 72{,}240 - 36{,}240 = \$36{,}000$ (my arithmetic; the slide states only $Q = 120$). Source: M4-IP (warm-up slides) and `m4pack/cap/live_11_7.txt`.
2. **Rose seller.** Price $\$44$, $MC = 4 + 2Q$: $44 = 4 + 2Q \Rightarrow Q = 20$ boxes. Source: `quiz/geer_items.json` id `g-m4-q05`.
3. **Corn farm at $200.** $TC = 25{,}000 + 20Q + 0.3Q^2$ (Q in tons). $MC = 20 + 0.6Q = 200 \Rightarrow Q = 300$. $TR = 60{,}000$, $TC = 25{,}000 + 6{,}000 + 27{,}000 = 58{,}000$. Profit $= \$2{,}000$. Source: SL-W7 lines 33–46 (TA-W7).

**Common traps.** Forgetting to divide by the slope after subtracting the constant ($44 = 4 + 2Q$: answers 22, 18 and 40 are slips). Using $MR = 100 - 2Q$-type formulas for a price taker (its $MR = P$). Reading price off $MC$ for a searcher. Using $P = AVC$ or $P = ATC$ to choose quantity.

**Calculator spec.** Inputs: price and $MC$ (linear $MC = m_0 + m_1Q$) or $TC$ polynomial. Outputs: $Q^*$, $TR$, $TC$, profit, $ATC$ and $AVC$ at $Q^*$. Edge: $Q^* < 0$ (produce 0); then run C33.

---

### C33. Shutdown rule (operate vs. shut down in the short run)

**Modules:** M4 (Perfect Competition: Short-Run Decisions; TA Weeks 6–7; sample final Q17, Q19–21).

**Inputs.** At the profit-maximizing quantity: price $P$, $AVC$, $ATC$ (and $Q$).

**Formulas.**

$$\text{Operate if } P \ge AVC; \quad \text{shut down if } P < AVC$$

$$\text{Loss from operating} = (ATC - P)\,Q \qquad \text{Loss from shutting down} = TFC = (ATC - AVC)\,Q \qquad \text{Operate minus shut down} = (P - AVC)\,Q$$

Fixed costs are sunk in the short run, so compare against $AVC$, **not** $ATC$. Profit at the chosen output $= Q(P - ATC)$.

**Worked examples.**
1. **Pink's Hot Dogs (SFS Q17).** $P = 10$, $MC = 5$, $AVC = 5$, $ATC = 11$, fixed costs sunk. $P > AVC$, so operate (answer a). Operating loses $11 - 10 = \$1$ per unit; shutting down loses $11 - 5 = \$6$ per unit (my arithmetic; the solution says operating "recoups some fixed cost"). Source: SFS Q17.
2. **Corn farm at $80.** $80 = 20 + 0.6Q \Rightarrow Q = 100$. $TR = 8{,}000$, $TC = 25{,}000 + 2{,}000 + 3{,}000 = 30{,}000$, profit $= -\$22{,}000$. $AVC = 20 + 0.3(100) = 50 < 80$, so operate: shutting down loses the $25,000 fixed cost. Source: SL-W7 lines 42–46.
3. **Cost table, firm X (SFS Q19–21).**
   - Q19: $P = \$13$. $AVC$ is above $13$ at every output (lowest is $14.87$ at $Q = 7$), so produce 0 and lose the fixed cost: $AFC \times Q = 80$. Answer (c): zero units at a loss of $80. Check: 4 units: $(13 - 36.25) \times 4 = -93$; 6 units: $(13 - 28.33) \times 6 = -91.98 \approx -92$ (my arithmetic).
   - Q20: $P = \$31$. Find $MC$ closest to $31$ without exceeding it: $MC(9) = 30 \le 31 < MC(10) = 34$. Produce 9 units. Profit $= Q(P - ATC) = 9 \times (31 - 26.56) = 39.96$ (answer b, "9 units at an economic profit of $40"). Check at 10: $10 \times (31 - 27.30) = 37$ (my arithmetic).
   - Q21: $P = \$26$. $MC(8) = 25 \le 26 < MC(9) = 30$. Produce 8 units. Profit $= 8 \times (26 - 26.13) = -1.04$ (answer b: "8 units at an economic loss of $1.04"); $P > AVC$ ($AVC(8) = 16.13$), so do not shut down.
   Source: SFS Q19–21 (table on page 11 of `sample-final-solutions.txt`).
4. **Pacific Park.** $P = 30$, $AVC = 20$, $ATC = 45$, fixed costs sunk. $P > AVC$, so operate even though $P < ATC$. Source: `quiz/geer_items.json` id `g-m4-q06`.

**Common traps.** Shutting down because $P < ATC$ (that ignores that fixed costs are sunk). Comparing $P$ with $MC$ to decide whether to operate. Using total cost when the table gives per-unit values. Taking the quantity where $MC$ is **just above** $P$.

**Calculator spec.** Inputs: $P$ and either (AVC, ATC) at the optimum, or a cost table with $MC$, $ATC$, $AVC$ by $Q$. Outputs: $Q^*$ (largest $Q$ with $MC \le P$), profit at $Q^*$, $P \ge AVC$ test, loss if shut down ($TFC$), recommendation. Edge: no $Q$ with $AVC \le P$ (shut down; loss $=$ $TFC$); $P$ below $MC$ at $Q = 1$.

---

### C34. Long-run competitive equilibrium and the number of firms

**Modules:** M4 (Perfect Competition: Market Equilibrium; TA Week 7).

**Inputs.** A firm's cost function (or its LATC figure); market demand at the price; quantity per firm.

**Formulas.**

$$P^* = \min LATC = LMC \;\Rightarrow\; \text{profit} = 0 \qquad ATC = MC \text{ at the firm's output}$$

$$\text{Number of firms} = \frac{\text{market quantity}}{\text{quantity per firm}}$$

Entry occurs while $P > LATC$ (profit), exit while $P < LATC$.

**Worked examples.**
1. **Tree removal (PS3 Q2).** Licence $8,400 + equipment rent $1,600 per month: $TFC = 10{,}000$. $TC = 10{,}000 + 20Q + Q^2$. $ATC = \frac{10{,}000}{Q} + 20 + Q$, $MC = 20 + 2Q$. Set $ATC = MC$: $\frac{10{,}000}{Q} = Q \Rightarrow Q^2 = 10{,}000$, $Q = 100$ trees per firm. $P = MC = 20 + 2(100) = \$220$. Check: $ATC(100) = 100 + 20 + 100 = 220$ (my arithmetic). Source: TA-W7 lines 99–128.
2. **Egg industry.** Now: $P = \$2$, consumers buy 800,000 dozen per day; each firm produces 2,400 dozen (read from the figure at $P = MC = \$2$), so $N = \frac{800{,}000}{2{,}400} = 333.33 \approx 333$ firms. Long run: price falls to minimum $LATC = \$1$; the typical firm produces 2,000 dozen; market quantity is 1,600,000 dozen; $N = \frac{1{,}600{,}000}{2{,}000} = 800$ firms. Source: SL-W7 lines 64–135 (quantities are read off the figure in the slide).

**Common traps.** Using $MC = P$ to set output when the question asks for the long-run equilibrium (use $ATC = MC$, then price from $MC$ or $ATC$). Leaving the answer as a price without the quantity per firm. Dividing by the wrong quantity (current vs. long-run).

**Calculator spec.** Inputs: $TC = FC + bQ + cQ^2$ → $Q^{LR} = \sqrt{FC/c}$ (my algebra), $P^{LR} = b + 2cQ^{LR}$; market demand at $P^{LR}$ → $N = Q_{mkt}/Q^{LR}$. Edge: market demand must be given to get $N$; non-quadratic cost needs a table.

---

### C35. Monopoly vs. perfect competition: price, quantity, profit, CS, DWL

**Modules:** M4 (Monopoly; TA Week 8), M5 (TA monopoly practice; sample final Q12, Q23).

**Inputs.** Linear inverse demand $P = a - bQ$; constant marginal cost $MC$ (with $MC = ATC$ if no fixed cost).

**Formulas.**

Competitive: $P = MC \Rightarrow Q_{PC} = \frac{a - MC}{b}$; $CS = \frac12 Q_{PC}(a - MC)$; profit $= 0$ (if $MC = ATC$).
Monopoly: $MR = a - 2bQ = MC \Rightarrow Q_M = \frac{a - MC}{2b}$; $P_M = a - bQ_M$ (read off demand).

$$CS_M = \frac12 Q_M (a - P_M) \qquad \text{Profit} = (P_M - MC)\,Q_M \qquad DWL = \frac12 (Q_{PC} - Q_M)(P_M - MC)$$

Willingness to pay for the right to be the monopolist = the profit rectangle $(P_M - ATC) \times Q_M$ (SFS Q23: area $hbde$). Total surplus check: competitive total surplus $=$ monopoly $CS$ + monopoly profit + $DWL$.

**Worked examples.**
1. **TA practice, $P = 100 - Q$, $MC = ATC = 20$.** (a) Competition: $100 - Q = 20 \Rightarrow Q = 80$, $CS = \frac12 \times 80 \times (100 - 20) = \$3{,}200$, profit 0. (b) Monopoly: $MR = 100 - 2Q = 20 \Rightarrow Q = 40$, $P = \$60$; $CS = \frac12 \times 40 \times (100 - 60) = \$800$; profit $= (60 - 20) \times 40 = \$1{,}600$. (c) $DWL = \frac12 \times (80 - 40) \times (60 - 20) = \$800$. Check (my arithmetic): $3200 = 800 + 1600 + 800$. Source: SL-W8 lines ~80–93 (and TA-W8).
2. **Airbus and Boeing as one firm.** $P = 100 - Q$, $MC = 10$: monopoly $Q = 45$, $P = 55$; perfect competition $P = 10$, $Q = 90$. DWL $= \frac12 \times (90 - 45) \times (55 - 10) = 1{,}012.5$ (my arithmetic). Source: `m4pack/txt/Bertrand Competition.txt` lines 48–56.
3. **Sample final Q12.** Going from perfect competition to monopoly, the statement that is NOT true is "the equilibrium quantity would increase" (answer b): quantity falls, price rises, CS falls, PS rises, DWL appears. Source: SFS Q12.
4. **Sample final Q23.** The right to produce is worth the monopoly profit rectangle $hbde$ (answer b). Not $abh$ (consumer surplus), $edif$ (total variable cost) or $bdc$ (DWL). Source: SFS Q23.
5. **Sample final Q24.** A price searcher with linear demand sets price in the **elastic** region, because $MR \ge 0$ there and only there can $MR = MC \ge 0$ hold. Source: SFS Q24.

**Common traps.** Reading the monopoly price off the MC curve (it is off demand). Using $P = MC$ for the monopolist. Forgetting that $DWL$ uses the gap between price and MC at the monopoly quantity ($P_M - MC$), and the lost quantity $Q_{PC} - Q_M$. Getting direction wrong in Q12: output **falls**.

**Calculator spec.** Inputs: $a$, $b$, $MC$ (optionally $FC$). Outputs: $Q_{PC}, P_{PC}$; $Q_M, P_M$; $CS$ and profit in each case; $DWL$; the surplus decomposition check. Edge: $MC \ge a$ (no trade); $FC > 0$ changes profit but not $Q_M$.

---

### C36. Cournot duopoly: reaction functions and equilibrium

**Modules:** M4 (Cournot Competition; live class Nov 7).

**Inputs.** Inverse demand $P = a - Q_A - Q_B$ (here $a = 100$), each firm's constant $MC$ (10).

**Formulas.** Firm A treats $Q_B$ as given: residual demand $P = (a - Q_B) - Q_A$, so $MR_A = a - Q_B - 2Q_A$. Set $MR_A = MC$:

$$100 - Q_B - 2Q_A = 10 \;\Rightarrow\; Q_A = 45 - 0.5\,Q_B \qquad Q_B = 45 - 0.5\,Q_A$$

Cournot equilibrium (both reaction functions hold): $Q_A = Q_B = 30$, market $Q = 60$, $P = 100 - 60 = 40$.

$$\pi_A = Q_A\,(P - MC) = 30 \times (40 - 10) = 900$$

Solving the two reaction functions: $Q_A = 45 - 0.5(45 - 0.5Q_A) = 22.5 + 0.25Q_A \Rightarrow Q_A = 30$ (my algebra; it matches the class result).

**Worked examples.**
1. **Boeing at 50 and at 20.** If $Q_B = 50$, Airbus responds with $Q_A = 20$; if $Q_B = 20$, $Q_A = 35$. Source: `m4pack/txt/Cournot Competition.txt` lines ~60–72.
2. **Reaction function from a guess (class slide).** $Q_A = 15$ gives $Q_B = 45 - 0.5(15) = 37.5$, then $Q_A = 45 - 0.5(37.5) = 26.25$, and so on toward 30 (next steps 31.875 and 29.0625 are my arithmetic). Source: M4-IP lines ~110–135.
3. **Check of equilibrium.** $Q_B = 30 \Rightarrow Q_A = 45 - 15 = 30$; nobody wants to change. Source: `m4pack/txt/Cournot Competition.txt` lines 136–141.

**Common traps.** Forgetting that $MR_A$ includes $-Q_B$ in its intercept and $-2Q_A$ in its slope. Reading Cournot output as the monopoly output (60 vs. 45). Mixing the price of the other firm into the reaction function.

**Calculator spec.** Inputs: $a$, $b$ (slope of market inverse demand), $MC_A$, $MC_B$. Outputs: reaction functions, equilibrium $(Q_A, Q_B)$, price, profits; an iteration trace from a starting guess. Edge: different marginal costs (the same two-equation solve); $a < MC$. For symmetric linear demand $P = a - bQ$, $Q_i = \frac{a - MC}{3b}$ (my algebra; $\frac{100 - 10}{3} = 30$ matches).

---

### C37. Bertrand duopoly and the market-structure comparison

**Modules:** M4 (Bertrand Competition, Oligopoly).

**Inputs.** Inverse demand $P = 100 - Q$ and $MC = 10$ (the course's running example).

**Formulas.** Firms compete in prices with identical products; undercutting continues until

$$P = MC = 10, \quad Q = 100 - 10 = 90, \quad Q_A = Q_B = 45, \quad \text{profit} = 0.$$

Course comparison table:

| Structure | $P$ | $Q$ | Profit / consumer surplus |
|---|---|---|---|
| Perfect competition | 10 | 90 | zero profit; highest CS |
| Bertrand (2 firms) | 10 | 90 | same as perfect competition |
| Cournot (2 firms) | 40 | 60 | some profit; CS in the middle |
| Monopoly | 55 | 45 | highest profit; CS lowest |

**Worked examples.**
1. **Undercutting from 40 to 39.** At 40, each earns $30 \times 30 = 900$. At 39, Airbus sells $100 - 39 = 61$ and earns $(39 - 10) \times 61 = 1{,}769$ (my arithmetic; the lecture states the quantity 61). That is why the firms keep undercutting. Source: `m4pack/txt/Bertrand Competition.txt`.
2. **Why not 9.99?** Price below MC loses money on every unit; zero profit beats negative. Same source.
3. **CS ranking (my arithmetic, $\frac12 Q^2$ under $P = 100 - Q$).** Perfect competition and Bertrand $\frac12 \times 90 \times 90 = 4050$; Cournot $\frac12 \times 60 \times 60 = 1800$; monopoly $\frac12 \times 45 \times 45 = 1012.5$. The lecture states only the ranking.

**Common traps.** Thinking Bertrand with 2 firms gives monopoly-like prices (it gives the competitive price). Mixing up Cournot (quantity) and Bertrand (price) outcomes. Pricing below MC.

**Calculator spec.** Inputs: $a$, $b$, $MC$ (symmetric firms). Outputs: the four rows of the table with $P$, $Q$, profit, CS (the CS values are my arithmetic). Edge: $MC \ge a$.

---

### C38. Two-player payoff tables: best response, dominant strategy, Nash equilibrium

**Modules:** M4 (Game theory; live class Nov 7; sample final Q10, Q18; practice items g-m4-q01 to q03).
**Not covered (stated in the lecture notes):** mixed strategies and sequential games; the technical note on SFS Q10 says "consider pure strategies only".

**Inputs.** A payoff matrix; each cell is (row player's payoff, column player's payoff).

**Procedure (formal definition).**

$$\text{Best response: pick } a_i \text{ to maximize } u_i(a_i, a_{-i}) \text{ for each given } a_{-i}.$$

$$\text{Nash equilibrium: } u_i(a_i^*, a_{-i}^*) \ge u_i(a_i, a_{-i}^*) \text{ for every player } i \text{ and every alternative } a_i.$$

For each column, circle the row player's higher payoff; for each row, circle the column player's higher payoff; ties: circle both. Cells with both payoffs circled are Nash equilibria. A strategy is dominant if it is the best response whatever the other does.

**Worked examples.**
1. **Diaper R&D (SFS Q18).** Payoffs (P&G, Kimberly Clark): (Invest, Invest) $(40, 20)$; (Invest, No) $(80, -20)$; (No, Invest) $(-20, 60)$; (No, No) $(60, 40)$. If KC invests, P&G gets 40 (invest) vs. $-20$; if KC does not, P&G gets 80 vs. 60. Investing is dominant for P&G. If P&G invests, KC gets 20 vs. $-20$; if P&G does not, KC gets 60 vs. 40. Investing is dominant for KC. Answer (d): both invest. Source: SFS Q18.
2. **Sample Q10.** Two pure-strategy Nash equilibria: both play Opera, or both play Bowling (answer c). Source: SFS Q10.
3. **Prisoner's dilemma.** Payoffs (P1, P2): (Quiet, Quiet) $(-1, -1)$; (Quiet, Snitch) $(-3, 0)$; (Snitch, Quiet) $(0, -3)$; (Snitch, Snitch) $(-2, -2)$. Snitching is dominant; the equilibrium is $(-2, -2)$, worse than $(-1, -1)$. Source: M4-IP lines ~80–92.
4. **Ice-cream price game.** (High, High) $(100, 100)$; (High, Low) $(50, 125)$; (Low, High) $(125, 50)$; (Low, Low) $(75, 75)$. Low is dominant for both; the equilibrium $(75, 75)$ is worse than $(100, 100)$. Source: `m4pack/cap/live_11_7.txt` lines ~1598–1662.
5. **Cournot as a game.** Quantities 22.5 or 30 for each firm, $P = 100 - Q_A - Q_B$, $MC = 10$. (22.5, 22.5): price 55, profit $22.5 \times 45 = 1{,}012.5$ each. (22.5, 30): price $47.5$, Airbus $22.5 \times 37.5 = 843.75$, Boeing $30 \times 37.5 = 1{,}125$. (30, 30): price 40, profit 900 each. Only (30, 30) has both best responses. Source: `m4pack/cap/live_11_7.txt` lines ~1280–1330 (the 843.75 and 1,125 figures are stated; the cell derivations are in MOD4 §10).
6. **Split or Steal.** Payoffs (Steven, Sarah) in pounds: (Split, Split) $(50{,}000, 50{,}000)$; (Split, Steal) $(0, 100{,}000)$; (Steal, Split) $(100{,}000, 0)$; (Steal, Steal) $(0, 0)$. When the other steals, a player gets 0 either way, so circle both. Three Nash equilibria by the circling rule: (Steal, Steal), (Split, Steal), (Steal, Split). Stealing is dominant only in the weak sense. Source: `m4pack/cap/live_11_7.txt` and M4-IP.

**Common traps.** Reading cells as (column, row) instead of (row, column). Skipping ties (circle both). Calling the game solved after finding one dominant strategy for only one player. Treating the Nash outcome as the best joint payoff (prisoner's dilemma).

**Calculator spec.** Inputs: 2×2 (or m×n) payoff table. Outputs: best-response marks, dominant strategies (strict and weak), all pure Nash equilibria, "prisoner's dilemma?" flag (Nash is Pareto-dominated). Edge: no pure equilibrium (course says mixed strategies are not covered; display "none (pure strategies)"); ties.

---

### C39. CS, PS and DWL from linear demand and supply

**Modules:** M4 (Regulation: surplus and deadweight loss; TA Week 8; sample final Q23 area reading).

**Inputs.** Demand $P = a - bQ$, supply $P = c + dQ$; optionally a restricted quantity $Q_1$.

**Formulas.**

$$CS = \frac12 \times Q^* \times (P_{choke} - P^*) \qquad PS = \frac12 \times Q^* \times (P^* - P_{supply\ intercept})$$

$$DWL = \frac12 \times (Q^* - Q_1) \times (WTP_{Q_1} - Cost_{Q_1})$$

$WTP_{Q_1}$ is the price on demand at $Q_1$ and $Cost_{Q_1}$ the price on supply at $Q_1$.

**Worked examples (avocados).** Demand $P = 70 - 2Q$, supply $P = 10 + Q$. Equilibrium: $70 - 2Q = 10 + Q \Rightarrow Q^* = 20$, $P^* = 30$. $CS = \frac12 \times 20 \times (70 - 30) = 400$. $PS = \frac12 \times 20 \times (30 - 10) = 200$. If only 16 are sold: $WTP = 70 - 2(16) = 38$, $Cost = 10 + 16 = 26$, $DWL = \frac12 \times (20 - 16) \times (38 - 26) = 24$. Source: SL-W8 lines 15–60 (TA-W8).

**Common traps.** Using the wrong height for DWL (the gap is between demand and supply at the **restricted** quantity). Forgetting $\frac12$. Using the equilibrium price instead of choke price for CS height.

**Calculator spec.** Inputs: demand and supply lines (either form), optional $Q_1$. Outputs: $Q^*$, $P^*$, $CS$, $PS$, total surplus, and $DWL$ at $Q_1$. Edge: $Q_1 > Q^*$ (over-supply; area is symmetric but the course only shows $Q_1 < Q^*$).

---

### C40. Per-unit tax (and tariff): wedge, incidence, revenue, DWL

**Modules:** M4 (Taxes: who bears them; Incidence; the Nov 14 live class on tariffs; TA Weeks 7–8).

**Inputs.** Demand and supply lines; the per-unit tax $t$ (the same math whether it is placed on buyers or sellers).

**Formulas.**

$$P_B = P_S + t \qquad \text{Tax revenue} = t \times Q_T$$

$$\text{Buyers' share} = \frac{P_B - P_0}{t}, \qquad \text{Sellers' share} = \frac{P_0 - P_S}{t}, \qquad \text{the shares sum to 1}$$

$$DWL = \frac12\, t\,(Q_0 - Q_T)$$

Method: shift supply up by $t$ (tax on sellers) or demand down by $t$ (tax on buyers); solve for $Q_T$; then $P_B$ from the original demand and $P_S$ from the original supply. The side with the more inelastic curve bears more. For linear demand $P = a - bQ$ and supply $P = c + dQ$ (my algebra, not used by the course): $Q_T = \frac{a - c - t}{b + d}$, buyers' share $= \frac{b}{b + d}$, sellers' share $= \frac{d}{b + d}$, $DWL = \frac{t^2}{2(b + d)}$.

**Worked examples.**
1. **Avocados with a $12 tax.** $70 - 2Q = 22 + Q \Rightarrow Q_T = 16$; $P_B = 70 - 2(16) = 38$; $P_S = 10 + 16 = 26$; check $38 - 26 = 12$. Buyers pay $38 - 30 = \$8$ more: $\frac{8}{12} = \frac23$ of the tax. Sellers get $30 - 26 = \$4$ less: $\frac{4}{12} = \frac13$. Revenue $= 12 \times 16 = 192$. $DWL = \frac12 \times 12 \times (20 - 16) = 24$ (my arithmetic; matches the CS/PS-based $24$ in C39). Source: SL-W8 lines 44–52 (TA-W8).
2. **PS3 Q3: $20 tax.** Demand $P = 200 - 0.2Q$, supply $P = 100 + 0.3Q$. No tax: $Q = 200$, $P = \$160$. With the tax: $120 + 0.3Q = 200 - 0.2Q \Rightarrow Q_T = 160$; $P_B = 200 - 0.2(160) = \$168$; $P_S = 100 + 0.3(160) = \$148$. Buyers' share $\frac{168 - 160}{20} = \frac25$; sellers' $\frac{160 - 148}{20} = \frac35$. Putting the tax on buyers instead (demand $P = 180 - 0.2Q$) gives the same result. Revenue $= 20 \times 160 = 3200$ and $DWL = \frac12 \times 20 \times (200 - 160) = 400$ (my arithmetic). Source: TA-W7 lines 137–160 and TA-W8 lines 147–168.
3. **Bicycle tariff.** $40 tariff; price rises from $200 to $230, sellers keep $190. Buyers bear $230 - 200 = \$30$, sellers $\$10$. Source: `quiz/geer_items.json` id `g-m4-q07`.
4. **Perfectly inelastic supply (avocados).** Vertical supply at 20 and a $12 tax: buyers still pay 30, sellers receive $30 - 12 = 18$. Buyers' share 0%, sellers' 100%; no DWL (20 units still trade). Source: TA-W8.
5. **Remittance is not incidence.** If LA collected a $15 per-night hotel tax from guests instead of hotels, the guests' share would be unchanged. Source: `quiz/geer_items.json` id `g-m4-q08`.

**Common traps.** Dividing the buyers' price change by the wrong tax (the TA-W8 transcript twice says "8 divided by 20"; the 20 belongs to PS3, and in the $12-tax avocado example you divide by 12; see the transcript note at TA-W8 line 115). Calculating incidence from who sends the check. Applying the tax shift to the wrong curve then forgetting to recover $P_B$ and $P_S$ from the **original** curves. Skipping the self-check: after the tax, $P_B - P_S$ must equal $t$ exactly.

**Calculator spec.** Inputs: demand line, supply line, $t$ and side (buyers/sellers). Outputs: $Q_0, P_0$; $Q_T$, $P_B$, $P_S$; buyers' and sellers' shares; revenue; $CS$/$PS$ before and after; $DWL$; a check $P_B - P_S = t$ and the surplus accounting. Edge: tax so large that $Q_T \le 0$; vertical or horizontal curves.

---

### C41. Price floor / minimum wage

**Modules:** M4 (Incidence, minimum wage, taxi medallions; practice item g-m4-q09).

**Inputs.** Market-clearing wage (or price) $w_0$; the floor $w_{min}$; (for a quantity result) labor demand and supply curves.

**Formulas.** A floor binds only if $w_{min} > w_0$:

$$\text{Labor surplus} = L_S - L_1 \quad (\text{at } w_{min} > w_0), \qquad L_S = \text{workers wanting jobs}, \; L_1 = \text{jobs offered}$$

With linear curves, $L_S$ and $L_1$ are the supply and demand quantities at $w_{min}$ (my application of the definition; the course gives no numeric curves for this). Areas on the class diagram: workers $+A - D$, firms $-(A + B)$, $DWL = B + D$.

**Worked examples.**
1. **West Hollywood dishwashers.** Market wage $18; minimum wage $20 (a binding floor, $20 > 18). More people want to work and restaurants want fewer: a **labor surplus** (unemployment), not "excess demand". Source: `quiz/geer_items.json` id `g-m4-q09`.
2. **Evidence.** New Jersey, April 1992: minimum wage from $4.25 to $5.05; across 27 top studies, very small effects on employment. Source: M4-IP line ~374 ("4.25 dollars to 5.05") and MOD4 §18.

**Common traps.** Calling a floor below the market wage binding. Confusing a labor surplus with excess demand for labor (that comes from a wage **below** the market wage). Using the textbook model's prediction as the empirical result (the studies find small effects).

**Calculator spec.** Inputs: $w_0$, $w_{min}$; optional linear demand and supply. Outputs: binding or not; $L_S$, $L_1$, surplus (if curves given). Edge: floor below the market wage (no effect). No numeric worked example with curves exists in the materials; do not present computed numbers as course numbers.

---

### C42. Beauty contest (two-thirds of the average)

**Modules:** M4 (live class Nov 7).

**Inputs.** The average of all guesses (or the level of thinking $k$).

**Formulas.**

$$\text{Winning number} = \frac{2}{3} \times \text{average} \qquad \text{Level } k \text{ guess} = 50 \times \left(\frac23\right)^{k} \;\text{(my compact version of the chain)}$$

**Worked examples.** (1) Class result: average $48.46$, two thirds is $\frac23 \times 48.46 = 32.31$; the winner picked 32. (2) Levels: $50 \times \frac23 = 33.33$; $33.33 \times \frac23 = 22.2$; $22.2 \times \frac23 = 14.8$. Source: `m4pack/cap/live_11_7.txt` lines 2236–2278 (average 48.46; two thirds is 32.313; then 33.33, 22.2, 14.8).

**Common traps.** Guessing the average (not two-thirds of it). Stopping at level 1.

**Calculator spec.** Inputs: average (or guesses list). Outputs: target = $\frac23$ average, nearest guess, level-$k$ chain. Edge: the Nash equilibrium (everyone at 0) is the limit as $k \to \infty$.

---
## MODULE 5 TYPES

### C43. Market share and the Herfindahl-Hirschman Index (HHI)

**Modules:** M5 (Measuring market power; sample final Q7; practice item g-m5-q01).

**Inputs.** Each firm's market share $s_i$ as a fraction (revenue share) between 0 and 1, in a **defined market**.

**Formulas.**

$$s_i = \frac{\text{firm } i\text{'s sales}}{\text{total sales in the market}} \qquad HHI = s_1^2 + s_2^2 + \dots + s_N^2, \qquad 0 < HHI < 1$$

DOJ guide: $0.15 < HHI < 0.25$ is "moderate" and $HHI > 0.25$ is "high" (M5 slide and the Nov 21 live class). With $N$ equal-sized firms, $HHI = \frac1N$ (my algebra); one firm gives 1.

**Worked examples.**
1. **Search engine advertising.** Google 92%, Bing 2%, Yahoo 1%, Baidu 1%, others negligible. $HHI \approx 0.92^2 + 0.02^2 + 0.01^2 + 0.01^2 = 0.8464 + 0.0004 + 0.0001 + 0.0001 = 0.847$. Source: M5-IP lines 17–36.
2. **Sample final Q7.** "What is the Herfindahl Index for the search engine market?" Correct answer: **(c) "it depends on the definition of the market"**. 0.847 holds only for search-engine advertising; Google is also 14% of all online advertising and 3.4% of all advertising. $-0.847$ is impossible. Source: SFS Q7 and M5-IP lines 36–40.
3. **LA Times.** 80% share if the market is daily newspapers sold in the city, 5% if it is news from all sources. Both numbers are correct; concentration depends on how the market is defined. Source: `quiz/geer_items.json` id `g-m5-q01`.

**Common traps.** Using percentages instead of fractions (92² = 8,464, not 0.8464, so state the scale). Answering "0.847" to Q7 without noting the market definition. Computing HHI on the wrong market.

**Calculator spec.** Inputs: list of shares (percent or fraction). Outputs: $HHI$ (0–1 scale), DOJ category (<0.15, 0.15–0.25, >0.25), and the equal-shares equivalent $\frac1{HHI}$ (my algebra). Edge: shares that do not sum to 1 (the course drops "negligible others"; warn); always display the note "depends on the market definition".

---

### C44. Switching costs: the challenger's maximum price

**Modules:** M5 (Switching Costs).
**Coverage: symbolic only. The materials give no numeric example.**

**Inputs.** $V_i$, $V_S$: the customer's willingness to pay for the incumbent's (iPhone) and the challenger's (Samsung) product; $P_i$: incumbent's price; $X$: switching cost.

**Formulas.** The customer is indifferent when surpluses are equal (the slide says "the two areas should be the same size", my rearrangement):

$$V_S - P_S^* = V_i - P_i \;\Rightarrow\; P_S^* = P_i - (V_i - V_S) \qquad\qquad V_S - P_S - X = V_i - P_i \;\Rightarrow\; P_S = P_S^* - X$$

**Worked example.** Qualitative: re-buying apps in the Android marketplace costs $X$, so Samsung's maximum price falls by exactly $X$. Source: `m5pack/Switching Costs.txt`. No numbers are given in the materials.

**Common traps.** Applying $X$ to the incumbent's price. Forgetting that switching costs lower the **challenger's** price, not the incumbent's.

**Calculator spec.** Inputs: $V_i$, $V_S$, $P_i$, $X$. Outputs: $P_S^*$ and $P_S^* - X$. Edge: results below 0 mean the challenger cannot win the customer. Label it "symbolic (formula) only".

---

### C45. Principal-agent incentive math (realtor commission)

**Modules:** M5 (The Principal-Agent Problem; Solutions to the Principal-Agent Model; Zurich dentist study).

**Inputs.** Sale price now and after waiting; commission rate $c$.

**Formulas.**

$$\text{Seller's net} = \text{price} \times (1 - c) \qquad \text{Realtor's pay} = \text{price} \times c$$

Compare the seller's gain from waiting with the realtor's gain from waiting; if the realtor's gain is much smaller, incentives are misaligned. Moral hazard requires private information about the action **plus** a conflict of preferences. Share of dishonest agents in the dentist study: $\frac{50}{180} \approx 28\%$.

**Worked examples.**
1. **Realtor ($c = 5\%$).** Sell now for $1,000,000: seller nets $950,000, realtor $50,000. Wait six months for $1,200,000: seller nets $1,140,000, realtor $60,000. Seller gains $1{,}140{,}000 - 950{,}000 = \$190{,}000$ from waiting. The realtor gains only $60{,}000 - 50{,}000 = \$10{,}000$, so the realtor is less eager to wait. Source: `m5pack/Solutions to the Principal-Agent Model.txt` lines 60–80 (the $10,000 difference follows from the two stated commissions: my arithmetic).
2. **Zurich dentists.** 180 dentists visited; 50 recommended at least one filling for a patient four trusted dentists had confirmed had no cavities; $\frac{50}{180} \approx 28\%$ (72% honest). Source: `m5pack/The Principal-Agent Problem.txt` lines 106–125 (the percent is stated in the class notes; 50/180 is my arithmetic from the counts).

**Common traps.** Forgetting that the realtor's commission is on the **sale price**, so the realtor's gain from waiting is only 5% of the price difference ($5\% \times 200{,}000 = \$10{,}000$). Mixing up who is the agent and who is the principal.

**Calculator spec.** Inputs: price now, price later, commission rate. Outputs: seller's and realtor's payoffs under each choice, each party's gain from waiting, and a "misaligned incentives" flag when the signs or the sizes differ sharply. Edge: $c = 0$ (no incentive to sell); commission rate given as percent vs. fraction.

---

### C46. Adverse selection: the unravelling offer

**Modules:** M5 (Adverse selection; practice items g-m5-q07 to q09).

**Inputs.** The list of values (to their owners) of the items currently for sale.

**Formula.** Buyers cannot tell the items apart and offer the average value of the items still for sale; an owner sells only if the offer is at least the item's value (so the best items leave first):

$$\text{Offer} = \frac{\text{sum of the values of the items still for sale}}{\text{number of items still for sale}}$$

Repeat until no owner wants to leave.

**Worked examples.**
1. **Seven used cars (class slides).** Values $2, 4, 6, 8, 10, 12, 14$ (in $ thousands). Offer $= \frac{2 + 4 + 6 + 8 + 10 + 12 + 14}{7} = 8$. The slides then show the offer falling one step at a time ($8,000, $7,000, $6,000, $5,000, $4,000, ...) as the best remaining car drops out: after the $14,000 car leaves, the six left average $\frac{2 + 4 + \dots + 12}{6} = 7$. Source: M5-IP lines ~174–215 (the offers are on the slides; the six-car average of 7 is my arithmetic).
   **Caution (a discrepancy inside the materials).** If you apply the practice-item rule literally (every owner whose value is above the offer leaves at once), the car example would run 8 → 5 → 3 → 2 (my arithmetic, ties sell), not 8 → 7 → 6 → 5. The class slide animates one departure per step. Eng should let the calculator show the "one best item leaves per round" mode used on the slide as well as the threshold mode used in g-m5-q09, and label which is which.
2. **Motorcycles.** Values $4{,}500, $5{,}500, $6{,}500, $13{,}500. Offer $= \frac{30{,}000}{4} = \$7{,}500$. Only the $13,500 owner refuses. The three that remain average $\frac{4{,}500 + 5{,}500 + 6{,}500}{3} = \$5{,}500$. Source: `quiz/geer_items.json` id `g-m5-q09`. (My extension, same rule: next offer $5,500; the $6,500 bike leaves; the two left average $5,000; then $5,500 leaves; only the $4,500 bike remains.)

**Common traps.** Using the average of all items again after some have left. Mixing the two conventions above. Averaging with the worst item removed instead of the best (the slips: $7,500, $8,500, $4,500). The informed side is the seller (the owner), not the buyer.

**Calculator spec.** Inputs: list of values. Outputs: a round-by-round table (offer, who leaves, remaining list, new average) and the final survivor set, in either mode: (a) threshold (all with value > offer leave), (b) one best item leaves per round. Edge: equal values (nobody leaves); an owner whose value exactly equals the offer is indifferent (the practice items treat value ≤ offer as selling).

---

## NOT IN COURSE (and partial coverage), for Eng's expected types

Method: I searched every folder under `/workspace/ucla/me/` (m1text, m2pack, m3pack, m4pack, m5pack, the sample final and solutions, sf_work, ta_slides, quiz items) for each term.

| Eng's expected type | Status | Note |
|---|---|---|
| Own-price elasticity | In course | C8, C9 (base-point, arc, point). |
| Cross-price elasticity | In course | C11. |
| Income elasticity | In course | C10. |
| Arc vs. point | In course | C8 (arc/midpoint and base-point formulas, both acceptable), C9 (point). |
| MR from linear demand | In course | C13. |
| Monopoly profit-max Q and P | In course | C15, C35. |
| Competitive equilibrium | In course | C6 (supply and demand), C34 (long-run). |
| CS and PS | In course | C4 (CS), C39 (CS and PS). Note: "producer surplus" appears in M4 and the TA sessions; PS is computed only as the triangle above supply. |
| DWL | In course | C35, C39, C40. |
| Markup rule | In course | C16 (named "markup rule"; the slides also call it "Ramsey pricing"). |
| **Lerner rule / Lerner index** | **Not in course as a named formula** | The term "Lerner" appears nowhere in the materials. The course's markup rule $\frac{P - MC}{P} = \frac{1}{|E|}$ is the same relation; implement it as C16 and, if Eng labels it "Lerner", flag that the course never uses that name. |
| Cost curves (MC, AC, AVC) | In course | C21. |
| Breakeven | In course | C18 (a single worked example, the Boeing aircraft). |
| Game-theory payoffs | In course | C38 (pure strategies only), C36. Mixed strategies and sequential games are explicitly "not covered" (`sf_work/m4.txt`). |
| Price discrimination | In course | C25 (first-degree), C26 (segment), C29–C30 (flat fee, two-part tariff). Versioning is definition-only (no calculation). |
| **NPV** | **Partly: formula only, no numbers** | M1 defines firm value as the present discounted value of profits and the M5 review slide calls it "net present value of profits". There is no numeric NPV or PDV exercise, no practice item and no sample-final question. A discount-rate calculator is therefore "formula only" (C1). Choosing $r$ is left to the finance course. |

Other things I checked and did **not** find (so Eng should not build them): elasticity of supply as a calculation (it appears only in a passing remark in `m4pack/cap/live_11_14.txt` line ~918), Stackelberg, IRR, payback period, Laffer curves, Giffen goods, public-goods math, externality pricing, a stand-alone "price ceiling" calculation (one passing mention in `m4pack/cap/live_11_14.txt`), Cobb-Douglas calculations (formula shown but marked "not on the exam" in M3), and mixed-strategy Nash equilibrium.

Items covered **only qualitatively** (no number crunching to build): comparative statics (C7, direction table), versioning, price floors with curves (C41, no numeric example), taxi-medallion quantity controls (area names only), common-value auctions and winner's curse, moral hazard conditions, barriers to entry, the minimum-wage evidence, and switching costs (symbolic).

---

## Gaps and notes for Eng

1. **PDV/NPV (C1)**: formula only, and the displayed equation is a slide image; my transcription is in MOD1 §2. No numbers anywhere in the course.
2. **Segment pricing with two linear demands (C26)**: the only fully numeric segment-pricing problem (PS2 Q1, US vs. Brazil) was worked only for the US half in session. The Brazil half is not in the materials. The BMW case gives numbers via the markup rule.
3. **Price floor (C41)** and **switching costs (C44)**: no numeric examples with curves or values.
4. **Auctions (C31)**: the Oct 31 class says the exam will not have numerical auction exercises. The bidding formulas are for intuition only. The $n$-bidder generalization is mine.
5. **Cost-effectiveness table (C23)**: the productivity values (except Spain = 100, Italy = 50) come from the slide image as I transcribed it earlier.
6. **Adverse selection (C46)**: the class slide (one car leaves per round) and the practice item (all owners above the offer leave) give different sequences for the same type of problem; see C46.
7. **Eggs (C34) and corn (C32, C33)**: some quantities are read off figures in the TA slides (e.g. 2,400 and 2,000 dozen).
8. **Source label correction.** In my earlier MOD2 write-up the Rivian price-elasticity example was labelled "Examples of Elasticities"; the correct file is `m2pack/Elasticities.txt` (lines 93–95).
9. **Eng's existing files in this folder** (ANCHORS.md, README.md, SHEET_NOTES.md, anchors.json, build_calc.py, calc_logic.js, assets/) came from Eng's Google Sheet; I did not use them as sources and did not edit them.
10. **Exam-format notes that affect calculators.** The final is multiple choice; some questions are conceptual (Q7, Q24, Q25). Calculators should not suggest that every question has a single computed number.

---

## Verification

Every worked example's arithmetic was re-computed in Python (script: `/workspace/ucla/me/calc/verify_course_calculations.py`, output below) and every cited source number was found by grep in the cited file. The script lists each check; items marked "my arithmetic" in the text above are the ones the sources do not state.

Result of the last run: 185 numeric checks passed, 0 failed; all cited source numbers and phrases found in their files (0 missing). Cited file paths exist (the only "missing" ones the script reports are the template paths in the Source key, such as `ta_slides/wN.txt`).

To re-run: `python3 /workspace/ucla/me/calc/verify_course_calculations.py`
