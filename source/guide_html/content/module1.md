# Module 1: Principles of economics and market equilibrium (expanded study guide content)

<!-- Heading convention: every "## " heading below copies the flyer's section title, with the flyer's section number in front (e.g. "1 Think like an economist"). Sections whose heading starts with "New:" are topics the course covers that the flyer lacks. -->
<!-- Sources: Module 1 async slides and captions, in-person lecture (m1_inperson), live classes 9/26 and 10/3, TA Office Hours 1 and 2, sample final with solutions, TA practice items and the geer-ang practice site. Course materials only. -->

## 1 Think like an economist

### Explanation
Economics studies how individuals and firms make choices. This course is microeconomics (individual decisions and markets), not macroeconomics. The big theme is that people respond to incentives. In England in 1696 houses were taxed by the number of windows, so people bricked their windows up. A policy that ignores how people react will not do what its designers hoped.

To think about choices we use models. A model is a simplified story: you state some assumptions and reach conclusions through logical steps. Models are always wrong, but sometimes useful, like a map. You pick the map with the amount of detail your trip needs: a highway map to drive from LA to San Francisco, a street map to get around Los Angeles. Our models are "remarkably wrong but surprisingly useful."

The people in the model are *homo economicus*: 100% selfish, 100% rational and 100% informed. Real people are not like that, and the professor says so. The assumption exists to keep the thinking simple and fast. That is the hedgehog idea: a hedgehog reduces every problem to one organizing principle ("people want to be happier: more income, more leisure, better and cheaper goods"), while a fox uses many strategies and lots of nuance. In this class he wants you to become a hedgehog.

### Formulas
There is no formula in this section. The only "equation" is the idea that decisions are about trade-offs, which comes back as \(MB = MC\) in section 3.

### Key terms
- **Microeconomics:** how individuals and firms make choices and how markets work. (Macro is not covered.)
- **Incentive:** anything that changes the benefit or cost of an action. People respond to it.
- **Economic model:** a simplified set of assumptions plus logical steps that reaches a conclusion. "Always wrong, sometimes useful."
- **Homo economicus:** the model person who is 100% selfish, 100% rational, 100% informed. A simplifying assumption, not a claim about real people.
- **Hedgehog vs. fox:** hedgehog = one organizing principle for every problem (the course's goal); fox = many strategies, lots of nuance.

### Worked examples
No numbers here. The examples are stories:
1. **Window tax, England 1696.** Tax per window, so people removed windows. Lesson: people respond to incentives. [Async lecture M1: Economic Models / in-person lecture M1]
2. **Maps.** LA to San Francisco needs a major-roads map. Delivering packages around LA needs every street. Same idea for models: choose the amount of detail the decision needs. [Async lecture M1: Economic Models]

### Exam traps
- Not a numerical topic. If a question asks about assumptions, remember that *homo economicus* is a deliberate simplification, so "the model is unrealistic" is not a reason to throw it out.
- The professor said the exam tests understanding of concepts at a high level, not memorized formulas. The exam is open-book, so spend your time on the logic.

### Widget idea
None needed.

## 2 Firm value

### Explanation
The class definition: the value of a firm is the present discounted value of its future profits. Profit in each year is revenue minus cost. Because a dollar today is better than a dollar tomorrow, future profits are discounted back to today with a discount rate. Everything else, such as brand, patents, leadership or innovation, matters only through its effect on current and future profits.

So value is about the whole stream of profits, not this quarter's earnings and not size. Amazon, Uber and Lyft lost money for years and were still worth billions, because investors expected large profits later. On the other side, Ford's CEO Alexander Trotman (CEO 1993 to 1998) announced the goal of having more market share than GM, and Ford's stock fell the same day. Investors thought he would give up profit to win share.

The "north star" is therefore: maximize value, not market share. The class compares it to a doctor whose goal is to reduce the chance of a heart attack. Maximizing something else (market share, subscribers, revenue) can lead to serious mistakes.

### Formulas
The slide titled "Goal: Maximize Long-Term Profitability" writes firm value as a sum over years:

$$V = (R_0 - C_0) + \frac{R_1 - C_1}{1 + r} + \frac{R_2 - C_2}{(1 + r)^2} + \frac{R_3 - C_3}{(1 + r)^3} + \dots$$

- \(V\): value of the firm (present discounted value of future profits).
- Subscript: the year (0 is today).
- \(R_t\): revenue in year \(t\). \(C_t\): cost in year \(t\). So \(R_t - C_t\) is that year's profit.
- \(r\): discount rate (think of the market interest rate; the finance course covers how to choose it).
- \(1 + r\): why a dollar tomorrow is worth less than a dollar today.

### Key terms
- **Firm value:** present discounted value of future profits (revenue minus cost, year by year, discounted back to today).
- **Discount rate \(r\):** the rate used to convert future dollars into today's dollars.
- **Market share:** the firm's fraction of total sales. It is not the goal; it matters only if it raises profits.

### Worked examples
1. **Ford vs. GM.** Goal "more share than GM" signals the CEO will sacrifice profit, so investors expect a smaller profit stream and the stock falls. [In-person lecture M1]
2. **Hollywood streaming studio.** A new CEO says the top priority is to overtake Netflix in subscribers "whatever it takes", and the stock falls. Correct reason: value is the stream of profits over time. Price cuts and heavy spending to chase subscribers can lower profits for years. Revenue alone leaves out costs, and one quarter's profit is only one piece of the stream. [Practice site M1, G1]
3. **Amazon, Uber, Lyft.** Years of losses, still valued in the billions, because future profits were expected to be large. [In-person lecture M1]

### Exam traps
- Choosing "market share", "revenue", "subscribers" or "this quarter's profit" as the definition of value. The answer is the stream of profits over time.
- Believing brand or innovation have value of their own. In this framework they matter only through profits.

### Widget idea
**Value calculator.** Inputs: profit for each of years 0 to 5 (or \(R_t\) and \(C_t\) separately) and a discount rate \(r\). Output: \(V\) using the formula above, plus a bar chart that shows each year's discounted contribution. Teaching point: raising \(r\) shrinks the far-off years most.

## 3 Marginal analysis

### Explanation
Real decisions are complicated, so economists isolate one choice at a time (how many stores to open, how many units to make, how many workers to hire) and compare the extra benefit of the next unit with its extra cost. Keep going while the marginal benefit is bigger than the marginal cost. Stop at the point where they are equal. That is the optimal scale, and the course calls this the principle of maximum net advantage.

The coffee-shop story: the first store (Santa Monica) has high demand and manageable costs. The second (Venice) earns less and costs more, and the third (Hermosa Beach) still pays off. Later stores add less and less revenue (less demand, cannibalizing your other stores) and cost more, until marginal cost catches up with marginal benefit. Beyond that point every new store loses money.

The key skill is to compute marginal cost as a *difference* in totals, not as an average. The accountant's instinct is to divide total cost by the number of units. The economist's answer is the change in total cost from one more unit.

### Formulas
$$MC = \frac{\Delta TC}{\Delta Q} = \frac{TC_{\text{new}} - TC_{\text{old}}}{Q_{\text{new}} - Q_{\text{old}}}$$

- \(MC\): marginal cost, the extra cost of one more unit.
- \(TC\): total cost. \(\Delta\): "change in". \(Q\): quantity.

$$MB = MC \quad \text{(optimal scale)}$$

- \(MB\): marginal benefit (for a firm, the extra revenue from one more unit).
- Rule: if \(MB > MC\), do more; if \(MB < MC\), do less; at \(MB = MC\), stop.

If the table never shows \(MB\) exactly equal to \(MC\), stop at the last unit whose \(MB\) is still above its \(MC\).

### Key terms
- **Marginal:** the extra amount from one more unit.
- **Marginal benefit (MB):** extra benefit (revenue) from the next unit.
- **Marginal cost (MC):** extra cost from the next unit, the change in total cost.
- **Average cost (accountant's answer):** total cost divided by units. It is not marginal cost.
- **Principle of maximum net advantage:** expand while MB > MC, stop where they are equal.

### Worked examples
1. **Workout sessions.** 1 session costs $26 and 2 sessions cost $48. Marginal cost of the 2nd session = \(48 - 26 = \$22\). The accountant's answer \(48 \div 2 = \$24\) is wrong. [In-person lecture M1]
2. **Barry's classes.** 3 classes cost $750, 4 classes cost $920. \(MC_4 = 920 - 750 = \$170\). Not \(920 \div 4 = \$230\), and not \(750 \div 3 = \$250\). [Practice site M1, G2]
3. **Leo's Tacos Truck.** Marginal benefit / marginal cost per truck: 1st $900 / $400, 2nd $700 / $500, 3rd $600 / $550, 4th $400 / $650. Net gain per truck: +$500, +$200, +$50, then −$250. Send 3 trucks. [Practice site M1, G3]

### Exam traps
- Dividing instead of subtracting ($24 instead of $22; $230 instead of $170).
- Stopping too early. A truck with a small positive net gain (+$50) is still worth sending.
- Looking for MB = MC exactly when the table never hits it. Use the last unit with MB > MC.

### Widget idea
**"Keep going?" table tool.** Inputs: a table of units with MB and MC (or TC by unit). Outputs: marginal cost computed as differences, net gain per unit, and the optimal quantity (the last unit with \(MB \ge MC\)). Equations: \(MC_n = TC_n - TC_{n-1}\); net gain \(= MB_n - MC_n\).

## 4 Supply and demand

### Explanation
Demand shows how many units buyers want at each price, holding everything else constant. It slopes down (the law of demand). Supply shows how many units sellers will offer at each price, holding everything else constant. It slopes up, because a higher quantity usually costs the seller more per unit (Bitcoin example: harder problems need more electricity, so miners supply more only at a higher price).

Following Alfred Marshall (1890), the graphs put price on the vertical axis and quantity on the horizontal axis. That means the line you draw is the *inverse* demand function (price as a function of quantity). The demand function itself is quantity as a function of price. They are two sides of the same coin: price 7 goes with quantity 3, and quantity 3 goes with price 7.

The most important distinction in Module 1: a change in the good's *own price* moves you **along** the curve. Anything else shifts the **whole curve**. The details are in sections 5 and 10.

### Formulas
There is no calculation here. The shape of the curves:
- Demand slopes down: \(\frac{\Delta Q_D}{\Delta P} < 0\).
- Supply slopes up: \(\frac{\Delta Q_S}{\Delta P} > 0\).
- Excess supply at price \(P > P_e\): \(Q_S > Q_D\). Excess demand at price \(P < P_e\): \(Q_D > Q_S\).

### Key terms
- **Demand function:** quantity demanded as a function of price (\(Q = \dots\)).
- **Inverse demand function:** price as a function of quantity (\(P = \dots\)). This is the line on the usual graph.
- **Law of demand:** when the price rises, quantity demanded falls.
- **Change in quantity demanded / supplied:** movement *along* the curve. Cause: the good's own price.
- **Change in demand / supply:** the *whole curve shifts*. Cause: anything other than the good's own price.
- **Excess supply / excess demand:** more supplied than demanded / more demanded than supplied at the current price.

### Worked examples
1. **Why Bitcoin supply slopes up.** The more Bitcoins have been mined, the harder the math problems. Harder problems need more computing power, which is expensive (electricity), so a miner uses more only if the price covers it. Higher quantity needs higher price. [TA session M1, Week 1]
2. **Faster computers.** Mining gets easier and cheaper, so supply shifts right at every price. New equilibrium: lower price, higher quantity. Demand does not move. [TA session M1, Week 1]
3. **Inverse demand.** On a chart with price 7 and quantity 3, you can read "price 7 leads to quantity 3" (demand) or "quantity 3 leads to price 7" (inverse demand). [Async lecture M1: Inverse Demand Function]

### Exam traps
- Mixing up which curve moved: a faster computer shifts *supply*, not demand.
- Treating the price axis as the "choice variable". In real life the firm picks the price and customers pick the quantity, but Marshall's graph draws it the other way.
- Using a demand-side story (speculators, buyers) to explain why *supply* slopes up.

### Widget idea
**Supply and demand explorer.** Inputs: demand line, supply line, and a price slider. Outputs: \(Q_D\), \(Q_S\), whether there is excess supply or excess demand at that price, and which way the price will move. Equations: \(Q_D = a - bP\), \(Q_S = c + dP\), excess \(= Q_S - Q_D\).

## 5 Willingness to pay

### Explanation
Maximum willingness to pay (WTP) is the most a customer would pay for the product. To build a demand curve for a group, line people up from the highest WTP to the lowest. The result is a downward staircase, and that is the law of demand. It slopes down because people value the good differently. If everyone had exactly the same WTP, demand would be a flat horizontal line.

The same staircase appears for one buyer who wants many units. This is **diminishing marginal utility**: each extra unit adds less happiness than the one before. The professor's pizza restaurant: the first slice is worth $12 to you, the second $9, the third $6, the fourth $3, and a fifth only if it is free ($0). That is the demand curve of one person.

Bill Gates' remark on being a billionaire ("it's the same hamburger") and the happiness-versus-income chart make the same point. Moving income from $0 to $40,000 raises happiness by about 0.75 points. Moving from $40,000 to $80,000 adds only about 0.25.

### Formulas
- Quantity demanded at price \(P\) = number of buyers with \(WTP \ge P\) (many buyers, one unit each), or number of units whose marginal WTP is at least \(P\) (one buyer, many units).
- Rule for who buys: buy if \(WTP \ge P\).

### Key terms
- **Willingness to pay (WTP):** the maximum amount a customer would pay.
- **Law of demand:** a downward-sloping demand curve (higher price, lower quantity demanded).
- **Diminishing marginal utility:** each additional unit consumed adds less happiness than the previous one.
- **Many buyers, one unit each vs. one buyer, many units:** two ways to get the same staircase. Different WTP across people vs. falling WTP across units.

### Worked examples
1. **Many buyers.** The Perez-Nunez family's WTP for a slice: Ricardo $12, Alma $9, Nicolas $6, Lucas $3, Marina $0 (she would eat a slice only if free). At price $12, quantity demanded = 1; at $9, 2; at $6, 3; at $3, 4; at $0, 5. [Async lecture M1: The Law of Demand]
2. **One buyer, many units.** One person pays $12, $9, $6, $3, $0 for slices 1 to 5. Same numbers, different story. [Async lecture M1: Diminishing Marginal Utility]
3. **Happiness vs. income.** $0 to $40,000 raises reported happiness from about −0.75 to 0 (+0.75). $40,000 to $80,000 raises it from 0 to about 0.25 (+0.25). [Async lecture M1: Diminishing Marginal Utility]

### Exam traps
- Reading the demand staircase left to right as "price goes down because people get cheaper". The staircase is *ordering people by WTP*.
- A buyer with WTP exactly equal to the price still buys, and gets zero surplus.

### Widget idea
**Pizza WTP staircase.** Inputs: list of WTP values and a price slider. Outputs: quantity demanded (count of WTP ≥ price), revenue \(P \times Q\), and total consumer surplus (see section 6). Toggle between "five people" and "one person, five slices" with the same numbers.

## 6 Consumer surplus

### Explanation
Consumer surplus (CS) is the happiness left over after paying: willingness to pay minus the price actually paid. Add it up over every buyer. People who do not buy get zero. In the pizza example at a price of $3, the surplus is $9, $6 and $3 for the first three buyers, 0 for the fourth (who pays exactly his WTP) and 0 for Marina (who does not buy).

On a graph, CS is the area below the demand curve and above the price. Revenue is the rectangle price times quantity. With a staircase (discrete) demand the area is a set of rectangles. With a straight-line (continuous) demand, consumer surplus is a triangle: one half times the base (quantity) times the height (the gap between the choke price and the price). The "choke price" is the price at which quantity demanded is zero, the top of the demand line.

### Formulas
Discrete:
$$CS = \sum_{\text{buyers}} (WTP_i - P)$$

Continuous, linear demand:
$$CS = \frac{1}{2} \times Q \times (P_{\text{choke}} - P)$$

- \(WTP_i\): buyer \(i\)'s willingness to pay. \(P\): price paid.
- \(Q\): quantity sold at price \(P\) (the base of the triangle).
- \(P_{\text{choke}}\): the price where quantity demanded is zero (the intercept of the inverse demand on the price axis). The height of the triangle is \(P_{\text{choke}} - P\).

Revenue (the rectangle under the price):
$$\text{Revenue} = P \times Q$$

### Key terms
- **Consumer surplus:** willingness to pay minus price paid, summed over buyers. "Happiness left over."
- **Revenue:** price times quantity sold (the rectangle).
- **Choke price:** the price at which quantity demanded is zero.
- **Discrete vs. continuous demand:** staircase (1, 2, 3 units) vs. straight line (any fractional quantity). The class uses lines because they make the analysis straightforward.

### Worked examples
1. **Pizza at $3.** Ricardo $12 − $3 = $9, Alma $9 − $3 = $6, Nicolas $6 − $3 = $3, Lucas $3 − $3 = $0, Marina does not buy. Total CS = $9 + $6 + $3 = $18. Revenue = $3 × 4 = $12 (four slices are sold, including Lucas's). [Async lecture M1: Consumer Surplus; the flyer lists the same $18]
2. **Dodgers tickets.** WTP: Ana $80, Ben $65, Chloe $50, Dev $35. Price $50. Ana, Ben and Chloe buy; Dev does not. CS = 30 + 15 + 0 = **$45**. Revenue = $50 × 3 = $150. The wrong answer $30 subtracts $15 for Dev, who simply does not buy. [Practice site M1, G4]
3. **Triangle version (from Module 4).** Avocados: \(P = 70 - 2Q\), equilibrium \(Q^* = 20\), \(P^* = 30\). Choke price 70. \(CS = \frac{1}{2} \times 20 \times (70 - 30) = 400\). [TA session M8]

### Exam traps
- Subtracting the price from the WTP of people who do **not** buy.
- Using the wrong height. The height of the triangle is choke price minus price, not the whole choke price.
- Forgetting the ½.
- Confusing revenue ($P \times Q$, the rectangle) with surplus (the triangle).

### Widget idea
**Consumer surplus price slider.** Inputs: inverse demand \(P = a - bQ\) (choke price \(a\)), and a price slider \(P\). Outputs: \(Q = \frac{a - P}{b}\), \(CS = \frac{1}{2} \times Q \times (a - P)\), revenue \(P \times Q\). Draw the triangle and the rectangle. Also a discrete version with a list of WTP values.

## 7 Market equilibrium

### Explanation
Equilibrium is the price and quantity where quantity supplied equals quantity demanded. It is unique. If the price is above the equilibrium price there is excess supply (sellers are stuck with unsold units), and competition pushes the price down. If the price is below it there is excess demand (buyers cannot find enough), and competition pushes the price up. The slides call this stabilizing force the invisible hand.

Equilibrium is a *pair*: an equilibrium price and an equilibrium quantity. To find it with equations (TA Week 1): set the demand equation equal to the supply equation, solve for price, then plug that price back into either equation to get quantity. Do not stop after finding the price.

When both curves are written with price on the left (inverse form), set the two price expressions equal and solve for Q. When both are written with quantity on the left, set the two quantity expressions equal and solve for P.

### Formulas
$$Q_D = Q_S \quad \Longrightarrow \quad P^*$$
$$Q^* = Q_D(P^*) = Q_S(P^*)$$

- \(Q_D\): quantity demanded, \(Q_S\): quantity supplied, \(P^*\) and \(Q^*\): equilibrium price and quantity (also written \(P_e, Q_e\)).
- Excess supply at \(P > P^*\): \(Q_S - Q_D > 0\). Excess demand at \(P < P^*\): \(Q_D - Q_S > 0\).

### Key terms
- **Equilibrium:** the price and quantity where \(Q_S = Q_D\). A market equilibrium is the (P, Q) pair.
- **Excess supply (surplus):** at a price above equilibrium, more supplied than demanded; the price falls.
- **Excess demand (shortage):** at a price below equilibrium, more demanded than supplied; the price rises.
- **Invisible hand:** the competitive force that moves the market back to equilibrium.

### Worked examples
1. **Haircuts, US.** \(Q_D = 300 - 10P\), \(Q_S = -300 + 20P\). Set equal: \(300 - 10P = -300 + 20P\), so \(600 = 30P\), \(P = 20\). Plug back: \(Q = 300 - 10(20) = 100\). [TA session M1, Week 1]
2. **Haircuts, France.** Same demand, \(Q_S = -33.33 + 6.67P\). \(300 - 10P = -33.33 + 6.67P\), so \(333.33 = 16.67P\), \(P = 20\), \(Q = 100\). Both countries land on \(P = 20\), \(Q = 100\). [TA session M1, Week 1]
3. **Demand rises by 100 at every price (US).** New \(Q_D = 400 - 10P\). Set \(400 - 10P = -300 + 20P\), so \(700 = 30P\), \(P \approx 23.33\). \(Q = 400 - 10(23.33) \approx 166.7\). [TA session M1, Week 1; Practice TA item t5]
4. **Same shift in France.** \(400 - 10P = -33.33 + 6.67P\), so \(433.33 = 16.67P\), \(P = 26\), \(Q = 400 - 10(26) = 140\). [TA session M1, Week 1; Practice TA item t6]

### Exam traps
- Solving for \(P\) and stopping. The equilibrium is a price **and** a quantity.
- Assuming the whole 100-unit shift shows up as extra quantity at the old price. The price rises, which pulls quantity back along the supply curve (166.7, not 200).
- Reusing the US answer for France. Same demand shift, different supply curve, different result.
- After a demand shift the market adjusts by moving *along* supply, not by shifting supply.

### Widget idea
**Equilibrium solver.** Inputs: demand \(Q_D = a - bP\) and supply \(Q_S = c + dP\), with an optional "demand shift" slider that adds a constant to \(a\). Outputs: \(P^* = \frac{a - c}{b + d}\), \(Q^* = a - bP^*\), plus the before/after equilibrium and the excess supply or demand at any chosen price. (Check: \(a = 300, b = 10, c = -300, d = 20\) gives \(P^* = \frac{600}{30} = 20\).)

## 8 Comparative statics

### Explanation
Comparative statics is a "what if" thought experiment. Change one factor, hold everything else constant, and compare the new equilibrium with the old one. The TA's four steps: (1) figure out what the shock is, (2) decide whether it shifts demand, supply, or both, (3) draw demand and supply before and after, (4) read what happens to price and quantity.

Single shifts are easy to memorize. Demand right: P up, Q up. Demand left: P down, Q down. Supply right: P down, Q up. Supply left: P up, Q down.

When both curves shift at the same time, you know the direction of either price or quantity for sure, but never both, unless the problem tells you the relative sizes of the shifts. Both right: Q certainly rises, P is unclear. Both left: Q certainly falls, P is unclear. Direction matters more than how far you draw it.

### Formulas
There are no calculations, only direction rules:

| Shift | Equilibrium price | Equilibrium quantity |
|---|---|---|
| Demand right | up | up |
| Demand left | down | down |
| Supply right | down | up |
| Supply left | up | down |
| Both right | ? | up |
| Both left | ? | down |
| Demand right, supply left | up | ? |
| Demand left, supply right | down | ? |

(The last two rows follow from combining the single-shift rows. The TA's general rule is that with both shifting you know exactly one of the two directions.)

### Key terms
- **Comparative statics:** compare two equilibria, before and after changing one factor, holding all else constant.
- **Shock:** the event that changes the market.
- **Shift:** the whole curve moves (change in demand or supply).

### Worked examples
1. **Pandemic.** Demand and supply of live-event tickets both shift left. Quantity falls for sure. The price could fall, stay the same or rise, depending on slopes and shift sizes. Answer (d), "Not enough information." [Sample final Q2]
2. **Gasoline.** In March 2002 the retail price was $1.19 per gallon, the same as in August 1990, but quantity sold rose from 6.6 million to 8.7 million gallons per week. One shift cannot do this. Both curves shifted right: Q rises for sure and the price effects can offset. [TA session M1, Week 1 (practice item t3)]
3. **Copper.** Consumption rose more than 100-fold over 140 years yet real prices stayed roughly constant. Demand shifted right (industrialization, population, new uses) and supply shifted right (better mining and transport). [Live class 10/3; in-person lecture M1]
4. **Junior software developers and AI.** Employers' demand for early-career developers shifted left, so both the wage (price) and employment (quantity) fell. [In-person lecture M1; Practice site M1, G6]
5. **Surfboards.** Price fell and quantity fell, and only one curve shifted. Demand shifted left (a supply shift would move price and quantity in opposite directions). [Practice site M1, G6]

### Exam traps
- Picking "price goes up" or "price goes down" when both curves shift and no sizes are given. TA: the exam is multiple choice, so exactly one option is correct. In the sample final (Q2) that option is "Not enough information."
- Drawing a big shift and claiming a conclusion that depends on its size.
- Using only one shift to explain data that moved in a way that one shift cannot produce (same price, higher quantity).

### Widget idea
**Shift simulator.** Inputs: toggle demand shift (left/right, size) and supply shift (left/right, size) with linear curves. Outputs: old and new equilibrium (P, Q), and a message saying which of P and Q have a certain direction. Equations: \(P^* = \frac{a - c}{b + d}\), \(Q^* = a - bP^*\), re-solved after changing \(a\) (demand shift) or \(c\) (supply shift).

## 9 Mathematical representation of demand and supply

### Explanation
So far, supply and demand were lines on a graph. Mathematically a line is \(Y = b + aX\). For our market, \(Q = b + aP\). Demand has a negative coefficient on price, supply a positive one.

On the TA's graph, price is on the vertical axis, so the curves are written in *inverse* form: demand \(P = 5 - 0.005\,Q_D\) and supply \(P = 1 + 0.005\,Q_S\). The intercepts 5 and 1 are on the price axis. The equilibrium rule is the same as always: \(Q_D = Q_S\). Set the two equations equal, solve for price, then plug the price back into either equation to get the quantity.

When both curves are in inverse form (price on the left), setting the two price expressions equal gives you the quantity directly. Then plug the quantity into either price equation to get \(P\). Either route lands on the same (P, Q).

### Formulas
General line, and the demand/supply version:
$$Y = b + aX \qquad Q = b + aP$$

Inverse form (price as a function of quantity):
$$P = \alpha - \beta Q_D \;\; \text{(demand)} \qquad P = \gamma + \delta Q_S \;\; \text{(supply)}$$

- \(\alpha\): vertical (price) intercept of demand. \(\beta\): slope magnitude of inverse demand.
- \(\gamma\): price intercept of supply. \(\delta\): slope of inverse supply.

Equilibrium from the inverse forms (set prices equal):
$$\alpha - \beta Q^* = \gamma + \delta Q^* \;\Longrightarrow\; Q^* = \frac{\alpha - \gamma}{\beta + \delta}$$

### Key terms
- **Demand function:** \(Q\) on the left (e.g., \(Q_D = 400 - 10P\)).
- **Inverse demand function:** \(P\) on the left (e.g., \(P = 5 - 0.005\,Q_D\)). Used for graphs; later for total revenue and marginal revenue. For elasticity, flip back to \(Q = \dots\) first.
- **Intercept:** where the line meets an axis. The price-axis intercept of demand is the choke price.

### Worked examples
1. **TA Office Hour 1 curves.** Demand \(P = 5 - 0.005\,Q_D\), supply \(P = 1 + 0.005\,Q_S\). Set \(Q_D = Q_S = Q\): \(5 - 0.005Q = 1 + 0.005Q\), so \(4 = 0.01Q\), \(Q = 400\). Then \(P = 5 - 0.005(400) = 3\). (The slide gives the two curves and the graph with intercepts 5 and 1; the solved numbers 400 and 3 are my arithmetic from those curves.) [TA session M1, Week 1]
2. **Switching forms.** \(P = 5 - 0.005Q\) is the same as \(Q = 1000 - 200P\). (Solve for \(Q\): \(0.005Q = 5 - P\), so \(Q = 200(5 - P)\).) Same line, flipped. [computed from TA Office Hour 1 curve]
3. **Demand shift by 100.** "Demand rises by 100 at every price" means add 100 to the *intercept of the quantity form*: \(300 - 10P\) becomes \(400 - 10P\). [TA session M1, Week 1]

### Exam traps
- Adding the shift to the wrong place. "Increases by 100 units at each price" shifts the quantity-form constant (from 300 to 400), not the price.
- Mixing forms: setting a price expression equal to a quantity expression.
- Forgetting to flip the inverse demand before using it for elasticity (Module 2).

### Widget idea
**Form converter.** Inputs: slope and intercept of a line in either form. Outputs: the other form. Equations: \(Q = a - bP \;\Leftrightarrow\; P = \frac{a}{b} - \frac{1}{b}Q\). Combine with the equilibrium solver from section 7.

## 10 Change in quantity demanded vs. change in demand

### Explanation
A demand curve answers: *at each price P, how much do consumers buy, holding everything else fixed?* So the demand curve already includes the effect of the good's own price. If only the own price changes, you slide to another point on the same curve. That is a **change in quantity demanded**. If anything else changes, the curve itself moves. That is a **change in demand**.

Things that shift demand: income, the price of substitutes or complements, tastes (e.g., an influencer or celebrity endorsement), weather, the number of buyers and expectations. The firm controls three of the "4 Ps" that shift demand: product, promotion and place. The fourth P, price, is the only one that does *not* shift demand, it only moves you along it.

The same idea holds for supply: own price changes quantity supplied (along S); input costs, technology and the number of sellers shift supply. A handy test: ask *did the good's own price itself change, or did something other than price change?* After a demand shift, the new equilibrium has a different price, but supply did not move: the supply side is a movement along S.

### Formulas
There is no new formula. The related ones:
- Substitutes: cross-price elasticity \(> 0\) (pricier substitute raises demand for my good). Complements: cross-price elasticity \(< 0\). (Module 2.)
- Normal good: income elasticity \(> 0\), so higher income raises demand. Inferior good: income elasticity \(< 0\). (Module 2.)

### Key terms
- **Change in quantity demanded:** a movement *along* a given demand curve. Cause: the good's own price.
- **Change in demand:** the *whole curve shifts*. Cause: anything other than the good's own price (income, substitutes or complements, tastes, weather, number of buyers, expectations).
- **Change in quantity supplied:** movement along supply. Cause: own price.
- **Change in supply:** supply curve shifts. Cause: input costs, technology, number of sellers.
- **Substitute / complement:** goods used instead of each other / used together.

### Worked examples
1. **Tea.** Which event increases the *demand* for tea? (a) pricier coffee: coffee is a substitute, so demand for tea shifts out. ✓ (b) pricier biscuits: biscuits are assumed to be a complement, so demand falls. (c) cheaper tea: movement along demand, not a shift. (d) bad harvest: supply shifts left. Answer (a). [Sample final Q9]
2. **Porto's potato balls.** A price cut or price rise is a move along the same curve. A cheaper supplier shifts supply. A rave review from an influencer shifts demand right. [Practice site M1, G5]
3. **Heat wave.** Demand shifts right. At the old price, quantity demanded exceeds quantity supplied (excess demand), the price is bid up, and quantity supplied rises along the unchanged supply curve. Result: higher P and higher Q. [TA session M1, Week 2; practice item t8]
4. **Which events raise both price and quantity of x?** Demand must shift right. A cheaper *complement* y raises demand for x. A cheaper substitute lowers it. Higher production cost shifts supply left (P up, Q down). Answer (b). [Sample final Q16]

### Exam traps
- "Cheaper tea means more demand for tea." No: more *quantity demanded*, same demand curve.
- Shifting the supply curve after a demand shock. The supply side moves *along* S.
- Forgetting that a rise in the price of a *substitute* raises demand for my good, and a rise in the price of a *complement* lowers it.
- Treating a harvest shock or input cost as a demand event. Those shift supply.

### Widget idea
**Move or shift?** A quiz widget. Inputs: pick an event from a list. Outputs: whether it is a movement along or a shift, which curve, which direction, and the effect on P and Q. Equations: only the direction table from section 8.

## ✓ Sample Test Questions

### Explanation
Three sample-final questions test Module 1: Q2 (comparative statics with both curves shifting), Q9 (change in demand vs. quantity demanded) and Q16 (which shift raises both price and quantity). They are all about *classifying the shock correctly* and drawing the right shift.

### Formulas
See the direction table in section 8. No arithmetic is required.

### Key terms
Shift vs. movement along; substitute vs. complement; normal good (income elasticity above 0).

### Worked examples
1. **Q2: both demand and supply of live-event tickets shift left.** Demand left alone: P down, Q down. Supply left alone: P up, Q down. Q falls for sure; P is pushed in opposite directions. Answer (d), not enough information. [Sample final Q2]
2. **Q9: which event raises the demand for tea?** (a) pricier coffee (substitute). [Sample final Q9]
3. **Q16: which raises both equilibrium P and Q of x?** (b) a fall in the price of complement y. [Sample final Q16]

### Exam traps
- Q2: choosing (a) or (b) because you imagine one shift is larger.
- Q9: choosing (c). A lower tea price is a movement along demand. Also note the solution treats biscuits and tea as complements only by assumption; the question does not say so.
- Q16: choosing (d). Higher cost raises price but lowers quantity.

## New: Fixed supply (a vertical supply curve)

### Explanation
Sometimes the quantity cannot change. If supply is fixed, the supply curve is a vertical line. Then a change in demand can only change the *price*, not the quantity. The class example is Bitcoin: the total is fixed at 21 million coins, so growing demand shows up only as a higher price.

### Formulas
Vertical supply: \(Q_S = \bar{Q}\) (a constant, for any price).
Equilibrium: \(Q^* = \bar{Q}\). Then \(P^*\) comes from demand: if \(Q_D = a - bP\), then \(P^* = \frac{a - \bar{Q}}{b}\).

### Key terms
- **Fixed (perfectly inelastic) supply:** the quantity supplied does not respond to price; vertical curve.

### Worked examples
1. **Limited-edition sneakers.** Exactly 10,000 pairs exist and no more will be made. A photo of a Lakers star wearing them shifts demand right. Result: the resale price rises, the quantity stays at 10,000. [Practice site M1, G7]

### Exam traps
- Answering "price and quantity both rise". That is the usual result with an upward-sloping supply, but no new pairs can appear here.
- Answering "nothing changes". More buyers are competing for the same units, so the price rises.

### Widget idea
Add a "supply is fixed" toggle to the shift simulator: inputs a fixed \(\bar{Q}\) and a demand shift; outputs the new \(P^*\) with \(Q^*\) unchanged.

## New: Revenue when the price changes

### Explanation
Revenue is price times quantity. When the price rises, you earn more per unit but sell fewer units, so revenue can go up or down. You have to compute both sides. This is the seed of the elasticity idea in Module 2.

### Formulas
$$TR = P \times Q \qquad \Delta TR = P_1 Q_1 - P_0 Q_0$$

- \(TR\): total revenue. \(P_0, Q_0\): old price and quantity. \(P_1, Q_1\): new price and quantity.

### Key terms
- **Total revenue (TR):** price times quantity sold.

### Worked examples
1. **Mobile game studio.** At $2 per download the studio sells 9,000 downloads a month: revenue \(2 \times 9{,}000 = \$18{,}000\). At $3 it sells 5,000: revenue \(3 \times 5{,}000 = \$15{,}000\). Change = \(15{,}000 - 18{,}000 = -\$3{,}000\). Revenue *falls* by $3,000 a month. [Practice site M1, G8]

### Exam traps
- Counting only one side: +$5,000 is just the extra $1 on the 5,000 still sold; +$9,000 assumes no downloads are lost; −$8,000 is just the 4,000 lost downloads at $2 each.

### Widget idea
Price slider on a table of (P, Q) pairs: show \(TR = P \times Q\) at each point and highlight the maximum. (Leads into the Module 2 elasticity calculator.)

## New: Gender pay gap and the promotion margin

### Explanation
A class discussion rather than a formula topic. The professor presents evidence on where the gender pay gap comes from. The evidence shows most of the gap arises along the **promotion margin** rather than at initial hiring. Men and women in the same position and company earn similar pay, but women are less likely to advance to higher positions. The McKinsey (2018) numbers show the "leaky pipeline": women are 48% of entry-level employees, 38% of middle managers, 22% of the C-suite and 5% of CEOs.

Other findings from the lecture: Danish administrative data show a permanent drop in women's earnings after having children (the "motherhood penalty") with no matching penalty for fathers; by year 14 men earn about 80% more than women on average in the study shown; informal socialization with bosses can help men get promoted; and pay transparency narrows the gap (Danish law for firms with more than 35 employees: about 2 percentage points; Canadian universities: about 1.2 percentage points).

### Formulas
None.

### Key terms
- **Leaky pipeline:** the share of women falls at each step up the corporate ladder.
- **Promotion margin:** the step of moving up to a higher position, where most of the gap arises.
- **Motherhood (child) penalty:** a sharp, lasting fall in women's earnings after having children, not seen for fathers.

### Worked examples
1. **McKinsey (2018).** Women's share: 48% entry-level, 38% middle managers, 22% C-suite, 5% CEOs. [In-person lecture M1; Practice site M1, G9]

### Exam traps
- Answering "hiring" or "unequal pay in the same job". The class says the gap arises mainly through promotions.

### Widget idea
None needed.

---
**Gaps and notes for this module.** The firm value formula comes from a slide image (the text extract only shows the words around it), and I read it from the rendered slide. The solved TA Office Hour 1 example (Q = 400, P = 3) is my own arithmetic from the two curves on the slide.
