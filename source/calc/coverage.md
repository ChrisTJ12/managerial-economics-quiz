# Course coverage of the calculators

Source of truth for the course side: `course_calculations.md` (46 calculation types, C1 to C46). The card-to-C# map is the `COURSE` dict in `build_calc.py`. The expected values are `tests/course_examples.js`. Regenerate with `python3 coverage.py`, check with `python3 coverage.py --check`.

## Counts

| | C# covered | Cards |
|---|---|---|
| Before (the sheet only) | 21 of 46 (C8, C9, C10, C12, C13, C14, C15, C16, C17, C18, C21, C26, C28, C29, C30, C33, C36, C37, C38, C40, C43) | 20 |
| After | 41 of 46 | 40 |

Added C#: C2, C3, C4, C5, C6, C11, C19, C20, C22, C23, C24, C25, C27, C32, C34, C35, C39, C42, C45, C46.

Skipped on purpose (5): C1, C7, C31, C41, C44.

## Every C#

| C# | Calculation type | Card(s) | Examples checked | Status |
|---|---|---|---|---|
| C1 | Firm value (present discounted value of profits) | none | 0 | Skipped. Formula only in the course. No numbers, no practice item, no exam question. |
| C2 | Marginal cost from a table; marginal benefit vs. marginal cost (marginal analysis) | [`m1-marginal`](calculators.html#m1-marginal) | 3 | Covered, was new |
| C3 | Quantity demanded from a willingness-to-pay (WTP) schedule | [`m1-consumer-surplus`](calculators.html#m1-consumer-surplus) | 5 | Covered, was new |
| C4 | Consumer surplus (discrete and triangle) | [`m1-consumer-surplus`](calculators.html#m1-consumer-surplus) | 3 | Covered, was new |
| C5 | Linear demand and supply: regular ⇄ inverse form, and shifts | [`m1-flip-line`](calculators.html#m1-flip-line) | 4 | Covered, was new |
| C6 | Competitive equilibrium (linear demand and supply), shifts and fixed supply | [`m1-equilibrium`](calculators.html#m1-equilibrium) | 3 | Covered, was new |
| C7 | Comparative statics (direction of change in P and Q) | none | 0 | Skipped. Direction of change only. Nothing to calculate. |
| C8 | Own-price elasticity from two data points (base-point and arc) | [`m2-elasticity-percent`](calculators.html#m2-elasticity-percent) | 4 | Covered |
| C9 | Own-price point elasticity from a demand function; elasticity along a linear demand curve | [`m2-elasticity-point`](calculators.html#m2-elasticity-point), [`m2-linear-demand-best-price`](calculators.html#m2-linear-demand-best-price) | 8 | Covered |
| C10 | Income elasticity of demand | [`m2-elasticity-income`](calculators.html#m2-elasticity-income) | 2 | Covered |
| C11 | Cross-price elasticity of demand | [`m2-elasticity-cross`](calculators.html#m2-elasticity-cross) | 3 | Covered, was new |
| C12 | Predicting quantity and revenue changes from elasticity | [`m2-elasticity-predict`](calculators.html#m2-elasticity-predict) | 4 | Covered |
| C13 | Marginal revenue from linear demand (three-step method) | [`m2-linear-demand-best-price`](calculators.html#m2-linear-demand-best-price) | 4 | Covered |
| C14 | Marginal revenue ⇄ price and elasticity | [`m2-markup-mr`](calculators.html#m2-markup-mr), [`m2-markup-elasticity`](calculators.html#m2-markup-elasticity) | 3 | Covered |
| C15 | Profit-maximizing quantity and price (price searcher / monopoly) | [`m2-linear-demand-best-price`](calculators.html#m2-linear-demand-best-price), [`m2-linear-demand-tr-tc`](calculators.html#m2-linear-demand-tr-tc) | 6 | Covered |
| C16 | Markup rule (optimal price from marginal cost and elasticity) | [`m2-markup-mr`](calculators.html#m2-markup-mr), [`m2-markup-price`](calculators.html#m2-markup-price), [`m2-markup-elasticity`](calculators.html#m2-markup-elasticity), [`m3-segment-pricing-elasticity`](calculators.html#m3-segment-pricing-elasticity) | 7 | Covered |
| C17 | Estimating demand by regression, and elasticity from the estimate | [`m2-regression`](calculators.html#m2-regression) | 3 | Covered |
| C18 | Break-even quantity | [`m2-breakeven`](calculators.html#m2-breakeven) | 1 | Covered |
| C19 | Economic profit vs. accounting profit | [`m2-economic-profit`](calculators.html#m2-economic-profit) | 2 | Covered, was new |
| C20 | Revenue-maximizing price vs. profit-maximizing price; choke price | [`m2-revenue-max`](calculators.html#m2-revenue-max) | 3 | Covered, was new |
| C21 | Cost dictionary and cost curves (TC, FC, VC, ATC, AVC, AFC, MC; minimum ATC; economies of scale) | [`m3-cost-curves`](calculators.html#m3-cost-curves), [`m4-cost-table`](calculators.html#m4-cost-table) | 4 | Covered |
| C22 | Production: marginal product, diminishing returns, returns to scale | [`m3-production`](calculators.html#m3-production) | 4 | Covered, was new |
| C23 | Cost-effectiveness (benefit per dollar) | [`m3-cost-effectiveness`](calculators.html#m3-cost-effectiveness) | 1 | Covered, was new |
| C24 | Sunk vs. avoidable costs (finish or stop) | [`m3-sunk-cost`](calculators.html#m3-sunk-cost) | 1 | Covered, was new |
| C25 | First-degree price discrimination | [`m3-one-customer`](calculators.html#m3-one-customer) | 1 | Covered, was new |
| C26 | Segment (third-degree) pricing, including the arbitrage / monitoring comparison | [`m3-segment-pricing-linear`](calculators.html#m3-segment-pricing-linear), [`m3-segment-pricing-elasticity`](calculators.html#m3-segment-pricing-elasticity) | 2 | Covered |
| C27 | Adding demand curves | [`m3-add-demand`](calculators.html#m3-add-demand) | 5 | Covered, was new |
| C28 | Simple pricing from a total-WTP table (marginal WTP) | [`m3-two-part-tariff-wtp`](calculators.html#m3-two-part-tariff-wtp) | 1 | Covered |
| C29 | Flat fee | [`m3-two-part-tariff-wtp`](calculators.html#m3-two-part-tariff-wtp), [`m3-one-customer`](calculators.html#m3-one-customer) | 3 | Covered |
| C30 | Two-part tariff | [`m3-two-part-tariff-groups`](calculators.html#m3-two-part-tariff-groups), [`m3-one-customer`](calculators.html#m3-one-customer) | 4 | Covered |
| C31 | Auctions: bidding and winner's surplus | none | 0 | Skipped. The Oct 31 class says the exam has no numerical auction exercises. |
| C32 | Price-taker profit maximization ($P = MC$) and profit | [`m4-price-taker`](calculators.html#m4-price-taker) | 3 | Covered, was new |
| C33 | Shutdown rule (operate vs. shut down in the short run) | [`m4-cost-table`](calculators.html#m4-cost-table), [`m4-price-taker`](calculators.html#m4-price-taker), [`m4-operate-shutdown`](calculators.html#m4-operate-shutdown) | 7 | Covered |
| C34 | Long-run competitive equilibrium and the number of firms | [`m3-cost-curves`](calculators.html#m3-cost-curves) | 1 | Covered, was new |
| C35 | Monopoly vs. perfect competition: price, quantity, profit, CS, DWL | [`m4-monopoly-vs-competition`](calculators.html#m4-monopoly-vs-competition) | 3 | Covered, was new |
| C36 | Cournot duopoly: reaction functions and equilibrium | [`m4-cournot`](calculators.html#m4-cournot) | 1 | Covered |
| C37 | Bertrand duopoly and the market-structure comparison | [`m4-cournot`](calculators.html#m4-cournot) | 1 | Covered |
| C38 | Two-player payoff tables: best response, dominant strategy, Nash equilibrium | [`m4-game-2x2`](calculators.html#m4-game-2x2) | 6 | Covered |
| C39 | CS, PS and DWL from linear demand and supply | [`m4-surplus`](calculators.html#m4-surplus) | 1 | Covered, was new |
| C40 | Per-unit tax (and tariff): wedge, incidence, revenue, DWL | [`m4-tax-incidence`](calculators.html#m4-tax-incidence) | 2 | Covered |
| C41 | Price floor / minimum wage | none | 0 | Skipped. No numeric example with curves or values. |
| C42 | Beauty contest (two-thirds of the average) | [`m4-beauty-contest`](calculators.html#m4-beauty-contest) | 3 | Covered, was new |
| C43 | Market share and the Herfindahl-Hirschman Index (HHI) | [`m5-hhi`](calculators.html#m5-hhi) | 2 | Covered |
| C44 | Switching costs: the challenger's maximum price | none | 0 | Skipped. Symbolic only. No numeric example. |
| C45 | Principal-agent incentive math (realtor commission) | [`m5-realtor`](calculators.html#m5-realtor) | 1 | Covered, was new |
| C46 | Adverse selection: the unravelling offer | [`m5-adverse-selection`](calculators.html#m5-adverse-selection) | 3 | Covered, was new |

## Cards that solve nothing in the course

None. Every one of the 40 cards maps to at least one C#.

The catalog says the course never names a "Lerner index". The markup card uses the course name, markup rule.

## Limits inside covered types

- C25: the calculator gives the simple price, flat fee and two-part tariff for one customer. It has no willingness-to-pay list mode.
- C34: the long-run price and number of firms are covered. The eggs figures read off a slide are not.
- C37: Cournot, Bertrand and monopoly quantities and prices are covered. The consumer-surplus ranking is not.
- C40: a tax on a market with vertical supply is not representable.

## Changes to match the course method

- No sheet value was changed. All 263 sheet checks still pass on the example inputs.
- Percent card: adds the arc (midpoint) elasticity next to the base-point one, and a label for elastic or inelastic (C8).
- Income card: adds the label inferior, normal or luxury (C10).
- Predict card: takes an optional starting price and quantity and shows the new quantity and both revenues (C12).
- TR and TC card: shows the price at the optimum (C15).
- Game card: marks a weakly dominant move as "(weakly)", which Split or Steal needs (C38).
- Segment pricing card: when one market stops buying at the uniform price, the uniform price is found from the market that still buys. The sheet only warned (C27 trap). The example inputs are unchanged.
- Markup elasticity card: the cost input accepts marginal revenue, as the course does (C14, C16).
- Button text: "Reset to example" now loads the course example.
- Predict card revenue change is exact (for the coffee shop, −6.5%). Buddy's line gives the approximation −5%. The TA table examples match exactly.
