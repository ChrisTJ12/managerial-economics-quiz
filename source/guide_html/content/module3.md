# Module 3: Complex pricing, auctions and costs (expanded study guide content)

<!-- Heading convention: every "## " heading copies the flyer's section title, with the flyer's section number in front. Headings that start with "New:" are topics the course covers that the flyer lacks. -->
<!-- Sources: Module 3 async slides and captions, in-person lectures (including the Oct 31 live class), TA Office Hours 5 and 6 (slides, transcripts), sample final with solutions, TA practice items and the geer-ang practice site. Course materials only. -->

## 1 Simple vs. complex pricing

### Explanation
**Simple pricing** means one price per unit, no matter how many units someone buys, where they buy or when. **Complex pricing** is anything with more than a single price. The class builds the picture with zero marginal cost (software is the classic case), because it keeps the geometry clean: the logic is the same when MC is positive.

Under simple pricing you choose one price \(P\) and sell \(Q\) units. Your revenue is the rectangle \(P \times Q\). Two triangles are left on the table. The *upper triangle* is the consumer surplus: customers who buy at \(P\) were willing to pay more. The *lower triangle* is the "unexploited market": people who value the product less than \(P\), so they do not buy, although you could have sold to them at a lower price. The goal of complex pricing is to shrink these two triangles.

The main flavors are first-degree price discrimination, segment pricing (third-degree), versioning (second-degree) and volume pricing (flat fee and two-part tariff). A word on slang: "discrimination" is a technical term here. It does not carry the everyday negative meaning (just as "inferior good" does not mean low quality).

### Formulas
$$\text{Revenue under simple pricing} = P \times Q$$

- \(P\): the single price. \(Q\): quantity demanded at \(P\).
- Upper triangle: consumer surplus. Lower triangle: unexploited market (people with WTP below \(P\)).

### Key terms
- **Simple pricing:** one price per unit for everyone.
- **Complex pricing:** any pricing strategy with more than one price.
- **Consumer surplus (here):** the part of buyers' willingness to pay that the firm does not capture.
- **Unexploited market:** potential sales to people whose WTP is below the single price.
- **Price discrimination (technical):** charging different customers different prices; no moral judgment implied.

### Worked examples
1. **Software at zero marginal cost.** Once the software is developed, it costs nothing extra whether 1 or 1,000,000 people download it. The yellow rectangle is what you earn; the two triangles are what you miss. [Async lecture M3: Introduction to Complex Pricing]

### Exam traps
- Assuming complex pricing only works when MC is zero. Zero MC is a simplification for the pictures.
- Calling any perk a form of price discrimination. A complimentary drink given to everyone does not charge anyone a different price (Q11, see the sample questions).

### Widget idea
**Two triangles viewer.** Inputs: linear demand \(P = a - bQ\), MC, and a price slider. Outputs: revenue rectangle \(P \times Q\), consumer-surplus triangle \(\frac{1}{2} Q (a - P)\) and the "unexploited" triangle (between the price and MC, to the right of \(Q\)). Toggle to show how first-degree, segment and two-part pricing shrink the triangles.

## 2 First-degree price discrimination

### Explanation
First-degree (perfect) price discrimination is the holy grail. The firm charges **each customer exactly their willingness to pay** and keeps selling until the next customer's WTP falls below marginal cost. It is "perfect" in the sense that it is the best the firm can possibly do: it captures *all* the value created, and consumer surplus drops to zero.

Compared with simple pricing, quantity sold **rises**, because the firm now serves the people between the simple-pricing quantity and the point where demand meets MC. The firm needs two things: to know each customer's exact WTP and to stop resale (the TA added this). In reality it is rare in pure form. The TA's closest real example is **Uber**: different people see different prices and the algorithm tries to estimate your WTP per ride and charge as much as it can.

Total surplus also rises (the extra customers create value that was lost before). Producer surplus and profit go up, consumer surplus goes down.

### Formulas
- Simple pricing: pick \(Q\) with \(MR = MC\); price from demand.
- First-degree: sell until demand meets marginal cost: \(P_{\text{demand}}(Q) = MC\).
- Profit under first-degree = area between the demand curve and the MC line, up to the quantity where demand meets MC. With linear demand \(P = a - bQ\) and constant MC: $$\text{Profit} = \frac{1}{2} \times Q^{\text{pd}} \times (a - MC), \qquad Q^{\text{pd}} = \frac{a - MC}{b}$$
  where \(a\) is the choke price and \(b\) the slope of the inverse demand. (My formula, the area of the triangle in the slide's picture.)

### Key terms
- **First-degree (perfect) price discrimination:** charge each customer exactly their WTP.
- **Willingness to pay (WTP):** the maximum a customer would pay.
- **Resale (arbitrage):** buyers who got a low price resell to others. It must be impossible for first-degree discrimination to work.

### Worked examples
1. **Alice, Bob, Candy, Gina.** The firm charges Alice 8, Bob 7, Candy 6, and so on. It stops before Gina, whose WTP is 1, because the marginal cost is 2. Under a single monopoly price (MR = MC) the same firm would sell 3 units at a price of 6. [Async lecture M3: Introduction to Complex Pricing]
2. **Pizza.** Caleb would pay $20, Alex $18, the TA $2 (she is a PhD student). Charge Caleb $20, Alex $18, the TA $2. [TA session M3, Week 5]
3. **Sample final Q1.** Moving a monopolist from simple pricing to first-degree discrimination: producer surplus up, consumer surplus down, profit up, total surplus up, and the quantity sold *increases*. So "the quantity sold will decrease" is the false statement. [Sample final Q1]

### Exam traps
- Q1: believing that charging more means selling less. The extra units go to customers with lower WTP, so the quantity rises.
- Reading "incorrect" as "correct" in the question stem.
- Forgetting the cutoff: serve only customers whose WTP is at least MC.

### Widget idea
**Simple vs. perfect pricing.** Inputs: list of customer WTPs (or linear demand), MC. Outputs: simple-price optimum (price, quantity, profit, CS) and first-degree results (quantity, profit, CS = 0, total surplus), with a bar chart per customer showing price paid vs. WTP.

## 3 Segment pricing (third-degree)

### Explanation
Segment pricing (third-degree price discrimination) divides the *demand* into groups and charges each group its own price. The group with the higher willingness to pay (the *less price elastic* group) gets the higher price; the more elastic group gets a discount. Total revenue is the sum of the separate rectangles, and it beats the single rectangle of simple pricing.

Why do companies give senior or student discounts? Not because they are nice: seniors and students are on average more price elastic (retired or free time to shop around, tight budgets). Mexican citizens get 25% off at a Playa del Carmen theme park because domestic tourists are more elastic than richer foreign tourists on a one-to-two-week trip. Coupons work as segment pricing too: only the price-elastic customers spend the time to find and use them.

It only works if you can **verify** who belongs to which group (a senior ID or a glance; a student ID, or for Amazon Prime's 50% student discount a transcript; a citizenship ID) and if the groups cannot trade among themselves.

### Formulas
For each segment \(i\), treat it as its own profit-maximization problem:
$$MR_i(Q_i) = MC \quad \text{then} \quad P_i = P_i(Q_i)$$

- \(MR_i\): marginal revenue in segment \(i\). \(MC\): marginal cost (the same in each segment if the product is the same).
- Higher \(|E_i|\) leads to a lower price: \(P_i = \frac{MC}{1 - \frac{1}{|E_i|}}\) (markup rule, Module 2).

### Key terms
- **Segment pricing / third-degree price discrimination:** same product, different prices for different groups.
- **Less elastic group:** higher WTP, higher price. **More elastic group:** lower WTP, discount.

### Worked examples
1. **Connecticut vs. Mississippi.** Connecticut has the highest average income (highest WTP), Mississippi the lowest. Optimal price \(P_{CT} > P_{MS}\). Revenue = blue rectangle (CT) + green rectangle (MS), more than the one yellow rectangle of simple pricing. [Async lecture M3: Segment Pricing]
2. **Discount examples.** Seniors (movies, car wash), students (UCLA-area discounts with a university ID), Mexican citizens (25% off at a Playa del Carmen park), coupons. [Async lecture M3: Segment Pricing]
3. **Madame Tussauds.** $22 for California residents and $30 for everyone else. The museum must be able to tell which group each visitor belongs to (a California ID); otherwise everyone asks for the $22 price. [Practice site M3, G1]
4. **Sample final Q25.** Price discrimination increases profit for a price searcher selling in two submarkets if the elasticities *differ* in the two markets. [Sample final Q25]

### Exam traps
- Q25: choosing "if buyers can easily resell." Easy resale undermines segment pricing.
- Confusing segment pricing with versioning. Segment: one product, groups priced differently by a group trait. Versioning: two slightly different products, the buyer chooses.
- Thinking "needs exact WTP." That is first-degree. Segment pricing needs a *verifiable group trait*.

### Widget idea
**Two-market pricer.** Inputs: two linear demands \(Q_1 = a_1 - b_1 P\), \(Q_2 = a_2 - b_2 P\) and MC. Outputs: price, quantity and profit for each segment (from \(MR = MC\)), versus one uniform price on the combined demand, and the profit gain from segmenting.

## 4 Versioning (second-degree)

### Explanation
In versioning you create **two (slightly) different versions** of the product: a premium version at a higher price aimed at the less price-elastic customers, and a basic version at a lower price aimed at the more elastic ones. **Anyone can buy either**; customers self-select. If the prices are right, inelastic customers choose the pricier version and elastic customers the cheaper one, so you end up charging the inelastic group more.

Microsoft Windows 10: Home (basic, lower price) and Professional (advanced, +$60). Home buyers pay for the computer themselves and are quite elastic; business buyers do not pay out of their own pockets, so they are less elastic and choose Pro. Barbie (same MC): Farmer $9.99 (the average Barbie), Robotics $13.99 (richer, busier, more educated parents: more inelastic), Yves Saint Laurent $150 (households at the top of the income distribution, the most inelastic).

The twist: firms make the basic version **worse on purpose**, so premium customers do not trade down. Windows Home is Pro with advanced features disabled by a few lines of code. FedEx delays second-day packages even when it is costly, so overnight customers do not switch. Coach is uncomfortable partly so business travelers stay in business class.

### Formulas
None. The TA said versioning is **definition only, no quantitative work**.

### Key terms
- **Versioning / second-degree price discrimination:** offer different versions at different prices; buyers choose.
- **Self-selection:** customers sort themselves by choosing the version that suits them.
- **Segment vs. versioning:** segment pricing sells *one product* at different prices to groups; versioning makes *two slightly different products*.

| Degree | Who sets the price level |
|---|---|
| 1st | Each customer's exact WTP |
| 2nd (versioning) | The seller offers versions; buyers self-select (TA: Microsoft Office family, business and student versions) |
| 3rd (segment) | The seller sees a group trait (student, senior, LA resident) |

### Worked examples
1. **Windows 10.** Home (basic) vs. Professional (+$60). [Async lecture M3: Versioning]
2. **Barbie.** Farmer $9.99, Robotics $13.99, Yves Saint Laurent $150. [Async lecture M3: Versioning]
3. **Six Flags Magic Mountain.** Regular one-day ticket $70; for $150 a ticket that also lets you skip the lines; anyone can buy either. That is versioning. [Practice site M3, G2]
4. **FIFA 22.** Sold in more than one edition (the in-class slide shows $99.99 and $59.99). Every buyer can choose. [In-person lecture M3]

### Exam traps
- Calling Six Flags–style options "segment pricing." There is no verification of a group; the customer chooses.
- Expecting a calculation. The TA: know the definition.
- Forgetting the "worse on purpose" logic (the premium customers must not want the cheap version).

### Widget idea
None needed (definition only). Optional: a sorting game that classifies examples as first, second or third degree.

## 5 Impediments to segment pricing

### Explanation
If segment pricing boosts profit, why don't firms do it more? Six reasons.

1. **Knowledge.** It is hard to tell which groups are more elastic. Seniors and students are obvious; many groups are not.
2. **Verification.** A senior ID is easy. A student ID is trickier; Amazon Prime asks for a transcript. Some traits are much harder.
3. **Arbitrage.** If the product can be resold, discount buyers can buy in bulk and resell to the inelastic group on Amazon or eBay.
4. **Legal.** The Sherman Act, the Clayton Act and the Robinson-Patman Act, plus state and local rules.
5. **Ethical.** For example, charging people with disabilities more because they find it harder to shop around: unethical even if legal.
6. **Consumer anger.** Finding out someone else paid less can make a customer leave.

The Orbitz story shows the last one. A Wall Street Journal reporter ran identical hotel searches on a Mac and a PC, and the results differed: the Mac showed pricier hotels. The article went viral. But Orbitz was *not* charging different prices: the Catalina Hotel was $209 on both. Orbitz said Mac users were 40% more likely to book 4 or 5 star hotels, so its recommendations differed. The backlash still happened.

### Formulas
For an arbitrage question, the TA's decision rule is a profit comparison:
$$\text{Segment pricing profit} - \text{monitoring cost} \quad \text{vs.} \quad \text{Uniform pricing profit}$$
Pick the larger.

### Key terms
- **Arbitrage:** buy where the price is low and resell where it is high.
- **Monitoring cost:** what a firm pays to prevent arbitrage.
- **Verification:** being able to confirm that a customer belongs to the discount group.

### Worked examples
1. **Rams jerseys.** The store charges season-ticket holders $80 and other fans $100; some holders buy extra jerseys and resell at $90. That is **arbitrage**. [Practice site M2, G7]
2. **Orbitz.** Same $209 price on Mac and PC, different recommendations, still a backlash. [Async lecture M3: Impediments to Segment Pricing]
3. **US vs. Brazil medication (PS2 Q1 discussion).** Optimal price in Brazil is likely lower than the US price, so people with access to both markets can buy in Brazil and resell. The firm compares two options: keep segment pricing and pay a monitoring fee, or switch to uniform pricing. [TA session M3, Week 5]

### Exam traps
- Q25 logic: easy resale is a problem, not a help.
- Forgetting that backlash can occur even when no price discrimination happened (Orbitz).
- For the arbitrage problem, compare *profits* under both options, and subtract the monitoring fee from the segment option.

### Widget idea
**Segment vs. uniform with a monitoring fee.** Inputs: two demands, MC, monitoring cost. Outputs: segment profit minus monitoring, uniform profit, recommendation.

## 6 Adding demand curves

### Explanation
To find the demand for two markets combined, add the **quantities** at each price. On the usual graph (price vertical, quantity horizontal) this means adding the curves *horizontally*. Go price by price: how much does each market buy at this price? A market whose choke price is below that price buys nothing, so its quantity is zero (never negative).

The joint curve has a **kink** where the second market "kicks in". In the boba example, Westwood buys nothing above $150, so above $150 the joint curve is just Santa Monica. Below $150 both buy and the curve gets flatter.

### Formulas
$$Q_{\text{joint}}(P) = Q_1(P) + Q_2(P) \quad (\text{each term} \ge 0)$$

With \(Q_{SM} = 100 - 0.5P\) and \(Q_W = 150 - P\):
$$Q_{\text{joint}} = 250 - 1.5P \quad \text{for } P < 150$$

- A negative quantity counts as zero.
- Inverse demand for each: \(P_{SM} = 200 - 2Q\), \(P_W = 150 - Q\).
- If there are \(N\) identical customers each with demand \(Q_i\), the market demand is \(N \times Q_i\).

### Key terms
- **Joint (market) demand:** sum of the individual quantities at each price.
- **Kink:** the point where another market's demand starts.
- **Choke price:** the price at which a market's quantity demanded is zero.

### Worked examples
1. **Boba chain.** Price / Santa Monica / Westwood / Joint: $200: 0, 0, 0. $190: 5, 0, 5 (Westwood would be \(150 - 190 = -40\), counted as 0). $150: 25, 0, 25. $100: 50, 50, 100. $50 (TA): 75, 100, 175. [Async lecture M3: Adding Demand Curves; TA session M3, Week 5]
2. **Check.** At $50: \(100 - 0.5(50) = 75\) and \(150 - 50 = 100\), total 175. Using \(250 - 1.5P\): \(250 - 75 = 175\). [same sources]
3. **Supercomputer renters (10 + 10 customers).** Combined demand \(= 10(10 - P) + 10(8 - P) = 180 - 20P\). [TA session M3, Week 5]

### Exam traps
- Adding a negative quantity (−35 instead of 0 at $190).
- Adding *prices*, or averaging the curves, instead of adding quantities.
- Doubling marginal cost when you combine markets (see section 9).
- Using the combined formula \(250 - 1.5P\) above \(P = 150\).

### Widget idea
**Demand adder.** Inputs: coefficients for two (or more) linear demands. Outputs: table and chart of \(Q_1\), \(Q_2\), joint \(Q\) by price, the kink, and the combined formula for each price range.

## 7 Volume pricing: flat fee

### Explanation
Volume pricing is about **one customer buying many units**. Think of the demand curve as that customer's WTP for each additional unit: $20 for the favorite movie, falling to $0 for the one they like least. With a **flat fee**, the customer pays one amount for unlimited use, so extra units are free and the customer keeps going until their marginal WTP is zero.

When marginal cost is **zero** (Netflix), the flat fee is ideal: you charge the whole area under the demand curve, which is all the value the customer gets, and it costs you nothing extra when they watch more. Netflix, \(MC = 0\), \(P = 20 - Q\): simple pricing earns $100 (price $10, 10 movies); a flat fee earns $200, twice as much. A bundle ("20 movies for $200") and a sliding scale ($19.5 for the first, $18.5 for the second, \(\dots\)) give the same $200.

The warm-up shows the catch. An airline "unlimited flights for $X" pass makes people fly too much (the MC is positive). The class showed the lifetime passes: American in the 1980s from $250,000, United in the 1990s from $290,000. With positive MC you need a usage fee: see the next section.

### Formulas
For \(P = a - Q\) and \(MC = 0\):
$$\text{Simple: } MR = a - 2Q = 0 \Rightarrow Q = \frac{a}{2},\; P = \frac{a}{2},\; \text{profit} = \frac{a^2}{4}$$
$$\text{Flat fee} = \text{area under demand} = \frac{1}{2} \times a \times a = \frac{a^2}{2}$$

(For \(a = 20\): simple profit \(= \frac{400}{4} = 100\), flat fee \(= \frac{400}{2} = 200\).) The customer's usage under a flat fee: set \(P = 0\) in the demand curve and solve for \(Q\).

### Key terms
- **Volume pricing:** pricing for a single customer who buys many units.
- **Flat fee:** one payment for unlimited use.
- **Bundle:** a fixed number of units for a fixed price (20 movies for $200).
- **Sliding scale:** declining prices for each additional unit.
- **Excess use:** units the customer takes that are worth less than their marginal cost.

### Worked examples
1. **Netflix, \(P = 20 - Q\), \(MC = 0\).** Simple: \(MR = 20 - 2Q = 0\), \(Q = 10\), \(P = 10\), profit $100. Flat fee: customer watches all 20 movies; value \(= \frac{1}{2} \times 20 \times 20 = \$200\); charge $200. [Async lecture M3: Volume Pricing, Flat Fee]
2. **Gold's Gym.** One member's demand \(P = 30 - 3Q\) (\(Q\) = visits per month). At $12 per visit she makes 6 visits. Under a flat fee, set \(P = 0\): \(0 = 30 - 3Q\), \(Q = 10\) visits. [Practice site M3, G3]
3. **Sample final Q5.** Amazon Prime table, \(MC = 0\). Simple pricing earns $91 (price $13 for 7 movies). The flat fee of $125 is below the customer's total value of 14 movies ($169), so the customer buys it. Incremental profit \(= 125 - 91 = \$34\). [Sample final Q5]

### Exam traps
- Flat fee **and positive MC**: customers overuse, and profit can fall (see section 8).
- Answering $125 for Q5. That is the flat-fee profit, not the *increase* over simple pricing.
- Using the total WTP ($169) as a price per movie.

### Widget idea
**Flat-fee explorer.** Inputs: \(P = a - bQ\), MC. Outputs: customer quantity at \(P = 0\), maximum flat fee (area under demand), cost of the extra use, and profit. Compare with the simple price and the two-part tariff in section 8.

## 8 Two-part tariff (MoviePass)

### Explanation
When marginal cost is positive, a flat fee makes customers use units that are worth less to them than they cost you. MoviePass is the cautionary tale: it paid the theater $10 each time a customer watched a movie, offered "a movie a day for $10 a month," and went out of business.

The fix is a **two-part tariff**: a fixed fee (paid up front) plus a usage fee per unit. The optimal recipe:
1. Set the **usage fee equal to marginal cost**. Then the customer buys the efficient quantity and your usage revenue exactly covers your cost.
2. Set the **fixed fee equal to the consumer surplus** at that usage fee. That captures the rest of the customer's value.

Two-part tariffs are everywhere, often hidden. Starbucks lattes: Tall about $3, Grande $3.60, Venti $4.10. Fit a straight line and you get about \(\$1.2 + \$0.15 \times \text{ounces}\), a $1.2 "entry fee" plus $0.15 per ounce, so the price per ounce falls with size (a quantity discount).

### Formulas
$$\text{Usage fee} = MC \qquad \text{Fixed fee} = CS \text{ at that usage fee} = \frac{1}{2} \times Q \times (P_{\text{choke}} - MC)$$

where \(Q = Q(P = MC)\) is the quantity the customer buys when the unit price is \(MC\).

$$\text{Profit per customer} = \text{Fixed fee} \quad (\text{usage revenue}-\text{usage cost} = 0)$$

- \(P_{\text{choke}}\): the price at which quantity demanded is zero (the vertical intercept of inverse demand).
- If there are \(N\) identical customers, multiply by \(N\).

### Key terms
- **Two-part tariff:** a fixed (membership, rental) fee plus a per-unit usage fee.
- **Usage fee:** price per unit, set equal to MC.
- **Fixed (rental / membership) fee:** equals consumer surplus at that usage fee.
- **Quantity discount:** bigger packages have a lower price per unit (a side effect of a two-part tariff).

### Worked examples
1. **MoviePass, \(P = 20 - Q\), \(MC = \$10\).**
   - Simple: \(MR = 20 - 2Q = 10\), \(Q = 5\), \(P = \$15\). Revenue \(= \$75\), cost \(= \$50\), profit \(= \$25\).
   - Flat fee: the customer watches 20 movies and gets $200 of value, so the fee is $200. Cost \(= 20 \times 10 = \$200\). Profit \(= \$0\).
   - Two-part: usage fee $10, \(Q = 10\), fixed fee \(= \frac{1}{2} \times 10 \times (20 - 10) = \$50\). Revenue \(= 50 + 10 \times 10 = \$150\), cost \(= \$100\), profit \(= \$50\), twice the simple price profit.
   [Async lecture M3: Volume Pricing, Two-Part Tariff; TA session M3, Week 5]
2. **Coffee shop (TA practice), \(Q = 12 - 2P\), \(MC = \$1\).**
   - Simple: \(P = 6 - \frac{Q}{2}\), \(MR = 6 - Q = 1\), \(Q = 5\), \(P = \$3.50\), profit \(= 2.5 \times 5 = \$12.50\).
   - Flat fee: \(Q = 12\) cups at price 0. Value \(= \frac{1}{2} \times 12 \times 6 = \$36\). Cost \(= 12 \times 1 = \$12\). Profit \(= \$24\).
   - Two-part: usage fee $1, \(Q = 12 - 2 = 10\), fixed fee \(= \frac{1}{2} \times 10 \times (6 - 1) = \$25\). Profit \(= \$25\).
   - Ranking: two-part (25) > flat fee (24) > simple (12.50).
   [TA session M3, Week 5]
3. **Supercomputer rental (PS2 Q2), \(MC = 2\).** Business (each) \(Q = 10 - P\): usage fee 2, \(Q = 8\), fee \(= \frac{1}{2} \times 8 \times (10 - 2) = 32\). Academic (each) \(Q = 8 - P\): \(Q = 6\), fee \(= \frac{1}{2} \times 6 \times (8 - 2) = 18\). With 10 customers of each type: \(10 \times 32 + 10 \times 18 = 500\). If the provider can only charge one price: combined demand \(180 - 20P\), \(P = 9 - \frac{Q}{20}\), \(MR = 9 - \frac{Q}{10} = 2\), \(Q = 70\), \(P = 5.5\), profit \(= (5.5 - 2) \times 70 = 245\). Two-part: 500 vs. 245. [TA session M3, Week 5; PS2 Q2]
4. **In-N-Out burger pass.** An unlimited-burger pass with no charge per burger (each costs $2) lets pass holders eat burgers worth less than $2. The fix is a usage fee, which turns the pass into a two-part tariff. [Practice site M3, G4]

### Exam traps
- Using the single-price answer ($15, $3.50) as the usage fee. The usage fee is **MC**.
- Forgetting the ½ in the surplus triangle (gives $100 instead of $50).
- Stopping at the per-customer fees. Multiply by the number of customers when demand is *per customer* (the TA: "don't celebrate" after the fees).
- Using the quantity under the *simple* price when computing the fee. Use the quantity at price = MC.
- Using a flat fee when \(MC > 0\). The TA: with positive MC, always use a two-part tariff.

### Widget idea
**Two-part tariff designer.** Inputs: per-customer demand \(P = a - bQ\), MC, number of customers. Outputs: usage fee \(= MC\), \(Q\), fixed fee \(= \frac{1}{2} Q (a - MC)\), profit; side-by-side with simple price and flat fee. Defaults: \(a = 20\), \(b = 1\), \(MC = 10\), which gives profits $25, $0 and $50.

## 9 TA takeaways: pricing

### Explanation
A checklist from TA Office Hours Week 5.

- **Two-part tariff rule:** usage fee = MC; fixed fee = consumer surplus at that usage fee \(= \frac{1}{2} \times (\text{choke price} - MC) \times Q\). Always use one if MC > 0. A flat fee is the whole area under demand (the \(MC = 0\) case).
- **CS = ½ × base × height**, where height = choke price − price. Choke price: the price where quantity demanded is 0.
- **"Optimal price" means \(MR = MC\)**, then plug \(Q\) back into the inverse demand. MC is not the price.
- **Combined market (uniform price):** sum the demands; MC stays the same. Do **not** double it. (Total cost for two markets with the same technology: \(5Q_A + 5Q_B = 5(Q_A + Q_B) = 5Q_T\), so MC is still 5.)
- **Arbitrage:** compare segment pricing minus monitoring cost vs. uniform pricing. Pick the higher profit.
- **N customers with per-customer demand:** multiply by \(N\).
- **Versioning** is definition only, no quantitative work. The final will include some basic definition and understanding questions.
- Rounding: two decimal places or even one is fine if the answer is in the ballpark (TA).

### Formulas
$$MR = MC \Rightarrow Q^*,\quad P^* = P(Q^*) \qquad \text{Fixed fee} = \frac{1}{2} (P_{\text{choke}} - MC)\, Q(MC)$$

### Key terms
See sections 6 to 8. **Uniform price:** one price in the combined market.

### Worked examples
1. **US market optimal price (PS2).** Demand \(Q = 2{,}000{,}000 - 20{,}000P\), \(MC = \$5\). Inverse: \(P = 100 - \frac{Q}{20{,}000}\). \(TR = 100Q - \frac{Q^2}{20{,}000}\), \(MR = 100 - \frac{Q}{10{,}000}\). Set \(= 5\): \(Q = 950{,}000\). \(P = 100 - \frac{950{,}000}{20{,}000} = \$52.50\). [TA session M3, Week 5]
2. **CS at a given price.** \(P = 20 - Q\), price $10: \(Q = 10\), \(CS = \frac{1}{2} \times 10 \times (20 - 10) = \$50\). [TA session M3, Week 5; practice item t36]
3. **Supercomputer: 500 vs. 245.** See section 8.

### Exam traps
- Reporting MC as the "optimal price."
- Doubling MC when you merge two markets.
- Forgetting the \(N\) multiplier for per-customer demand.
- Forgetting units. The TA joked she may start taking points off for missing units (the supercomputer problem is in cents).

### Widget idea
Reuse the two-part tariff designer and the segment vs. uniform comparison.

## 10 Auction formats

### Explanation
Auctions are "the ultimate tool for price discrimination": they get buyers to reveal their WTP. Imagine a customer walks in. If you ask "How much are you willing to pay?" would she tell the truth? An auction creates incentives so that she (more or less) does.

The class covers **regular** auctions (buyers compete), not reverse ones (sellers compete, like procuring a construction project). Four formats: **English** (open, ascending bids), **Dutch** (price starts high and falls until someone buys), **first-price sealed bid** (best bid wins and pays its own bid), **second-price sealed bid** (best bid wins but pays the second-best bid).

The big result is the **revenue equivalence theorem**: with private values, rational and risk-neutral bidders, all formats give the same expected revenue for the seller: the valuation of the second-highest bidder. So choose the format that is most *practical* for bidders (e.g., Google AdWords switched from second-price to first-price).

### Formulas
Notation: \(v_i\) value of bidder \(i\), \(b_i\) bid, \(p\) final price. Seller revenue \(= p\).
$$\text{Surplus}_i = \begin{cases} v_i - p & \text{if } i \text{ wins} \\ 0 & \text{if } i \text{ does not win} \end{cases}$$

$$E[\text{revenue}] = v_{2nd} \quad \text{(all four formats, private values)}$$

| Format | How it works | Best bidding | E[revenue] |
|---|---|---|---|
| English | Public ascending bids | Bid up to your value (\(b_i = v_i\)) | \(v_{2nd}\) |
| Second-price sealed | Best bid wins, pays 2nd best | Bid exactly your value (\(b_i = v_i\)) | \(v_{2nd}\) |
| First-price sealed | Best bid wins, pays own bid | Bid below your value (\(b_i < v_i\)) | \(v_{2nd}\) |
| Dutch | Price falls until someone buys | Wait until the price is below your value | \(v_{2nd}\) |

### Key terms
- **Private values:** bidders differ in how much they value the good.
- **Revenue equivalence theorem:** all formats give the same expected revenue under the assumptions (private values, rational, risk-neutral).
- **\(v_{2nd}\):** the second-highest valuation.
- **Regular vs. reverse auction:** buyers compete / sellers compete.

### Worked examples
1. **Second-price intuition.** You value the item at $100. If the highest other bid is below $100, lowering your bid gives the same surplus or worse; raising it gives the same. If the highest other bid is above $100, lowering gives the same; raising it gives the same or worse. So bid your true value, and the number of rivals does not matter. [In-person lecture M3, Oct 31]
2. **LA Zoo tour.** Second-price sealed bids: $150, $240, $310, $400, and the tour is worth $400 to the top bidder. The winner pays the second-highest bid ($310) and her surplus is \(400 - 310 = \$90\). [Practice site M3, G6]
3. **Used in the real world.** Second-price: Google ads, Amazon sponsored products, Facebook ads, eBay proxy bidding. Dutch: flower markets, Google's IPO, Treasury bills, FCC spectrum, Berkshire buybacks. [In-person lecture M3]

### Exam traps
- Exam note from the Oct 31 class: **no numerical auction exercises**. It is intuition: first-price means bid *below* value; know what changes with more bidders.
- Q6: in a **second-price** auction the number of bidders does not change your bid. In a **first-price** auction, more bidders means bid higher.
- Thinking the first-price auction produces more revenue than the second-price. By revenue equivalence, the same expected revenue, \(v_{2nd}\).
- In the second-price auction the winner pays the **second-highest bid**, so her surplus is not zero (\(v - p\)).

### Widget idea
**Auction bid simulator.** Inputs: a list of valuations. Outputs for each format: winner, price paid, winner's surplus, seller revenue. Show \(v_{2nd}\) for second-price and English, and the bid-shading idea for first-price.

## 11 Bidding in a first-price auction

### Explanation
In a first-price sealed-bid auction you pay your own bid if you win. Bid your full value and you win but make no surplus. Shade your bid below your value and you earn more when you win, but win less often. There is an optimal trade-off.

The class exercise: your value is $10 and one rival bids a random amount between $0 and $10 (uniform). If you bid \(B\), you win with probability \(\frac{B}{10}\) and your surplus if you win is \(10 - B\). The expected surplus is (probability of winning) times (surplus if you win), which the slide draws as the area of a rectangle. Bid $9: high chance of winning but a tiny surplus. Bid $1: big surplus but a low chance of winning. The best bid is $5.

With more bidders you must bid more aggressively (closer to value): with 3 bidders the win probability is \(\left(\frac{B}{10}\right)^2\), and the optimal bid rises to about $6.66.

### Formulas
$$\Pr(\text{win}) = \frac{B}{10}, \qquad E[\text{surplus}] = \frac{B}{10} \times (10 - B)$$

With 3 bidders (two rivals):
$$\Pr(\text{win}) = \left(\frac{B}{10}\right)^2, \qquad E[\text{surplus}] = \left(\frac{B}{10}\right)^2 (10 - B)$$

- \(B\): your bid. The value is $10 and rivals' bids are uniform on $0 to $10.

### Key terms
- **Bid shading:** bidding below your value.
- **Expected surplus:** probability of winning times the surplus if you win.
- **Optimal bid:** the bid that maximizes expected surplus.

### Worked examples
1. **One rival, value $10.** \(B = 5\): \(0.5 \times 5 = 2.5\). \(B = 1\): \(0.1 \times 9 = 0.9\). \(B = 9\): \(0.9 \times 1 = 0.9\). Optimal bid \(B = 5\). [In-person lecture M3, Oct 31]
2. **Two rivals.** Optimal bid about $6.66, higher than $5. More competition means a higher bid. [In-person lecture M3, Oct 31]
3. **Sample final Q6(a).** True statement: "In a first-price sealed-bid auction, each bidder should bid higher if they expect a greater number of bidders." [Sample final Q6]

### Exam traps
- Applying the "more bidders, bid higher" rule to the **second-price** auction (there the bid is your true value regardless).
- Mixing up which format has the winner paying the second-highest bid.
- Remembering that bids at $1 and $9 give the same low surplus (0.9), and the peak is in the middle.

### Widget idea
**First-price bid optimizer.** Inputs: your value (default 10), number of bidders. Outputs: expected surplus curve over \(B\) and the maximizing bid. Equation: \(ES(B) = \left(\frac{B}{10}\right)^{n-1}(10 - B)\) for \(n\) bidders. The slide shows only \(n = 2\) (optimal bid $5) and \(n = 3\) (about $6.66); extending to other \(n\) is my generalization, with the optimum at \(B = 10 \cdot \frac{n-1}{n}\).

## 12 Private vs. common values, winner's curse

### Explanation
In **private-value** auctions buyers differ in how much they like the good (art lovers with different tastes). In **common-value** auctions the good is worth the same to everybody, but nobody knows the true value (an oil field with unknown reserves). Bidders form noisy estimates.

The **winner's curse**: guesses are fine on average, but the *most optimistic* estimate wins the auction, and that bidder tends to overpay. In Wired's contest, 602 people guessed the dollar value of a water tank full of coins (actual value $379.54). One wild over-estimate would win a first-price auction and lose a lot by "winning". Shading a bit below your guess (as in private values) is a terrible idea; even 50% shading would be a disaster. To avoid the curse, **shade much more** than in a private-value auction, and the more bidders, the more shading.

Zillow's home-buying business is the real-world case: AI was accurate on average, but when it under-estimated, it lost the auction, and when it over-estimated, it won it. The business lost $500 million, 25% of Zillow's stock value and 25% of its workforce.

### Formulas
None. The key relation is conceptual: in a common-value auction, winning is *bad news* about your estimate (you were the most optimistic).

### Key terms
- **Private values:** values differ across bidders.
- **Common values:** same true value, unknown to everyone.
- **Winner's curse:** the winner of a common-value auction tends to have overestimated and overpays.
- **Shading:** bidding below your estimate.

### Worked examples
1. **Wired coin tank.** 602 guesses, actual $379.54. Guesses are fine on average, but the highest guess wins and loses a lot. [In-person lecture M3, Oct 31]
2. **Kia Forum parking.** The parking revenue for a concert night will be the same whoever wins, but nobody knows it yet. Who is most likely to win a sealed first-price auction? The bidder with the most optimistic estimate. [Practice site M3, G7]
3. **Disney Hall gala.** Each bidder knows what conducting the LA Phil is worth to her, and the amounts differ. That is a **private-value** auction (art = private values, oil field = common values). [Practice site M3, G5]

### Exam traps
- Mixing up the two types: "each bidder has her own value" = private; "one true value nobody knows yet" = common.
- Shading by the same amount in a common-value auction as in a private-value one.
- Assuming the accurate or low estimator wins. The most optimistic wins.

### Widget idea
**Winner's curse simulator.** Inputs: true value, number of bidders, noise level, shading percent. Outputs: average winner's profit (negative when shading is too small). Use $379.54 and 602 as an optional preset.

## 13 The production function

### Explanation
The production function says how inputs turn into output. Output \(Q\) depends on capital \(K\) (machines), labor \(L\) (workers) and materials \(M\) (and other things). A table makes it concrete: rows are workers, columns are machines. With 1 worker and 1 machine you make 93 units; keep 1 worker and go to 2 machines and you make 120; keep 1 machine and hire 10 workers and you make 388.

The famous Cobb-Douglas form is mentioned, but it is **not on problem sets or the exam**. For the record: \(A\) is total factor productivity (double \(A\), double output from the same inputs) and \(\alpha\) between 0 and 1 is capital's income share (0: only labor, 0.5: equal, 1: only capital).

### Formulas
$$Q = F(K, L, M, \dots)$$
$$\text{Cobb-Douglas (not on the exam):}\; Q = A K^{\alpha} L^{1-\alpha}$$

- \(Q\): output. \(K\): capital. \(L\): labor. \(M\): materials. \(A\): total factor productivity. \(\alpha\): capital's income share.

### Key terms
- **Production function:** the recipe that maps inputs into output.
- **Capital (K), labor (L), materials (M):** machines, workers, raw inputs.
- **Total factor productivity (A):** a shifter that raises output from the same inputs.

### Worked examples
1. **Table.** 1 worker + 1 machine \(= 93\). 1 worker + 2 machines \(= 120\). 1 machine + 10 workers \(= 388\). [Async lecture M3: The Production Function]

### Exam traps
- Spending time on Cobb-Douglas. It is not on the problem sets or the exam.

### Widget idea
**Production table explorer.** Input: the table of output by (workers, machines). Output: marginal product when one input changes and the other is held fixed; check of returns to scale by doubling both.

## 14 Short run, long run, diminishing returns

### Explanation
In the **long run** all inputs can change; in the **short run** at least one input is fixed. The line between them depends on context: for Rivian, building capital takes about 2 years; for LASIK, hiring a surgeon (labor) takes about 1 year.

The **marginal product of labor** is the extra output from one more worker: \(MP_L = \frac{\Delta Q}{\Delta L}\). With capital fixed (1 machine), \(MP_L\) stays positive but gets smaller as you add workers: 30, 28, 25, 22, 20. That is the **law of diminishing marginal returns**: workers start getting in each other's way. Malthus used this *short-run* logic to make *long-run* predictions and forgot about technological change.

### Formulas
$$MP_L = \frac{\Delta Q}{\Delta L}$$

- \(\Delta Q\): change in output. \(\Delta L\): change in the number of workers (capital fixed).

### Key terms
- **Short run:** at least one input fixed. **Long run:** all inputs variable.
- **Marginal product of labor:** the extra output from one more worker.
- **Law of diminishing marginal returns:** with at least one input fixed, adding more of a variable input eventually gives smaller and smaller extra output.

### Worked examples
1. **1 machine, workers 5 to 10.** Output: 263, 293, 321, 346, 368, 388. \(MP_L\): \(293 - 263 = 30\); \(321 - 293 = 28\); \(346 - 321 = 25\); \(368 - 346 = 22\); \(388 - 368 = 20\). Positive but falling. [Async lecture M3: Law of Diminishing Returns]

### Exam traps
- Thinking diminishing returns means output *falls*. \(MP_L\) is still positive; it only gets smaller.
- Applying it when all inputs are free to change. It is a short-run idea (some input fixed).

### Widget idea
**Diminishing returns plot.** Input: output by workers. Output: \(MP_L\) bar chart and a highlight when \(MP_L\) starts to fall.

## 15 Returns to scale

### Explanation
Returns to scale is a **long-run, production-side** idea: double *all* inputs and compare output. If output exactly doubles: **constant** returns. More than doubles: **increasing**. Less than doubles: **decreasing**.

Table check: 1 worker + 1 machine \(= 93\). Doubling to 2 + 2 gives 190. Constant returns would be \(2 \times 93 = 186\). Since \(190 > 186\), increasing returns.

A real example: a small plane (Embraer ERJ-145, about $25M, 1 pilot and a couple of flight attendants, 40 passengers) vs. a big plane (Boeing 737, about $50M, 2 pilots and 4 flight attendants, 150 passengers). Inputs about double, but output (passengers) far more than doubles: increasing returns, because a bigger scale allows more efficient technology (shovel vs. excavator).

Do not confuse **returns to scale** (production side, technology) with **economies of scale** (cost side, average cost).

### Formulas
$$\text{Double all inputs: } F(2K, 2L, 2M) \;\begin{cases} = 2F & \text{constant} \\ > 2F & \text{increasing} \\ < 2F & \text{decreasing} \end{cases}$$

### Key terms
- **Constant / increasing / decreasing returns to scale:** output rises in proportion / more than in proportion / less than in proportion to a rise in all inputs.
- **Returns to scale vs. economies of scale:** technology concept vs. cost concept.

### Worked examples
1. **Table.** \(93 \to 190\) when inputs double. \(190 > 186\): increasing. [Async lecture M3: Returns to Scale]
2. **Planes.** Embraer ERJ-145 (about $25M) vs. Boeing 737 (about $50M): 40 vs. 150 passengers. [Async lecture M3: Returns to Scale]

### Exam traps
- Mixing up returns to scale (long-run production) and economies of scale (cost).
- Doubling only one input. Returns to scale doubles *all* of them.

### Widget idea
**Returns-to-scale checker.** Input: output at (K, L) and at (2K, 2L). Output: ratio and label (constant, increasing, decreasing).

## 16 Dictionary of costs

### Explanation
Total cost has two parts: fixed cost (does not depend on quantity) and variable cost (does). "Variable" means "variable with respect to quantity". Samsung: R&D is fixed; microchips and screens are variable.

From these you build the family of averages and the marginal cost. **Marginal cost** is the cost of one more unit. You can calculate it from a table (the step from \(Q = 1\) to \(Q = 2\)) or with calculus (the derivative). The two answers differ slightly because the table measures a step from 1 to 2 while the derivative measures a step from 1.9999 to 2. Both are right.

iPhone (in class): \(TC = FC + 500Q\). Then \(ATC = \frac{FC}{Q} + 500\) and \(MC = AVC = 500\).

### Formulas
$$TC = FC + VC \qquad MC = \frac{\Delta TC}{\Delta Q} = \frac{dTC}{dQ}$$
$$ATC = \frac{TC}{Q} \qquad AFC = \frac{FC}{Q} \qquad AVC = \frac{VC}{Q} \qquad ATC = AFC + AVC$$

- \(FC\): fixed cost. \(VC\): variable cost. \(TC\): total cost. \(Q\): quantity.
- Calculus: the derivative of a constant is 0, of \(bQ\) is \(b\), of \(cQ^2\) is \(2cQ\).

### Key terms
- **Fixed cost:** does not depend on \(Q\) (the term with no \(Q\)).
- **Variable cost:** depends on \(Q\).
- **Marginal cost:** cost of one more unit.
- **ATC / AFC / AVC:** average total / fixed / variable cost.

### Worked examples
1. **\(TC = 10 + 2Q + Q^2\).** Table: \(TC(0) = 10\), \(TC(1) = 13\), \(TC(2) = 18\). \(MC\) from 0 to 1: \(13 - 10 = 3\); from 1 to 2: \(18 - 13 = 5\). Calculus: \(MC = 2 + 2Q\), so 4 at \(Q = 1\). [Async lecture M3: Average and Marginal Cost]
2. **iPhone.** \(TC = FC + 500Q\): \(MC = AVC = 500\). \(ATC = \frac{FC}{Q} + 500\). [In-person lecture M3]
3. **TA Week 6.** \(TC = 10 + 5Q + 0.5Q^2\): \(FC = 10\), \(VC = 5Q + 0.5Q^2\), \(MC = 5 + Q\), \(AVC = 5 + 0.5Q\), \(ATC = \frac{10}{Q} + 5 + 0.5Q\). [TA session M3, Week 6; practice items t50 and t51]
4. **Average fixed cost.** A fixed cost of $1,800 over 300 sandwiches is $6 each; over 600 sandwiches it is $3 each (cut in half). [Practice site M3, G8]
5. **Barry's classes (Module 1).** Marginal cost \(= 920 - 750 = \$170\), not \(920 \div 4\). [Practice site M1, G2]

### Exam traps
- Dividing by \(Q\) when asked for MC (that gives average cost).
- Including the fixed cost in AVC (that gives ATC).
- Leaving the \(Q\) term at half its size when differentiating \(0.5Q^2\) (MC has \(Q\), not \(0.5Q\)).
- Expecting the table MC and the calculus MC to match exactly.

### Widget idea
**Cost dictionary calculator.** Input: \(TC = F + cQ + dQ^2\) and a quantity. Outputs: FC, VC, MC (\(c + 2dQ\)), AVC (\(c + dQ\)), AFC (\(\frac{F}{Q}\)), ATC, and a plot showing MC crossing ATC and AVC.

## 17 Cost curves (textbook example)

### Explanation
Plot the cost functions from \(TC = 1000 + 100Q + 10Q^2\) and the shapes become clear. **MC crosses ATC at the minimum of ATC.** When MC is below ATC, the marginal unit pulls the average down. When MC is above ATC, it pulls the average up. The same holds for AVC. **AFC keeps falling** as \(Q\) grows, because a fixed number is divided by a bigger \(Q\).

TA analogy: ATC is your overall GPA and MC is the grade in one more class. If your GPA is 3.8 and the new grade is 4.0, your GPA rises.

### Formulas
For \(TC = 1000 + 100Q + 10Q^2\):
$$MC = 100 + 20Q \quad ATC = \frac{1000}{Q} + 100 + 10Q \quad AVC = 100 + 10Q \quad AFC = \frac{1000}{Q}$$

Minimum ATC: \(MC = ATC\). (Solving this is my algebra: \(100 + 20Q = \frac{1000}{Q} + 100 + 10Q\) gives \(10Q = \frac{1000}{Q}\), so \(Q = 10\) and \(ATC = MC = 300\). The slides show the picture, not this number.)

### Key terms
- **MC = ATC at minimum ATC:** the "crossing rule".
- **U-shaped ATC and AVC; falling AFC.**

### Worked examples
1. **Textbook example.** \(TC = 1000 + 100Q + 10Q^2\) with the four formulas above. [In-person lecture M3]
2. **When MC is below ATC.** ATC falls; once MC rises above ATC, ATC rises; so ATC is lowest where MC crosses it (not where MC is lowest). [TA session M3, Week 6; practice item t52]

### Exam traps
- Thinking ATC's minimum is where MC is lowest. MC cuts ATC from below *at ATC's minimum*.
- Expecting AFC to be U-shaped. It only falls.

### Splitting TC into FC and VC
Given a TC equation such as the corn farm's \(TC = 25{,}000 + 20Q + 0.3Q^2\):

1. **FC** is the constant term (no Q): \(FC = 25{,}000\).
2. **VC** is every term that has Q: \(VC = 20Q + 0.3Q^2\).
3. **AVC = VC/Q**: divide VC by Q, so \(AVC = 20 + 0.3Q\).
4. **MC = dTC/dQ**: differentiate TC, so \(MC = 20 + 0.6Q\).

**AVC ≠ MC/Q.** Here MC/Q = 20/Q + 0.6, which is not AVC.

### Widget idea
**Cost curve plotter.** Same as the dictionary calculator, with a slider for \(Q\) that shows whether MC is above or below ATC and whether ATC is rising or falling.

## 18 Fixed costs vs. sunk costs

### Explanation
A **fixed** cost does not depend on \(Q\). A **sunk** cost is a fixed cost that is **not recoverable**: even if you shut down you cannot get it back. Samsung's R&D is sunk (you cannot ask researchers for their salaries back), but if Samsung can sell the patents, the cost is only partly sunk. In this course, unless stated otherwise, **fixed costs are assumed to be sunk**. (The textbook treats them as the same thing; the professor does not.)

The lesson: **ignore sunk costs**. People often fail to do so (the sunk cost fallacy). Only costs that change with your decision matter (the relevant-cost principle from Module 2).

### Formulas
None. A decision rule: compare the *remaining* (avoidable) cost with the expected revenue.

### Key terms
- **Fixed cost:** does not depend on the quantity produced.
- **Sunk cost:** a fixed cost that cannot be recovered.
- **Sunk cost fallacy:** letting money already spent drive a decision.
- **TA Week 6:** "total fixed cost is also called sunk cost: you pay it however many units you make."

### Worked examples
1. **Waterworld (1995).** Expected revenue about $150M (the projection was spot on). Budget and sunk costs at each stage:
   | When | Budget | Sunk |
   |---|---|---|
   | June | $100M | $16M |
   | September | $140M | $50M |
   | December | $175M | $100M |

   In December the colony sank. The relevant cost is only the **$75M** to finish (175 − 100), and $75M < $150M revenue. Finish: lose $25M. Stop: lose the $100M already spent. [Async lecture M3: Fixed Costs and Sunk Costs]

### Exam traps
- Counting the $100M already spent when deciding whether to finish.
- Treating "fixed" and "sunk" as always identical. In this course they are the same *by default*, but sunk is the non-recoverable part.

### Widget idea
**Finish or stop?** Inputs: total budget, sunk to date, expected revenue. Outputs: cost to finish, profit if finish, profit if stop (minus sunk), and a recommendation.

## 19 Economies of scale and scope

### Explanation
**Economies of scale:** average cost *falls* as output rises ("cheaper by the dozen"; the example shown in class is the Tesla Model 3, where cost per unit falls as weekly production rises). **Constant** economies of scale: average cost is the same at every output. **Diseconomies of scale:** average cost rises.

**Economies of scope:** one firm can produce a portfolio of related products more cheaply than separate firms would (producing iPods is cheaper if you already produce iPhones and iPads). **Scale is a cost concept; returns to scale is a technology concept.**

The iPhone also gives a nice elasticity link. With \(P = \$1{,}100\) and \(MC = \$500\), the markup rule \(P\left(1 - \frac{1}{E_d}\right) = MC\) gives \(E_d = 1.83\). Take-away: it is easier to calculate marginal cost than to estimate marginal revenue. And a good MC guess should include labor, shipping, customer service and warranty costs.

### Formulas
$$\text{Economies of scale: } \frac{TC}{Q} \text{ falls as } Q \text{ rises}$$
$$P\left(1 - \frac{1}{E_d}\right) = MC \;\Rightarrow\; E_d = \frac{P}{P - MC} = \frac{1100}{600} \approx 1.83$$

- \(E_d\): elasticity in absolute value (the slide writes it without the minus sign).

### Key terms
- **Economies of scale:** average cost falls with output.
- **Diseconomies of scale:** average cost rises with output.
- **Economies of scope:** one firm produces a portfolio of related products more cheaply than separate firms.

### Worked examples
1. **Huy Fong Foods (Sriracha).** $30,000 for 5,000 bottles: \(\frac{30{,}000}{5{,}000} = \$6\) per bottle. $50,000 for 10,000 bottles: \(\frac{50{,}000}{10{,}000} = \$5\). Average cost falls: economies of scale. [Practice site M3, G9]
2. **iPhone elasticity.** \(1100\left(1 - \frac{1}{E_d}\right) = 500\) gives \(1 - \frac{1}{E_d} = 0.4545\), so \(E_d \approx 1.83\). [In-person lecture M3]

### Exam traps
- Looking at *total* cost to decide diseconomies. Total cost rises whenever you make more; the test is **average** cost.
- Confusing scope (several products) with scale (more of the same product).
- Confusing economies of scale (cost) with returns to scale (production).

### Widget idea
**Scale checker.** Inputs: total cost at two output levels. Outputs: average cost at each and a label (economies, constant or diseconomies of scale).

## 20 Principle of cost effectiveness

### Explanation
When you have more than one input or more than one place to produce, do not just pick the cheapest. Compare **benefit to cost**: how much output you get per dollar spent. The automotive example: the wage varies a lot across countries, but so does productivity. The numbers are normalized so that Spain's productivity index is 100.

"Lo barato sale caro": the cheap option is the expensive one. Britain has a lower wage than the US ($13.74 vs. $16.98), but the US workers are so much more productive that the US gives more output per labor dollar. The rightmost column (productivity ÷ wage) tells you the "bang for the buck". Mexico is both cheapest and most cost-effective here, but that is not always true.

### Formulas
$$\text{Cost-effectiveness} = \frac{\text{benefit}}{\text{cost}} = \frac{\text{productivity index}}{\text{wage per hour}}$$

### Key terms
- **Principle of cost effectiveness:** choose the option with the highest benefit-to-cost ratio, not the lowest cost.
- **Productivity index:** output per hour, normalized (Spain = 100).

### Worked examples
The slide's table: wage (1), productivity index (2), and units of output per labor dollar (2)/(1):

| Country | Wage per hour (1) | Productivity (2) | (2)/(1) |
|---|---|---|---|
| Spain | $12.66 | 100 | 7.90 |
| Japan | $24.89 | 74 | 2.97 |
| France | $15.30 | 64 | 4.18 |
| U.S. | $16.98 | 61 | 3.59 |
| Italy | $16.32 | 50 | 3.06 |
| Germany | $25.10 | 46 | 1.83 |
| Britain | $13.74 | 44 | 3.20 |
| Mexico | $2.10 | 25 | 11.90 |

1. **Mexico** is the most cost-effective: 11.9 units of output per labor dollar. [Async lecture M3: Principle of Cost Effectiveness]
2. **U.S. vs. Britain.** Britain's wage is lower (13.74 vs. 16.98) but \(\frac{61}{16.98} = 3.59 > \frac{44}{13.74} = 3.20\). Going for the cheapest option would be an error. [Async lecture M3: Principle of Cost Effectiveness]
3. **Italy.** Productivity 50 means Italian workers produce half as much per hour as Spanish workers. [Async lecture M3: Principle of Cost Effectiveness]

(The flyer shows only some of these rows; the full table comes from the slide image.)

### Exam traps
- Choosing the lowest wage without checking productivity.
- Reading the productivity index as a dollar figure.

### Widget idea
**Cost-effectiveness ranker.** Inputs: a table of wages and productivity indexes. Output: ratio for each and a ranking.

## 21 TA takeaways: costs

### Explanation
From TA Office Hours Week 6, for the example \(TC = 10 + 5Q + 0.5Q^2\):
- **FC = 10**, **VC = \(5Q + 0.5Q^2\)**.
- **MC = \(5 + Q\)**.
- **AVC = \(5 + 0.5Q\)** (half of MC's slope: MC rises at slope 1, AVC at slope 0.5).
- **ATC = \(\frac{10}{Q} + 5 + 0.5Q\)**.
- The fixed cost is the term with no \(Q\); the derivative of a constant is 0.
- **MC = ATC at the minimum of ATC.** MC below ATC: ATC falls. MC above: ATC rises. Same for AVC.
- **AFC falls** as \(Q\) grows.
- GPA analogy: ATC is your overall GPA; MC is the grade in one more class.

### Formulas
$$MC = \frac{dTC}{dQ} = 5 + Q \qquad AVC = 5 + 0.5Q \qquad ATC = \frac{10}{Q} + 5 + 0.5Q$$

### Key terms
See sections 16 and 17.

### Worked examples
1. **Marginal cost.** \(TC = 10 + 5Q + 0.5Q^2\): constant 10 goes to 0, \(5Q\) goes to 5, \(0.5Q^2\) goes to \(Q\). \(MC = 5 + Q\). [TA session M3, Week 6; practice item t50]
2. **AVC.** \(VC = 5Q + 0.5Q^2\), divide by \(Q\): \(AVC = 5 + 0.5Q\). Fixed cost 10 appears only in ATC. [TA session M3, Week 6; practice item t51]
3. **Where does ATC bottom out?** (My algebra, from \(MC = ATC\).) \(5 + Q = \frac{10}{Q} + 5 + 0.5Q\) gives \(0.5Q = \frac{10}{Q}\), \(Q^2 = 20\), \(Q \approx 4.47\).

### Exam traps
- Including FC in AVC.
- Leaving the \(Q\) term at 0.5 when differentiating \(0.5Q^2\).
- Saying ATC is lowest where MC is lowest.

### Widget idea
Use the cost dictionary calculator with these coefficients as a preset.

## ✓ Sample Test Questions

### Explanation
Six sample-final questions test Module 3: Q1 (first-degree discrimination), Q4 and Q5 (a WTP table: simple price and flat fee), Q6 (private-value auctions), Q11 (what is *not* price discrimination) and Q25 (segment pricing and elasticities). Q4 and Q5 share a table of the Amazon Prime representative consumer's total WTP.

| Movies per year | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Total WTP ($) | 25 | 48 | 69 | 88 | 105 | 120 | 133 | 144 | 153 | 160 | 165 | 168 | 169 | 169 |
| Marginal WTP ($) | 25 | 23 | 21 | 19 | 17 | 15 | 13 | 11 | 9 | 7 | 5 | 3 | 1 | 0 |
| Price × movies ($) | 25 | 46 | 63 | 76 | 85 | 90 | 91 | 88 | 81 | 70 | 55 | 36 | 13 | 0 |

### Formulas
Marginal WTP of movie \(n\): \(WTP_n - WTP_{n-1}\) (differences of the total). At a per-movie price \(P\), the customer buys every movie whose marginal WTP is at least \(P\). Revenue \(= P \times Q\); with \(MC = 0\), profit = revenue.

### Key terms
Marginal WTP; flat fee; first-degree; price discrimination; private values.

### Worked examples
1. **Q1.** Under first-degree the quantity sold *increases*. "The quantity sold will decrease" is the incorrect statement, answer (e). [Sample final Q1]
2. **Q4.** Marginal WTP: 25, 23, 21, 19, 17, 15, 13, \(\dots\). Price $13: the customer buys 7 movies, revenue \(7 \times 13 = \$91\). That is the maximum of the "price × movies" row, so the best price is **$13**, answer (e). [Sample final Q4]
3. **Q5.** Flat fee $125, below the total value of $169 for 14 movies, so the customer buys. Incremental profit \(= 125 - 91 = \$34\), answer (b). [Sample final Q5]
4. **Q6.** (a) is true: in a first-price auction with more expected bidders, bid higher (class: one rival, value $10, optimal bid $5; with a third bidder, about $6.66). (b) is false: in a second-price auction you bid your true value. (c) false: revenue equivalence. (d) false: the expected revenue is the second-highest valuation. [Sample final Q6]
5. **Q11.** Business class vs. coach (versioning), weekday vs. weekend and last-minute fares (different prices to different groups for the same flight) are price discrimination. A complimentary beverage for everyone is not. Answer (c). [Sample final Q11]
6. **Q25.** Different elasticities in the two submarkets call for different prices, answer (b). Easy resale (c) undermines discrimination. [Sample final Q25]

### Exam traps
- Q4: choosing $169 (total value of all movies) or $0 (that is MC, not price).
- Q5: answering $125.
- Q6: mixing up the sealed-bid formats.
- Q11: the solution explains only (c). The weekday/weekend and last-minute cases are covered by the general definition (different prices for different groups of travelers).
- Q25: choosing (c).

## New: Pricing from a total-WTP table (marginal WTP)

### Explanation
A common exam format gives *total* willingness to pay for 1, 2, 3, ... units for one customer, instead of a demand curve. Convert to **marginal WTP** (the difference between consecutive totals) and read it as the demand curve: the customer buys a unit if its marginal WTP is at least the price. With \(MC = 0\), try each price, compute price times units bought, and pick the best. For a flat fee, compare the fee with the customer's *total* WTP.

### Formulas
$$\text{Marginal WTP}_n = \text{Total WTP}_n - \text{Total WTP}_{n-1}$$
$$\text{Simple pricing profit}(P) = (P - MC) \times \#\{n : \text{MWTP}_n \ge P\}$$
$$\text{Flat fee works if } \text{Fee} \le \text{Total WTP}$$

### Key terms
- **Marginal WTP:** what the \(n\)th unit is worth to the customer.
- **Total WTP:** the value of all units, the area under the demand curve.

### Worked examples
1. **Amazon Prime table.** See the table in the Sample Test Questions section: best simple price $13 (7 movies, $91). Flat fee of $125 earns $34 more. The maximum flat fee would be the total WTP of 14 movies, $169, which is $78 more than simple pricing's $91. (My arithmetic: \(169 - 91 = 78\).) [Sample final Q4 and Q5]

### Exam traps
- Using total WTP as a per-unit price.
- Using the MC ($0) as the price.
- Stopping at "maximum revenue per row" without checking the question (simple vs. flat).

### Widget idea
**WTP-table pricer.** Input: a total-WTP table and MC. Outputs: marginal WTP row, revenue and profit at each price, best simple price, and the maximum flat fee.

## New: Segment pricing vs. uniform pricing with arbitrage (US/Brazil problem)

### Explanation
A full Module 3 problem set question pulls several tools together. A firm sells in two countries with different demands and total costs. (1) Find the optimal price in each country with \(MR = MC\). (2) If the Brazilian price is lower, arbitrage appears. (3) Compare two options: keep segment pricing and pay a **monitoring fee**, or charge a single **uniform price** on the combined market. Choose the higher profit.

For the uniform price: add the two demand curves, add the total cost functions (the fixed costs add, but **MC stays the same**, \(5Q_A + 5Q_B = 5Q_T\)), then do the usual three steps and \(MR = MC\).

### Formulas
$$\text{Option 1 (segment, monitored): } \pi = \pi_{US} + \pi_{BR} - \text{monitoring fee}$$
$$\text{Option 2 (uniform): } \pi = TR(Q_T) - TC_T(Q_T) \text{ with } Q_T = Q_A + Q_B,\; MC_T = MC$$

### Key terms
- **Uniform price:** the same price in both markets.
- **Monitoring program:** the cost of preventing arbitrage.

### Worked examples
1. **US part.** Demand \(Q_A = 2{,}000{,}000 - 20{,}000P_A\), \(TC_A = 40{,}000{,}000 + 5Q_A\). \(P_A = 100 - \frac{Q_A}{20{,}000}\), \(MR = 100 - \frac{Q_A}{10{,}000} = 5\), \(Q_A^* = 950{,}000\), \(P_A^* = \$52.50\). Profit \(= 52.5 \times 950{,}000 - (40{,}000{,}000 + 5 \times 950{,}000) = 49{,}875{,}000 - 44{,}750{,}000 = \$5{,}125{,}000\). (The profit figure was computed from the setup; the session did not state it.) [TA session M3, Week 5]
2. **Brazil part.** Not worked in session. The TA said to do exactly the same steps with Brazil's demand and total cost, and expect a lower price than the US. No Brazil numbers are available in the materials beyond the demand's price coefficient (3,000; combined with the US 20,000 gives 23,000). [TA session M3, Week 5]

### Exam traps
- Writing the combined cost as \(10 \times Q_T\). Marginal cost stays 5.
- Forgetting to subtract the monitoring fee.
- Forgetting that each country uses its *own* cost function.

### Widget idea
**Segment vs. uniform tool** (see section 5).

## New: Price discrimination in the wild (FIFA 22) and skimming

### Explanation
The in-class group exercise: identify price discrimination in FIFA 22 for PC. Three hints. (1) Is there a single version? No: there are multiple editions at different prices (versioning). (2) How does the price change over time? The slides label one pattern "**skimming**" (a high price first, then lower) and another "random pricing", as seen on price trackers like camelcamelcamel. (3) Is the price the same in all countries? No: segment pricing by country.

This shows that the three forms can coexist for one product. It is also the basis for the corporate-project takeaway: "identify forms of price discrimination and/or propose new ones."

### Formulas
None.

### Key terms
- **Skimming:** charging a high price early, then lowering it (the label used on the slide).
- **Pricing over time:** a firm can sort customers by *how long they will wait*.

### Worked examples
1. **FIFA 22.** Versioning (editions; the slide shows $99.99 and $59.99), pricing over time (skimming and random price moves), segment pricing by country. [In-person lecture M3]
2. **Squatty Potty (Module 2).** Sharp price swings are evidence the seller was running price experiments. [Live class 10/17]

### Exam traps
- None specific. The slide gives only the labels and prices, not formulas.

### Widget idea
None needed.

---
**Gaps and notes for this module.**
- The flyer's Section 20 table is incomplete in the flyer; I filled all eight rows from the slide image.
- The Brazil half of the TA's problem was not worked in the materials, and the Q11 solution only explains option (c).
- The profit figures marked "my arithmetic" or "computed from the setup" are not stated in the sources.
- There is no worked numeric example for versioning (the TA said it is definition only).
