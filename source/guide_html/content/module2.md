# Module 2: Demand analysis, elasticity, marginal revenue, MR = MC and estimating demand (expanded study guide content)

<!-- Heading convention: every "## " heading copies the flyer's section title, with the flyer's section number in front. Headings that start with "New:" are topics the course covers that the flyer lacks. -->
<!-- Sources: Module 2 async slides and captions, in-person Module 2 slides, live classes 10/3 and 10/17, TA Office Hours 2, 3 and 4 (slides, annotated slides, transcripts), sample final with solutions, TA practice items and the geer-ang practice site. Course materials only. -->
<!-- Convention for elasticity in this course: own-price elasticity is always negative. A positive answer for own-price elasticity is probably a mistake. -->

## 1 What elasticity measures

### Explanation
Elasticity is a measure of *sensitivity*: how much one variable reacts when another changes. The numerator is the reaction (here the percent change in quantity demanded) and the denominator is the size of the shock (the percent change in price). Because both are percents, the units cancel. The elasticity is the same whether price is in dollars, hundreds of dollars or pesos.

There are two methods, and the TA stressed that you pick between them by looking at what you are given. **Method 1** is for when you have **two data points** (an old price and quantity, and a new price and quantity). Use the base-point formula or the arc (midpoint) formula. They give close but not identical answers, and the course accepts either. **Method 2** is for when you have the **whole demand curve**, for example \(Q = a - bP\). Then use the slope times \(\frac{P}{Q}\). That slope is the number in front of \(P\).

Reading the number: a 1% price rise goes with an \(|E|\)% *decrease* in quantity demanded. Say "decrease", not "minus": the minus sign is already inside \(E\).

### Formulas
General definition:
$$E = \frac{\%\Delta Q}{\%\Delta P}$$

**Method 1, base-point** (the first point is the base):
$$E = \frac{\dfrac{Q_1 - Q_0}{Q_0}}{\dfrac{P_1 - P_0}{P_0}}$$

**Method 1, arc (midpoint)** (divide by the averages):
$$E = \frac{\dfrac{Q_1 - Q_0}{\frac{Q_0 + Q_1}{2}}}{\dfrac{P_1 - P_0}{\frac{P_0 + P_1}{2}}}$$

**Method 2, whole curve (point elasticity):**
$$E = \frac{dQ}{dP} \times \frac{P}{Q}$$

- \(Q_0, P_0\): quantity and price at the starting (base) point. \(Q_1, P_1\): quantity and price at the new point.
- \(\%\Delta Q\): percent change in quantity demanded. \(\%\Delta P\): percent change in price.
- \(\frac{dQ}{dP}\): the slope of the demand curve with **Q on the left** (Q as a function of P). For \(Q = a - bP\), it is \(-b\).
- \(\frac{P}{Q}\): the ratio of price to quantity at the point you care about.

### Key terms
- **Elasticity:** sensitivity of one variable to another, as a ratio of percent changes. Unit-free.
- **Own-price elasticity:** how much quantity demanded changes when the good's own price changes. Negative in this course.
- **Method 1 (two data points):** base-point or arc.
- **Method 2 (whole demand curve):** slope times \(\frac{P}{Q}\).
- **Base-point:** percent changes measured from the starting point. **Arc / midpoint:** percent changes measured from the average of the two points.

### Worked examples
1. **TA example, two data points (P₀, Q₀) = (2, 10) and (P₁, Q₁) = (5, 2).** These are the points handwritten on the TA's slide.
   - Base-point: \(E = \frac{\frac{2 - 10}{10}}{\frac{5 - 2}{2}} = \frac{-0.8}{1.5} \approx -0.53\).
   - Arc: \(E = \frac{\frac{2 - 10}{6}}{\frac{5 - 2}{3.5}} = \frac{-\frac{8}{6}}{\frac{3}{3.5}} = \frac{-1.333}{0.857} \approx -1.56\).
   - Same data, two methods, two different but accepted answers. [TA session M2, Week 2]
2. **Coffee shop.** At $45 it sells 1,200 units; at $30 it sells 1,800. Base-point: \(\%\Delta Q = \frac{1800 - 1200}{1200} = +50\%\); \(\%\Delta P = \frac{30 - 45}{45} = -\frac{1}{3}\). \(E = \frac{0.5}{-\frac{1}{3}} = -1.5\). Arc gives about −1.0. [TA session M2, Weeks 2 and 3]
3. **Diddy Riese.** Price up 4%, quantity sold down 10%. \(E = \frac{-10\%}{4\%} = -2.5\). A 1% price increase lowers the quantity sold by 2.5%. [Practice site M2, G1]

### Exam traps
- Putting the price change on top of the fraction (gives −0.4 instead of −2.5).
- Dropping the minus sign. The course keeps it because price and quantity move in opposite directions.
- Using Method 1 when you have a whole demand curve, or Method 2 when you only have two points.
- Using the slope of the *inverse* demand curve. Elasticity needs the slope of \(Q\) with respect to \(P\). Rearrange to \(Q = \dots\) first.
- Worrying about which Method 1 formula to use. TA: they will tell you which is preferred, or the answer choices will be close enough that either works. The TA's personal preference was base-point (only one quantity in the denominator).
- Method 2 needs a *point*: you must be given a price (or quantity) so that \(\frac{P}{Q}\) is defined.

### Widget idea
**Elasticity calculator (two modes).**
- *Two data points:* inputs \(P_0, Q_0, P_1, Q_1\). Outputs: base-point \(E\), arc \(E\), and the interpretation ("a 1% price rise leads to a \(|E|\)% decrease in quantity").
- *Whole curve:* inputs \(a\), \(b\) in \(Q = a - bP\) and a price \(P\). Outputs: \(Q = a - bP\), \(E = -b \times \frac{P}{Q}\), and elastic/inelastic/unit label.
Use the TA's numbers (2, 10) and (5, 2) as the default so the user sees −0.53 and −1.56.

## 2 Income and cross-price elasticity

### Explanation
Same idea, different shock. **Income elasticity** asks how quantity demanded reacts to a change in income. **Cross-price elasticity** asks how quantity demanded of *my* good reacts to a change in the price of *another* good.

Income elasticity above 0 means a **normal** good (income up, demand up). Above 1 it is a **luxury** (demand grows more than proportionally; the TA's example was a Chanel bag). Below 0 it is an **inferior** good (income up, demand down; ramen is the standard example, because with more income people switch to something like steak).

Cross-price elasticity above 0 means **substitutes**: when the other good gets pricier, you buy more of mine. Below 0 means **complements**: when the other good gets pricier you buy less of mine, because the two are used together. (Cookies and milk: pricier cookies mean fewer cookies and less milk.)

### Formulas
$$E_{\text{income}} = \frac{\%\Delta Q}{\%\Delta \text{income}} \qquad E_{\text{cross}} = \frac{\%\Delta Q_{\text{my good}}}{\%\Delta P_{\text{other good}}}$$

- \(\%\Delta Q\): percent change in quantity demanded of the good in question.
- \(\%\Delta\text{income}\): percent change in consumers' income.
- \(\%\Delta P_{\text{other good}}\): percent change in the *other* good's price.

Sign rules: income elasticity \(> 0\) normal, \(> 1\) luxury, \(< 0\) inferior. Cross-price elasticity \(> 0\) substitute, \(< 0\) complement.

### Key terms
- **Normal good:** income elasticity above 0. **Luxury good:** above 1. **Inferior good:** below 0.
- **Substitute:** cross-price elasticity above 0. **Complement:** below 0.

### Worked examples
1. **Rivian R3.** Income +10%, demand +20%. Income elasticity \(= \frac{20}{10} = 2\), so a luxury good. [Async lecture M2: Examples of Elasticities]
2. **Maruchan ramen.** Income +5%, quantity demanded −2%. Income elasticity \(= \frac{-2\%}{5\%} = -0.4\). Negative, so ramen is an inferior good. [Sample final Q14]
3. **Cereal.** Cross-price elasticity of Frosted Flakes with respect to Corn Flakes is 0.15. If Corn Flakes rise 10%, Frosted Flakes sales rise by \(0.15 \times 10\% = 1.5\%\). Positive, so substitutes. [Async lecture M2: Examples of Elasticities]
4. **Catalina Express.** Ferry fares +10% and Avalon hotel nights −2%. Cross-price elasticity \(= \frac{-2}{10} = -0.2\), so complements. [Practice site M2, G2]
5. **Ben & Jerry's and Häagen-Dazs** are substitutes; ice cream and ice cream cones are complements. [Async lecture M2: Examples of Elasticities]

### Exam traps
- Q14: putting the income change on top (\(5 \div 2 = 2.5\)) or dropping the minus sign. The answer is −0.4, and the negative sign is what tells you "inferior."
- Reversing the cross-price rule. Positive = substitutes. Negative = complements.
- Reading the elasticity on the wrong good. The numerator is the quantity of *my* good, the denominator is the price of the *other* good.

### Widget idea
**Classifier.** Inputs: \(\%\Delta Q\) and \(\%\Delta\text{income}\) (or \(\%\Delta P_{\text{other}}\)). Outputs: the elasticity, and the label ("inferior / normal / luxury" or "substitute / complement").

## 3 Own-price elasticity

### Explanation
Own-price elasticity measures how much quantity demanded changes when the good's *own* price changes. By the law of demand it is always **negative** in this course. A positive answer is probably wrong.

Size matters. If \(E < -1\) (for example −3.6), the percent drop in quantity is bigger than the percent rise in price: demand is **elastic** and buyers are very sensitive to price. If \(-1 < E < 0\), quantity falls by less than price rises: **inelastic**. At exactly −1, **unit elastic**. At the extremes, a horizontal demand curve is perfectly elastic (\(E = -\infty\)) and a vertical one is perfectly inelastic (\(E = 0\)).

Firms prefer inelastic demand (they can raise price without losing many buyers). Things with many alternatives and few "must-haves" tend to be elastic (perfume). Things we need with few alternatives tend to be inelastic (groceries, toilet paper). Wealthy buyers and brand loyalty make Lexus and BMW less elastic (about −3) than Ford Escort or Nissan Sentra (about −6).

### Formulas
$$E = \frac{\%\Delta Q}{\%\Delta P} \quad (\text{always} < 0)$$

- Elastic: \(E < -1\), i.e., \(|E| > 1\). Inelastic: \(-1 < E < 0\), i.e., \(|E| < 1\). Unit elastic: \(E = -1\).

To predict a quantity change from a known elasticity:
$$\%\Delta Q = E \times \%\Delta P$$

### Key terms
- **Elastic demand:** \(|E| > 1\). Quantity reacts more than price.
- **Inelastic demand:** \(|E| < 1\). Quantity reacts less than price.
- **Unit elastic:** \(E = -1\).
- **Perfectly elastic:** horizontal demand, \(E = -\infty\). **Perfectly inelastic:** vertical demand, \(E = 0\).

### Worked examples
1. **Rivian R3.** Price +11%, units sold −40%. \(E = \frac{-40}{11} = -3.636\). Very elastic. [Async lecture M2: Elasticities]
2. **Ford Escort.** \(E = -6.1\): a 1% price rise cuts quantity demanded by 6.1%. [Async lecture M2: Examples of Elasticities]
3. **Coffee shop prediction.** With \(E = -1.5\), a 10% price rise gives \(\%\Delta Q = -1.5 \times 10\% = -15\%\). [TA session M2, Week 3]
4. **Red Hot Cigars.** 1,000 units at $10; 950 units at $11. \(\%\Delta P = \frac{1}{10} = +10\%\), \(\%\Delta Q = \frac{-50}{1000} = -5\%\), \(E = \frac{-5}{10} = -0.5\): inelastic. Revenue rises from $10,000 to $10,450. [TA session M2, Week 2]

### Exam traps
- Reporting a positive elasticity.
- Mixing up "elastic" (\(|E| > 1\)) and "high slope". A steep line is not the same as inelastic everywhere, because \(E\) depends on \(\frac{P}{Q}\) too (section 4).
- Dividing in the wrong direction when predicting the quantity change. Multiply: \(\%\Delta Q = E \times \%\Delta P\).

### Widget idea
**Price-hike predictor.** Inputs: \(E\), a percent price change, starting \(P\) and \(Q\). Outputs: new \(Q\), new revenue, and a verdict (revenue up or down). See also the table in section 6.

## 4 Elasticity changes along a linear demand curve

### Explanation
A straight-line demand curve has the same slope everywhere, but its *elasticity changes at every point*, because \(E = \text{slope} \times \frac{P}{Q}\) and \(\frac{P}{Q}\) changes along the line. High on the curve (high price, low quantity) \(\frac{P}{Q}\) is large, so demand is elastic. Low on the curve, \(\frac{P}{Q}\) is small, so demand is inelastic. At the midpoint it is exactly unit elastic (\(E = -1\)).

For revenue: in the elastic upper half, a higher price lowers revenue. In the inelastic lower half, a higher price raises revenue. The price-axis intercept is the "perfectly elastic" end and the quantity-axis intercept is the "perfectly inelastic" end. (This is the math of the line only.)

Do not confuse this with the *whole-curve* extremes: a perfectly horizontal demand curve is perfectly elastic everywhere; a perfectly vertical one is perfectly inelastic everywhere.

### Formulas
For \(Q = a - bP\):
$$E(P) = -b \times \frac{P}{Q} = \frac{-bP}{a - bP}$$

- The slope is the constant \(-b\). \(P\) and \(Q\) are the price and quantity at the point.
- Unit elasticity (\(E = -1\)) at \(P = \frac{a}{2b}\) and \(Q = \frac{a}{2}\) (the midpoint; my algebra from the formula above).

### Key terms
- **Slope vs. elasticity:** the slope is constant on a line; the elasticity is slope times \(\frac{P}{Q}\) and changes along the line.
- **Midpoint of a linear demand:** the unit-elastic point.

### Worked examples
1. **TA example, \(Q = 10 - 4P\).** The slope is −4 everywhere.
   - At \(P = 2\), \(Q = 2\): \(E = -4 \times \frac{2}{2} = -4\) (elastic).
   - At \(P = 1.25\), \(Q = 5\): \(E = -4 \times \frac{1.25}{5} = -1\) (midpoint, unit elastic).
   - At \(P = 0.5\), \(Q = 8\): \(E = -4 \times \frac{0.5}{8} = -0.25\) (inelastic).
   [TA session M2, Week 2]
2. **Organic carrots.** Demand \(Q_o = 75 - 5P_o + P_c + 2I\); with \(P_c = 5\) and \(I = 10\) it is \(Q_o = 100 - 5P_o\). At \(P_o = 5\), \(Q = 75\): \(E = -5 \times \frac{5}{75} = -\frac{1}{3}\). At \(P_o = 10\), \(Q = 50\): \(E = -5 \times \frac{10}{50} = -1\). [TA session M2, Week 2]

### Exam traps
- Reporting the slope (−4 or −5) as the elasticity.
- Assuming a straight line has one elasticity.
- Remembering "steeper means more inelastic" and applying it as a whole-line statement. It compares curves at the same point; on a single line, elasticity changes with \(\frac{P}{Q}\).

### Widget idea
**Elasticity slider on a line.** Inputs: \(a\), \(b\) in \(Q = a - bP\) and a price slider. Outputs: a marker on the line, \(Q\), \(E\), the zone (elastic, unit, inelastic) and total revenue \(P \times Q\). Show the revenue curve peaking exactly where \(E = -1\).

## 5 Elasticity from a full demand curve

### Explanation
When you know the whole demand curve, use Method 2: elasticity at a point is the slope of demand times \(\frac{P}{Q}\). The catch: the slope must be the slope of \(Q\) with respect to \(P\), so \(Q\) has to be on the left. If you are handed an inverse demand \(P = \dots\), rearrange it first. Then take the number in front of \(P\) as the slope, find \(Q\) at the price you are asked about, and plug in.

The little calculus you need: the derivative of a constant is 0; of \(bX\) is \(b\); of \(cX^2\) is \(2cX\). (For a straight demand line, you can just read the coefficient.)

### Formulas
$$E = \frac{dQ}{dP} \times \frac{P}{Q}$$

For \(Q = A - B \cdot P\): \(\frac{dQ}{dP} = -B\), so
$$E = -B \times \frac{P}{Q}$$

Four steps: (1) get \(Q = \dots\) (flip the inverse demand); (2) take \(\frac{dQ}{dP}\), the coefficient of \(P\); (3) find \(Q\) at the given \(P\); (4) plug in.

Constant-elasticity demand \(Q = A \cdot P^{\varepsilon}\) has \(E = \varepsilon\) at every point (see "New: Constant-elasticity demand").

### Key terms
- **Point elasticity:** elasticity at one point of the demand curve.
- **Inverse demand:** \(P = \dots\). Good for graphs and TR/MR, but flip back to \(Q = \dots\) before computing elasticity.

### Worked examples
1. **Slides: \(P = 400 - 0.25Q\) at \(P = 200\).** Flip: \(Q = 1600 - 4P\). Slope \(\frac{dQ}{dP} = -4\). At \(P = 200\): \(Q = 1600 - 800 = 800\). \(E = -4 \times \frac{200}{800} = -1\). [Async lecture M2: Calculus Refresher and Point Elasticity]
2. **Boeing.** \(Q = 250 - \frac{P}{1{,}000{,}000}\). Slope \(= -\frac{1}{1{,}000{,}000}\). At \(P = \$140\) million, \(Q = 250 - 140 = 110\). \(E = -\frac{1}{1{,}000{,}000} \times \frac{140{,}000{,}000}{110} = -\frac{140}{110} \approx -1.27\). Elastic. [TA session M2, Week 3]
3. **Gin.** After plugging in \(P_{tonic} = 2\) and income \(Y = 0.5\), demand is \(Q = 2176.55 - 56.6P\). At \(P = 20\), \(Q = 1044.55\). \(E = -56.6 \times \frac{20}{1044.55} = -1.084\). [TA session M2, Week 4]

### Exam traps
- Using the slope of the inverse demand (e.g., −0.25 instead of −4). The warning from the TA and flyer: elasticity needs the slope of demand with Q on the left.
- Reporting the slope itself.
- Inverting the ratio (−0.79 instead of −1.27 in the Boeing example).
- Forgetting to find \(Q\) at the given price before computing \(\frac{P}{Q}\).

### Widget idea
Same elasticity calculator as section 1 (whole-curve mode), with a toggle that lets the user enter the demand as an inverse curve \(P = \alpha - \beta Q\), and shows the flip step: \(Q = \frac{\alpha}{\beta} - \frac{1}{\beta}P\) so slope \(= -\frac{1}{\beta}\).

## 6 Total revenue and elasticity

### Explanation
Total revenue is price times quantity. Raise the price and two effects fight: the *price effect* pushes revenue up (more per unit) and the *quantity effect* pushes it down (fewer units). Whichever is bigger in percent wins. Elasticity tells you which.

Elastic demand (\(|E| > 1\)): quantity falls by a bigger percent than price rises, so a price *increase* lowers revenue. Inelastic (\(|E| < 1\)): a price increase raises revenue. Unit elastic: revenue does not change. The reverse holds for price cuts.

A cheat code for small changes: \(\%\Delta TR \approx \%\Delta P + \%\Delta Q\).

### Formulas
$$TR = P \times Q \qquad \%\Delta TR \approx \%\Delta P + \%\Delta Q$$

| Demand | Price up | Price down |
|---|---|---|
| Elastic, \(E < -1\) | TR falls | TR rises |
| Unit elastic, \(E = -1\) | TR unchanged | TR unchanged |
| Inelastic, \(-1 < E < 0\) | TR rises | TR falls |

### Key terms
- **Total revenue (TR):** price times quantity.
- **Price effect / quantity effect:** the two forces behind the change in revenue.

### Worked examples
1. **Table (flyer / slides).** Start at \(P = \$10\), \(Q = 100\), \(TR = \$1{,}000\). Price rises 10% to $11:
   - \(E = -0.5\): \(Q\) falls 5% to 95, \(TR = 11 \times 95 = \$1{,}045\) (up).
   - \(E = -1\): \(Q\) falls 10% to 90, \(TR = 990\) (about the same, slightly down because the cheat code is approximate).
   - \(E = -2\): \(Q\) falls 20% to 80, \(TR = 880\) (down).
   [TA session M2, Week 3]
2. **Coffee shop.** \(P\) from 45 to 30, \(Q\) from 1,200 to 1,800. Base-point \(E = -1.5\) (elastic), so a 10% price increase cuts \(Q\) by 15% and revenue falls. The arc elasticity is −1.0, so revenue would be roughly a wash. The TA used the base-point answer. [TA session M2, Week 3]
3. **Game studio (price up, revenue down).** At $2: 9,000 downloads, revenue $18,000. At $3: 5,000 downloads, revenue $15,000. Revenue falls $3,000. [Practice site M1, G8]

### Exam traps
- Assuming a higher price always means more revenue.
- Mixing up the direction: **elastic: raise price, TR falls. Inelastic: raise price, TR rises.**
- The arc and base-point methods can put a borderline case on opposite sides (−1.5 vs −1.0). Use the method the question asks for.

### Widget idea
**Revenue vs. elasticity explorer.** Inputs: start \(P\), \(Q\), a percent price change, and \(E\). Outputs: new \(Q = Q(1 + E \times \%\Delta P)\), new \(TR\), and the sign of the change. Table version of the flyer's $10/$11 example.

## 7 Marginal revenue: the three-step method

### Explanation
Marginal revenue (MR) is the extra revenue from selling one more unit. It is the slope of the total revenue curve. This is the main piece of real math in Module 2, and it is the same recipe every time:

1. **Inverse demand:** solve the demand for \(P\) (price on the left).
2. **Total revenue:** multiply by \(Q\): \(TR = P \times Q\).
3. **Differentiate:** \(MR = \frac{dTR}{dQ}\).

The exam is open-book and all demands are linear, so only the numbers \(a\) and \(b\) change. Table (step-by-step) and calculus answers differ a little (\(\$395.75\) vs \(\$395.50\) at \(Q = 9\) in the slides), and both are accepted.

### Formulas
$$MR = \frac{dTR}{dQ} \qquad TR = P(Q) \times Q$$

For a linear inverse demand \(P = \alpha - \beta Q\):
$$TR = \alpha Q - \beta Q^2 \quad \Rightarrow \quad MR = \alpha - 2\beta Q$$

- \(\alpha\): price-axis intercept. \(\beta\): slope magnitude of the inverse demand.
- Derivative rules used: \(\frac{d}{dQ}(\text{constant}) = 0\), \(\frac{d}{dQ}(bQ) = b\), \(\frac{d}{dQ}(cQ^2) = 2cQ\).

### Key terms
- **Marginal revenue (MR):** extra revenue from one more unit; the slope of TR.
- **Three-step method:** invert demand, multiply by \(Q\), take the derivative.

### Worked examples
1. **Slides, \(Q = 1600 - 4P\).** Step 1: \(P = 400 - 0.25Q\). Step 2: \(TR = 400Q - 0.25Q^2\). Step 3: \(MR = 400 - 0.5Q\). At \(Q = 9\): \(MR = 400 - 4.5 = \$395.50\). The table method gives \(TR(9) - TR(8) = 3579.75 - 3184 = \$395.75\). [Async lecture M2: Calculating Marginal Revenue]
2. **Practice in the slides, \(Q = 10 - P\).** \(P = 10 - Q\), \(TR = 10Q - Q^2\), \(MR = 10 - 2Q\). [Async lecture M2: Calculating Marginal Revenue]
3. **TA Week 3, \(Q = 100 - 10P\).** \(P = 10 - \frac{Q}{10}\), \(TR = 10Q - \frac{Q^2}{10}\), \(MR = 10 - \frac{Q}{5}\). [TA session M2, Week 3; practice item t22]
4. **Boeing.** \(Q = 250 - \frac{P}{1{,}000{,}000}\) gives \(P = 250\text{M} - 1\text{M}\cdot Q\), \(TR = 250\text{M}\cdot Q - 1\text{M}\cdot Q^2\), \(MR = 250\text{M} - 2\text{M}\cdot Q\). At \(P = \$140\)M, \(Q = 110\), so \(MR = 250 - 220 = \$30\)M. [TA session M2, Week 3]

### Exam traps
- Skipping step 1 and differentiating the demand function, or using \(P \times Q\) with the wrong \(P\).
- Forgetting MR has *twice* the slope of inverse demand. The line \(10 - \frac{Q}{10}\) is the price, not MR.
- The derivative of \(cQ^2\) is \(2cQ\), not \(cQ\). Same mistake shows up in costs (the derivative of \(2Q^2\) is \(4Q\)).
- Reporting the price (or quantity) as MR.

### Widget idea
**MR three-step stepper.** Input: \(Q = a - bP\). Show: step 1 \(P = \frac{a}{b} - \frac{1}{b}Q\); step 2 \(TR\); step 3 \(MR = \frac{a}{b} - \frac{2}{b}Q\). Add a slider for \(Q\) that shows MR, price, TR. Check with \(a = 1600\), \(b = 4\): MR at \(Q = 9\) is 395.5.

## 8 Marginal revenue and price

### Explanation
For a price searcher, marginal revenue is *below* the price. To sell one more unit you have to cut the price, and the lower price applies to the units you were already selling. You gain on the new unit but lose on the old ones.

For linear demand, MR starts at the same intercept as the demand curve and is twice as steep. MR reaches zero exactly at the midpoint of the demand curve, where \(E = -1\). The link between MR, price and elasticity is the other way to compute it, and it only needs \(P\) and \(E\).

Special cases: perfectly elastic demand has \(MR = P\) (the price taker). Elastic: \(0 < MR < P\). Unit elastic: \(MR = 0\). Inelastic: \(MR < 0\).

### Formulas
$$MR = P \times \left(1 - \frac{1}{|E|}\right)$$

- \(P\): price at the point. \(|E|\): the *absolute value* of the own-price elasticity at that point.

For \(Q = a - bP\), i.e., \(P = \frac{a}{b} - \frac{Q}{b}\): \(MR = \frac{a}{b} - \frac{2Q}{b}\). MR hits 0 at \(Q = \frac{a}{2}\), the midpoint.

Run it backwards to get elasticity from a price and an MR (TA Week 3 slide, "use 2"):
$$E = -\frac{P}{P - MR}$$

### Key terms
- **Price searcher:** a firm whose price changes when it changes quantity (downward-sloping demand), so \(MR < P\).
- **Price taker:** a firm that faces a flat demand at the market price, so \(MR = P\).

### Worked examples
1. **Why MR < P.** Going from \(Q = 1\) to \(Q = 2\) means cutting the price from $80 to $60. You gain $60 on the new unit but lose $20 on the first one: \(MR = 60 - 20 = \$40 < \$80\). [Async lecture M2: Marginal Revenue and Price]
2. **\(P = 200 - Q\).** \(MR = 200 - 2Q\): same intercept, double the slope. [Async lecture M2: Marginal Revenue and Price]
3. **Universal Studios ticket.** \(P = \$150\), \(E = -5\). \(MR = 150 \times (1 - \frac{1}{5}) = 150 \times 0.8 = \$120\). [Practice site M2, G3]
4. **Electricity.** \(P = 50 - 0.5Q\) (cents). At \(P = 30\): \(Q = 40\). \(MR = 50 - Q = 50 - 40 = 10\) cents. [TA session M2, Week 3; practice item t23]
5. **Boeing, elasticity back out of MR.** \(P = 140\), \(MR = 30\): \(E = -\frac{140}{140 - 30} = -\frac{14}{11} \approx -1.27\), the same answer as the direct calculation. [TA session M2, Week 3, PS1 Q2]

### Exam traps
- **Forgetting the absolute value in \(MR = P(1 - \frac{1}{|E|})\)** (TA: the common slip). With a negative \(E\) you get a wrong answer.
- Reporting \(\$30\) in the Universal example (that is \(P \times \frac{1}{|E|}\), the part you subtract) or \(\$180\) (added instead of subtracted).
- Setting \(MR = P\) for a firm that faces downward-sloping demand.
- Halving the slope instead of doubling it (gives 40 instead of 10 in the electricity example).
- Two routes for the same MR (elasticity formula and calculus) can differ by rounding. Boeing: the calculus gives $30M; the elasticity route with a rounded \(E = -1.27\) gives about $29.8M. Both get full credit (TA Week 3).

### Widget idea
**MR / price / elasticity triangle.** Inputs: any two of price, quantity on a linear demand. Outputs: \(E\), MR by formula and MR by calculus, with the two MR values side by side to show they match.

## 9 Profit maximization: MR = MC

### Explanation
Profit is total revenue minus total cost. Think at the margin: if the next unit brings in more revenue than it costs (\(MR > MC\)), make more. If it brings in less (\(MR < MC\)), make less. Profit is highest where they are equal. The slides call this "the bread and butter of this course."

At the profit peak, total revenue and total cost have the *same slope*. Use calculus: \(\frac{d(\text{Profit})}{dQ} = MR - MC = 0\).

You usually have to go one step further: once you find \(Q^*\) from \(MR = MC\), go back to the demand curve to read the **price**. MC is the cost of the last unit, not the price you charge.

### Formulas
$$\text{Profit} = TR - TC \qquad \frac{d(\text{Profit})}{dQ} = MR - MC = 0 \;\Rightarrow\; MR = MC$$

- \(MC = \frac{dTC}{dQ}\). Then price from inverse demand at \(Q^*\): \(P^* = P(Q^*)\).
- If \(MR > MC\): raise \(Q\) (lower the price). If \(MR < MC\): cut \(Q\) (raise the price).

### Key terms
- **Profit:** total revenue minus total cost.
- **MR = MC rule:** the quantity that maximizes profit.
- **Profit-maximizing price:** the price on the demand curve at the quantity where \(MR = MC\).

### Worked examples
1. **Slides.** At \(Q = 10\): \(TR = \$325\), \(TC = \$175\), profit \(= \$150\), the peak. [Async lecture M2: Profit Maximization]
2. **AI startup.** \(TR = 50Q - 0.5Q^2\), \(TC = 100 + 2Q^2\). \(MR = 50 - Q\), \(MC = 4Q\). Set \(50 - Q = 4Q\), so \(Q = 10\). Check: profit at 10 is \(450 - 300 = 150\); at 5 and 15 it is 87.5; at 20 it is −100. [Sample final Q15]
3. **Sprinkles Cupcakes.** \(Q = 9099.533 - 1022.37P\); price is $6; \(MC = \$2\). \(Q = 9099.533 - 1022.37(6) = 2{,}965.313\). Inverse: \(P = 8.9004 - 0.000978Q\), so \(MR = 8.9004 - 0.001956Q \approx \$3.10\) at that \(Q\). \(MR = 3.10 > MC = 2\), so lower the price and sell more. Cross-check: \(E = -1022.37 \times \frac{6}{2965.3} \approx -2.07\) and \(6 \times (1 - \frac{1}{2.07}) \approx \$3.10\). [Sample final Q22]
4. **Amoeba Music.** \(P = \$35\), \(MR = \$21\), \(MC = \$26\). \(MR < MC\), so sell fewer: raise the price. The price being above MC does not settle it. [Practice site M2, G4]
5. **Gin.** Inverse demand \(P = 38.455 - \frac{Q}{56.6}\), so \(MR = 38.455 - \frac{Q}{28.3}\). \(MC = \$5\): \(38.455 - \frac{Q}{28.3} = 5\), \(Q = 946.78\). \(P = 38.455 - \frac{946.78}{56.6} = \$21.73\). [TA session M2, Week 4]

### Exam traps
- Q22 trap: price ($6) above cost ($2) means "profitable, leave it." The test is **MR vs. MC**, not P vs. MC.
- Differentiating \(2Q^2\) as \(2Q\) instead of \(4Q\).
- Stopping at \(Q^*\) without going back to demand for the price (or giving MC as the price).
- No cost information, no profit-max answer. Elastic demand only tells you MR is positive. See the pie shop (\(E = -2.99\), \(MR \approx \$4.80\), no cost data): cannot be determined. [TA session M2, Week 4; practice item t35]

### Widget idea
**MR = MC finder.** Inputs: linear demand \(Q = a - bP\) and a cost function \(TC = F + cQ + dQ^2\) (or constant MC). Outputs: \(MR\), \(MC\), \(Q^*\), \(P^*\), profit, plus a chart with MR, MC, demand and a marker at \(Q^*\). Equations: \(P = \frac{a}{b} - \frac{Q}{b}\), \(MR = \frac{a}{b} - \frac{2Q}{b}\), \(MC = c + 2dQ\), solve \(MR = MC\).

## 10 Markup rule (Ramsey pricing)

### Explanation
Combine \(MR = MC\) with \(MR = P(1 - \frac{1}{|E|})\) and solve for the price. You get the markup rule: price equals marginal cost divided by one minus one over the absolute value of elasticity. It assumes \(|E| > 1\), which is where MR is positive.

What it says: a higher marginal cost means a higher price. A more price-elastic customer base (higher \(|E|\)) means a *lower* markup. If MC and \(E\) are constant, you can just plug in. A demand with the same elasticity at every point is called **iso-elastic** ("equal elasticity"). A linear demand curve has a different \(E\) at each point.

### Formulas
$$P^* = \frac{MC}{1 - \dfrac{1}{|E|}}$$

- \(MC\): marginal cost. \(|E|\): absolute value of own-price elasticity (greater than 1).
- Derivation: \(MR = P(1 - \frac{1}{|E|}) = MC\), then divide by \(\left(1 - \frac{1}{|E|}\right)\).

Same rule, rearranged as the **"markup as a share of price" form** (the course just calls it the markup rule): the markup as a share of the price equals one over the elasticity:
$$\frac{P - MC}{P} = \frac{1}{|E|}$$

(TA Week 3 slide: "set \(MR = MC\) \(\Rightarrow\) \(\frac{P - MC}{P} = -\frac{1}{E_D}\)".) **Two sign conventions, one rule:** the professor's slides write the formula with \(|E|\); the lecture notes write \(P = \frac{MC}{1 + \frac{1}{E_D}}\) with the signed (negative) \(E_D\). They are the same thing.

### Key terms
- **Markup:** how far the price sits above marginal cost.
- **Ramsey pricing:** the course's name for this inverse-elasticity markup rule.
- **Iso-elastic demand:** the same elasticity at every point.

### Worked examples
1. **Slides.** \(MC = \$10\), \(E = -2\). \(P = \frac{10}{1 - \frac{1}{2}} = \frac{10}{0.5} = \$20\). [Async lecture M2: Marginal Revenue and Demand Elasticity]
2. **BMW.** Price $36,000, \(MC = \$20{,}000\). U.S.: \(E = -2\), \(MR = 36{,}000 \times \frac{1}{2} = \$18{,}000 < MC\), so raise the price. Germany: \(E = -3\), \(MR = 36{,}000 \times \frac{2}{3} = \$24{,}000 > MC\), so lower the price. With constant elasticity, optimal prices are \(\frac{20{,}000}{0.5} = \$40{,}000\) in the U.S. and \(\frac{20{,}000}{\frac{2}{3}} = \$30{,}000\) in Germany. [In-person lecture M2; TA session M2, Week 3]
3. **Gin check.** At the profit-maximizing point the elasticity is about −1.30 and \(\frac{5}{1 - \frac{1}{1.299}} = \$21.73\), matching the \(MR = MC\) answer. [TA session M2, Week 4]
4. **iPhone (Module 3 link).** \(P = \$1{,}100\), \(MC = \$500\): \(1100\left(1 - \frac{1}{E_d}\right) = 500\) gives \(E_d = 1.83\). [In-person lecture M3]

### Exam traps
- Using \(E\) with its minus sign inside the formula. Use \(|E|\).
- Applying the rule when \(|E| \le 1\). Then MR is zero or negative and \(MR = MC\) cannot hold (it needs \(MC \ge 0\)). This is why Q24's answer is "in the elastic region."
- Forgetting that a lower \(|E|\) (less elastic buyers) means a *higher* price.

### Widget idea
**Markup calculator.** Inputs: \(MC\) and \(|E|\) (or \(E\) for two markets). Outputs: \(P^*\), the markup \(P^* - MC\), and a comparison across two markets (U.S. vs. Germany). Equation: \(P^* = \frac{MC}{1 - \frac{1}{|E|}}\).

## 11 Estimating demand with linear regression

### Explanation
Real firms are not handed a demand curve. They have data on past prices and quantities. Ordinary least squares (OLS) finds the straight line that makes the sum of squared errors smallest. The line is \(Q = a + bP\), with quantity on the y-axis (dependent variable) and price on the x-axis (independent variable). The estimated slope \(b\) is what you use for the slope in Method 2 elasticity.

For the exam: TA and professor say you will *interpret* regression output rather than run it. (In the live class: "I won't expect you to use Microsoft Excel"; you will be given the output.) Typical multi-step: predict \(Q\) from the equation, then compute \(E\), then MR, maybe TR.

### Formulas
$$Q = a + bP \qquad E = b \times \frac{P}{Q}$$

- \(a\): intercept. \(b\): estimated price coefficient (negative for demand). \(Q\) here is the predicted quantity at price \(P\).
- OLS: choose \(a\) and \(b\) to minimize \(\sum (\text{error})^2\).

### Key terms
- **OLS (ordinary least squares):** fits the line with the smallest sum of squared errors.
- **Dependent variable:** \(Q\), what you try to explain. **Independent variable:** \(P\), what you use to explain it.
- **Error (residual):** the gap between a data point and the fitted line.

### Worked examples
1. **Airline route.** Estimated \(Q = 478.55 - 1.63P\). At \(P = \$230\): \(Q = 478.55 - 1.63(230) = 103.65\) seats. Point elasticity \(= -1.63 \times \frac{230}{103.65} = -3.617\). [Async lecture M2: Linear Regression, The Basics]
2. **Excel path** (for reference only): Analysis ToolPak, then Data, then Data Analysis, then Regression. Y range = quantity, X range = price. [Async lecture M2: Linear Regression in MS Excel]

### Exam traps
- Treating the regression slope as an elasticity. It is a slope in units of Q per dollar. Convert with \(\frac{P}{Q}\).
- Plugging the wrong price into \(\frac{P}{Q}\) (use the price you are asked about and the \(Q\) predicted at *that* price).

### Widget idea
**Regression-to-elasticity.** Inputs: intercept \(a\), price coefficient \(b\), and a price slider. Outputs: \(Q = a + bP\), \(E = b \times \frac{P}{Q}\), MR (via the three steps), and a note of elastic or inelastic. Default \(a = 478.55\), \(b = -1.63\), \(P = 230\).

## 12 Reading regression output

### Explanation
Most of the exam work is *reading* a regression table. The coefficient template: "If \(X\) rises by one unit, \(Q\) rises or falls by [coefficient] units, **holding the other variables constant**." The sign gives the direction. Always say "holding the other variables constant," and watch the units (income in the airline example is in thousands of dollars).

The **intercept** is \(Q\) when all variables are zero. It usually has no meaningful interpretation, but say so. **t-stat:** if \(|t| > 2\) (same test as p-value \(< 0.05\)), the coefficient is statistically significant. **R²:** the percent of the variation in the dependent variable explained by the model (airline: 0.58, so 58%).

A multivariate demand includes other drivers (competitor's price, income). A positive coefficient on a competitor's price means substitute; a negative one on a complement's price (like tonic for gin) means complements.

### Formulas
$$Q = a + b_1 P + b_2 P_{\text{comp}} + b_3 \,\text{Income} + \dots$$

- Each \(b_i\): the change in \(Q\) from a one-unit rise in that variable, holding the others fixed.
- Significance rule of thumb: \(|t| > 2\).
- \(R^2\): fraction of the variation in \(Q\) explained.

### Key terms
- **Coefficient:** the estimated effect of a one-unit change in a variable on \(Q\).
- **Intercept:** \(Q\) when all independent variables are zero.
- **t-stat / p-value:** significance test. \(|t| > 2\) or \(p < 0.05\) means significant.
- **R²:** percent of variation in \(Q\) explained by the model.
- **Holding the other variables constant:** the phrase the TA wants in every interpretation.

### Worked examples
1. **Multivariate airline demand.** Own price +$1: −2.124 seats. Competitor price +$1: +1.035 seats. Income +$1,000: +3.089 seats. At \(P = 230\), competitor \(= 200\), income \(= 110\): \(Q = 87.154\). The price coefficient has \(t = 4.45\) (above 2), so it is significant. \(R^2 = 0.58\) means 58% of the variation is explained. [Async lecture M2: Linear Regression, Interpreting Regression Output]
2. **Gin.** \(Q_{gin} = 2202 - 56.6P_{gin} - 23.3P_{tonic} + 42.3Y\).
   - Price coefficient: if the price of gin rises by $1, we expect sales to fall by 56.6, holding the price of tonic and income constant.
   - Tonic coefficient negative: gin and tonic are complements.
   - \(R^2 = 0.8542\): the model explains about 85% of the variation in the quantity of gin sold.
   - Predict at \(P_{gin} = 20\), \(P_{tonic} = 2\), \(Y = 0.5\): \(2202 - 1132 - 46.6 + 21.15 = 1{,}044.55\).
   [TA session M2, Week 4]
3. **Aquarium of the Pacific.** Intercept 6,000, price coefficient −50: if the price rises by $1, expected sales fall by 50 tickets per day. [Practice site M2, G8]
4. **Sprinkles Cupcakes** price coefficient −1022.37, \(t = -15.78\) (very significant). [Sample final Q22]

### Exam traps
- Reading a coefficient as a percent or as an elasticity.
- Forgetting "holding the other variables constant."
- Interpreting the intercept as meaningful. State the value and say it has no meaningful interpretation.
- Attaching R² to one variable. It describes the whole model.
- Missing the units: an income coefficient per $1,000 is per thousand dollars.
- Sign confusion: positive cross-price coefficient = substitute; negative = complement.

### Widget idea
**Regression output reader.** Inputs: a table of coefficients (with names and units) plus values for each variable. Outputs: the predicted \(Q\), a sentence for each coefficient using the template ("If X rises by 1 unit, Q changes by b units, holding the other variables constant"), and a significance flag from \(|t| > 2\).

## 13 Three ways to learn demand

### Explanation
There are three ways to learn what the demand curve looks like. **Regression** on past prices and quantities uses data the firm already has, but correlation is not causation. **A/B testing** (randomizing prices) is the most reliable ("gold standard"), because random assignment makes the price effect causal; it needs scale, infrastructure, and customers who tolerate seeing different prices. Uber's "XP Engine" runs many experiments. **Surveys** (ask willingness to pay) are cheap, fast and work for products that do not exist yet, but people say one thing and do another.

Survey rule: ask for the *maximum* a person would pay. Never buy = $0. Pay up to $5 but not $5.01 = $5. Aggregate the answers into a demand curve, then use the marginal cost to find the best price (the in-person slide words it as: "Given a marginal cost, we can use the survey data to find the revenue-maximizing price").

### Formulas
There are no new formulas. The survey method builds the demand staircase from stated WTP (see Module 1, section 5), then applies \(MR = MC\).

### Key terms
- **A/B test:** randomly assign different prices to different customers and compare outcomes.
- **Randomization:** what makes the price effect causal.
- **Survey / stated WTP:** asking the maximum price a person would pay.
- **Natural experiment:** a quasi-random event used when you cannot randomize (see section 14).

### Worked examples
1. **Squatty Potty.** Sharp price swings on CamelCamelCamel are direct evidence the seller was running price experiments. [In-person lecture M2; live class 10/17]
2. **Petersen Automotive Museum.** Each website visitor is randomly shown $32 or $28. Because chance decides who sees which price, differences in the buying share are caused by the price. That is why an A/B test is the most reliable. [Practice site M2, G10]
3. **Survey rule.** Never buy = $0; up to $5 but not $5.01 = $5. [In-person lecture M2]

### Exam traps
- "More data" is not why experiments are reliable; the randomization is.
- Surveys describe what people *say*. Experiments describe what they *do*.
- A/B tests can upset customers who learn others paid less. That is a downside.

### Widget idea
**Survey-to-demand builder.** Inputs: a list of maximum WTP answers and an MC. Outputs: the demand staircase, revenue at each price, profit at each price, and the best price. Equation: for each price \(p\), \(Q(p) = \#\{\text{WTP} \ge p\}\), profit \(= (p - MC) \times Q(p)\).

## 14 Correlation is not causation

### Explanation
A price-quantity correlation could reflect the demand slope, the supply slope, or a mix. Prices and quantities in your data are *equilibrium points*. Which curve the dots trace depends on which curve moved.

If **supply moves and demand stays fixed**, the dots trace the demand curve (good). If **demand moves and supply stays fixed**, the dots trace the supply curve (wrong curve). If **both move**, you get a biased mix. In the real world both usually move.

Fixing this takes randomization or "natural experiments" and instrumental variables (the BLP model was mentioned). The wine example: drinkers may be healthier because they are wealthier, or healthy people drink more wine (reverse causation).

### Formulas
None. This is a logic section.

### Key terms
- **Correlation vs. causation:** two things moving together does not mean one causes the other.
- **Reverse causation:** the effect causes the "cause."
- **Instrumental variables / natural experiments:** methods to isolate causal effects without a randomized test.

### Worked examples
1. **Gasoline in Los Angeles County.** Demand stayed fixed, refinery outages shifted supply. Every equilibrium lies on the same demand curve, so the fitted line traces demand. [Practice site M2, G9]
2. **Wine.** Healthier drinkers could be wealthier (omitted cause) or healthy people could drink more wine (reverse causation). [Live class 10/17]

### Exam traps
- Assuming a regression of \(Q\) on \(P\) always gives *demand*. It gives demand only if the demand curve was the one that stayed put.
- Choosing marginal revenue as a curve a regression recovers. MR plays no role; the data are market prices and quantities.

### Widget idea
**Which curve do the dots trace?** Toggle: "supply shifts", "demand shifts", "both shift". Plot equilibrium dots and the fitted line. Teaching message for each case.

## 15 Opportunity cost and relevant costs

### Explanation
**Opportunity cost** is what you give up: the value of the next best alternative. It is often *implicit*, meaning it never shows up on the accounting books. **Accounting profit** (revenue minus explicit costs) is useful for taxes and a firm's net worth. **Economic profit** (accounting profit minus the opportunity cost) is what you use to decide whether to invest or open a store.

The **principle of relevant costs**: a cost that is the same under every option cancels out and should be ignored (fixed or sunk costs). Only costs that *differ across your options* matter.

### Formulas
$$\text{Accounting profit} = \text{Revenue} - \text{Costs (explicit)}$$
$$\text{Economic profit} = \text{Revenue} - \text{Costs} - \text{Opportunity cost}$$

- Opportunity cost: the value of the next best alternative (e.g., the salary you give up).

### Key terms
- **Opportunity cost:** the value of the next best alternative.
- **Accounting profit vs. economic profit:** the latter also subtracts opportunity cost.
- **Relevant cost:** a cost that changes across the options. **Irrelevant:** same under every option.

### Worked examples
1. **Cindy's startup ("Uber for therapists").** Revenue $300,000, costs $200,000, so accounting profit $100,000. She gives up a $150,000 job. Economic profit \(= 100{,}000 - 150{,}000 = -\$50{,}000\). [In-person lecture M2]
2. **Priya's vintage shop.** Revenue $500,000, costs $380,000, salary given up $90,000. Accounting profit \(= \$120{,}000\). Economic profit \(= 120{,}000 - 90{,}000 = \$30{,}000\). [Practice site M2, G5]
3. **MBA.** Tuition is only paid if you enroll, so it is relevant. Living expenses are paid either way, so irrelevant. The missing cost is the forgone salary, usually far above tuition. [In-person lecture M2]
4. **Concert venue.** The band's $200,000 fee is the same at the Hollywood Bowl and the Greek Theatre, so ignore it. Venue rental, seats and ticket price differ, so those matter. [Practice site M2, G6]

### Exam traps
- Quoting the opportunity cost ($90,000) or the accounting profit ($120,000) as the economic profit.
- Adding the forgone salary instead of subtracting it.
- Counting a big but common cost (the band fee) just because it is a large number.

### Widget idea
**Profit comparer.** Inputs: revenue, explicit costs, and a forgone salary. Outputs: accounting profit, economic profit, and a "go / no-go" label.

## ★ TA takeaways for Module 2

### Explanation
A short checklist from TA Office Hours Weeks 2, 3 and 4.

- **Week 2, elasticity.** Two data points: Method 1 (base-point or arc). Whole demand curve: Method 2, slope times \(\frac{P}{Q}\). A 1% price rise cuts \(Q\) by \(|E|\)%; say "decrease", not "minus". Own-price \(E\) is always negative. Rearrange inverse demand to \(Q = \dots\) before reading the slope.
- **Week 3, revenue and MR.** Elastic: raise price, TR falls. Inelastic: raise price, TR rises. Use \(MR = P\left(1 - \frac{1}{|E|}\right)\) with the absolute value; forgetting the sign is the common slip. The three-step method is the only serious math (derivatives of constants, linear and quadratic terms). MR from elasticity (about $29.8M) or calculus ($30M): both get full credit.
- **Week 4, regression.** You will interpret regression output on the exam, probably not run it. Expect multi-step: predict \(Q\), then \(E\), then MR, maybe TR. Always say "holding the other variables constant". Comment on significance. Intercept: state the value and say it has no meaningful interpretation.

### Formulas
$$E = \frac{\%\Delta Q}{\%\Delta P} \qquad E = \frac{dQ}{dP}\times\frac{P}{Q} \qquad MR = P\left(1 - \frac{1}{|E|}\right) \qquad MR = \frac{dTR}{dQ}$$

### Key terms
See sections 1, 5, 7, 8 and 12.

### Worked examples
**One full multi-step chain (gin, TA Week 4).** \(Q_{gin} = 2202 - 56.6P_{gin} - 23.3P_{tonic} + 42.3Y\), \(P_{tonic} = 2\), \(Y = 0.5\), \(P_{gin} = 20\):
1. Predict \(Q = 2202 - 1132 - 46.6 + 21.15 = 1{,}044.55\).
2. Elasticity: \(E = -56.6 \times \frac{20}{1044.55} = -1.084\) (elastic).
3. MR: inverse \(P = 38.455 - \frac{Q}{56.6}\), so \(MR = 38.455 - \frac{Q}{28.3}\). At \(Q = 1044.55\): \(MR = 38.455 - 36.91 = \$1.55\). Cross-check: \(20\left(1 - \frac{1}{1.084}\right) = \$1.55\).
4. Revenue-maximizing price (\(MR = 0\)): \(Q = 1088.28\), \(P = \$19.23\).
5. Profit-maximizing price with \(MC = \$5\): \(Q = 946.78\), \(P = \$21.73\).
[TA session M2, Week 4]

### Exam traps
Everything in the section 1, 8, 9, 12 trap lists.

## ✓ Sample Test Questions

### Explanation
Four sample-final questions test Module 2: Q14 (income elasticity), Q15 (MR = MC from TR and TC functions), Q22 (regression output, MR vs. MC) and Q24 (where a price searcher sets its price).

### Formulas
$$E_{\text{income}} = \frac{\%\Delta Q}{\%\Delta\text{income}} \qquad MR = \frac{dTR}{dQ} \qquad MC = \frac{dTC}{dQ} \qquad MR = P\left(1 - \frac{1}{|E|}\right)$$

### Key terms
Income elasticity; inferior good; price searcher; elastic region.

### Worked examples
1. **Q14.** \(\frac{-2\%}{5\%} = -0.4\), answer (b). Negative, so ramen is an inferior good. [Sample final Q14]
2. **Q15.** \(MR = 50 - Q\), \(MC = 4Q\), \(Q = 10\), answer (b). [Sample final Q15]
3. **Q22.** \(Q \approx 2{,}965\), \(MR \approx \$3.10 > MC = \$2\), answer (b): lower the price. [Sample final Q22]
4. **Q24.** MC is never negative, so \(MR = MC\) needs \(MR \ge 0\). MR is non-negative only in the elastic region, answer (a). [Sample final Q24]

### Exam traps
- Q14: 2.5 (flipped) or 0.4 (dropped sign).
- Q15: differentiating \(2Q^2\) as \(2Q\).
- Q22: "price is above cost, leave it." The test is MR vs. MC. Also invert the regression (it has \(Q\) on the left) before building TR.
- Q24: choosing "price equals marginal cost" (a price taker's rule) or "MR equals average cost."

## New: Break-even quantity

### Explanation
Break-even is the quantity where profit is zero: the per-unit contribution (price minus variable cost) has paid off the fixed cost. Compare it with the quantity you can actually sell at that price. A price above variable cost is necessary but not enough: you also need enough volume to cover the fixed cost.

### Formulas
$$Q_{BE} = \frac{FC}{P - AVC} \qquad \text{Profit} = (P - AVC) \times Q - FC$$

- \(FC\): fixed cost. \(AVC\): average variable cost per unit. \(P - AVC\): contribution per unit.

### Key terms
- **Contribution per unit:** price minus variable cost per unit.
- **Break-even quantity:** where profit is zero.

### Worked examples
1. **Boeing new aircraft.** Fixed cost $6 billion, average variable cost $100 million, price $140 million. Contribution = \(140 - 100 = \$40\) million. \(Q_{BE} = \frac{6{,}000}{40} = 150\) aircraft. At \(P = \$140\)M, demand is only 110 aircraft, below 150, so Boeing loses money: \(110 \times 40 - 6{,}000 = -\$1{,}600\) million (about $1.6 billion; the loss figure was derived from the setup, not stated in the session). [TA session M2, Week 2]

### Exam traps
- Dividing the fixed cost by the price (43) or by the variable cost (60) instead of by the contribution per unit.
- Stopping at "price is above variable cost." Check the volume against break-even too.

### Widget idea
**Break-even chart.** Inputs: \(FC\), \(AVC\), \(P\), and demand at that price. Outputs: \(Q_{BE}\), profit at the demand quantity, and a chart of revenue vs. total cost.

## New: Revenue-maximizing price vs. profit-maximizing price

### Explanation
Two different questions, two different conditions. To maximize **revenue**, set \(MR = 0\) (the midpoint of a linear demand, where \(E = -1\)). To maximize **profit**, set \(MR = MC\). If MC is positive, the profit-maximizing price is *higher* than the revenue-maximizing price, and it sits in the elastic region.

When no cost is given, the only thing you can maximize is revenue. When costs are given, use MR = MC.

### Formulas
$$\text{Max revenue: } MR = 0 \;\Rightarrow\; E = -1 \qquad \text{Max profit: } MR = MC$$

### Key terms
- **Revenue-maximizing price:** the price where MR = 0 (unit elasticity).
- **Profit-maximizing price:** the price at the quantity where MR = MC.

### Worked examples
1. **Electricity (cents).** \(P = 50 - 0.5Q\). \(MR = 50 - Q = 0\), so \(Q = 50\) and \(P = 50 - 25 = 25\) cents. \(E = -2 \times \frac{25}{50} = -1\). [TA session M2, Week 3]
2. **Gin.** \(MR = 0\) gives \(P = \$19.23\) (with \(E = -1\)). With \(MC = \$5\), profit maximization gives the higher price \(\$21.73\). The $20 current price is neither. [TA session M2, Week 4]

### Exam traps
- Using \(MR = MC\) when no cost is given (use \(MR = 0\) to maximize revenue).
- Giving the $21.73 (profit-max) answer when the question asks for revenue-max, or the reverse.

### Widget idea
Add a "revenue vs. profit" toggle to the MR = MC finder: show both optimum points on the same chart, and note that \(P_{\text{profit}} > P_{\text{revenue}}\) when \(MC > 0\).

## New: Choke price and demand with several variables

### Explanation
A demand function can depend on more than the own price: other goods' prices and income. To draw the demand curve for one good, *hold the other variables fixed at their given values*, plug them in, and you get a normal line in \(P\) and \(Q\). The **choke price** is the price at which quantity demanded is zero, the height of the demand curve on the price axis.

Changing a variable that is not the own price (like a substitute's price) shifts the whole curve: a change in demand. The cross-price elasticity is then (change in \(Q\) per unit of the other price) times (the other price divided by \(Q\)).

### Formulas
$$P_{\text{choke}}: \; Q(P) = 0 \qquad E_{\text{cross}} = \frac{\partial Q}{\partial P_{\text{other}}} \times \frac{P_{\text{other}}}{Q}$$

### Key terms
- **Choke price:** the price at which quantity demanded is zero.
- **Holding other variables fixed:** plug their given values in before you read the curve.

### Worked examples
Demand for organic carrots: \(Q_o = 75 - 5P_o + P_c + 2I\), with \(P_c = 5\) and \(I = 10\).
1. Plug in: \(Q_o = 75 - 5P_o + 5 + 20 = 100 - 5P_o\). Inverse: \(P_o = 20 - 0.2Q_o\). Choke price = $20 (not 100: 100 is the *quantity* at \(P = 0\)).
2. Quantities: at \(P_o = 5\), \(Q = 75\); at \(P_o = 10\), \(Q = 50\).
3. If \(P_c\) rises from 5 to 10 with \(P_o = 10\), \(I = 10\): \(Q\) goes from 50 to 55. Cross-price elasticity at the start \(= 1 \times \frac{5}{50} = +0.1\). Positive: substitutes. It is a change in demand, not a change in quantity demanded.
[TA session M2, Week 2]

### Exam traps
- Reading the quantity intercept (100) as the choke price.
- Dropping the \(P_c\) and \(I\) terms instead of holding them at their given values (gives 50 and 25).
- Calling the \(P_c\) change a "change in quantity demanded." Only the good's own price does that.

### Widget idea
**Multi-variable demand slicer.** Inputs: coefficients, plus values for the other variables. Outputs: the resulting 2-variable demand line, the choke price, the quantities at any price, and the effect of changing a non-price variable (the curve shifts).

## New: Constant-elasticity (iso-elastic) demand

### Explanation
Some demand curves have the *same elasticity at every point*. Unlike a straight line, they are curves of the form \(Q = A \cdot P^{\varepsilon}\), and the elasticity is the exponent \(\varepsilon\). The classic case is \(Q = \frac{10}{P}\), which has \(E = -1\) everywhere (unit elastic). The markup rule is cleanest here because \(E\) does not change with price.

### Formulas
$$Q = A \cdot P^{\varepsilon} \;\Rightarrow\; E = \varepsilon \text{ at every point}$$

### Key terms
- **Iso-elastic / constant-elasticity demand:** same \(E\) at every point.

### Worked examples
1. \(Q = \frac{10}{P} = 10P^{-1}\), so \(E = -1\) everywhere (unit elastic). [TA session M2, Week 2; practice item t16]
2. **BMW** (section 10): with constant elasticity, optimal prices are $40,000 (\(E = -2\)) and $30,000 (\(E = -3\)). [In-person lecture M2; TA session M2, Week 3]

Extra from the TA's annotated Week 2 slides: constant-elasticity demand is liked because "one number describes the whole curve" and, in a log-log regression (regress \(\ln Q\) on \(\ln P\)), the coefficient *is* the elasticity. The slide also says that in this class we default to linear demand and compute \(E\) point by point.

### Exam traps
- Expecting elasticity to change along the curve as on a straight line.
- Taking the "slope" of \(\frac{10}{P}\) and treating it as \(E\).

### Widget idea
None needed. (Optionally add a curve-type toggle to the elasticity slider.)

## New: Why elasticity matters for policy (inelastic demand)

### Explanation
The slide-based class example: some policy makers say the government should *buy* illegal drugs like cocaine to push the price up and reduce consumption. Government purchases act as extra demand and push the price up. But demand for addictive goods is very inelastic (almost vertical). A price rise barely changes the quantity bought by users, so consumption hardly falls. The effect on quantity depends on elasticity, not on the price change alone.

### Formulas
$$\%\Delta Q = E \times \%\Delta P$$ with a small \(|E|\), a big \(\%\Delta P\) gives a small \(\%\Delta Q\).

### Key terms
- **Almost vertical demand:** very inelastic, so quantity barely responds to price.

### Worked examples
No numbers in the materials (the slide gives notes only). The conclusion follows its points: extra demand raises the price; inelastic demand means the quantity users buy barely changes. [TA session M2, Week 2; practice item t14]

### Exam traps
- Assuming a higher price automatically cuts quantity by a lot.

### Widget idea
None needed.

---
**Gaps and notes for this module.**
- The TA's transcript says the price labels on the base-point example were garbled. I checked the TA's annotated slide, where the handwriting shows (P₀, Q₀), (P₁, Q₁) = (2, 10), (5, 2) and \(E_D = \frac{\frac{2-10}{10}}{\frac{5-2}{2}}\). So base-point ≈ −0.53 and arc ≈ −1.56 are confirmed.
- No quantitative example was found in the materials for the "drug purchase" policy example.
- The statement "midpoint at \(P = \frac{a}{2b}\)" is my own algebra from the formula \(E = \frac{-bP}{a - bP}\), consistent with the TA's \(Q = 10 - 4P\) example (midpoint \(P = 1.25\)).
