# -*- coding: utf-8 -*-
"""Formula boxes, definition boxes and widget placement for the HTML guide.

Everything here is copied or condensed from the five flyers in ../flyer/.
Nothing in this file is new course content. Keys are "m<module>:<start of the
section title, lowercase>" and are matched with str.startswith on the
normalized flyer heading.

Formula markup: [[num||den]] -> stacked fraction, _{x} -> subscript,
^{x} -> superscript. Each formula is (formula, where/notes).
Each definition is (term, definition).
"""

FORMULAS = {
 # ---------------- Module 1
 "m1:firm value": [
  ("Firm value = present discounted value of future profits", "Revenue minus cost, over time, discounted back to today."),
 ],
 "m1:marginal analysis": [
  ("Stop at MB = MC", "MB = marginal benefit, MC = marginal cost of the next unit."),
  ("MC of 2nd session = $48 − $26 = $22", "Not the $24 average."),
 ],
 "m1:consumer surplus": [
  ("CS = WTP − price paid", "WTP = willingness to pay (the most a customer would pay)."),
  ("CS (straight-line demand) = ½ × base × height", "Triangle under demand, above the price."),
 ],
 "m1:market equilibrium": [
  ("Q_{S} = Q_{D}", "Equilibrium: quantity supplied = quantity demanded."),
 ],
 "m1:mathematical representation": [
  ("Q = b + aP", "A line relating quantity Q and price P."),
  ("Demand: P = 5 − 0.005Q_{D}", "Inverse demand (price on the vertical axis)."),
  ("Supply: P = 1 + 0.005Q_{S}", "Inverse supply."),
  ("Equilibrium: Q_{D} = Q_{S}", "Set the two equations equal, solve for P, plug back in for Q."),
 ],
 # ---------------- Module 2
 "m2:what elasticity measures": [
  ("E = [[%ΔQ||%ΔP]]", "Reaction over the size of the shock. Unit-free."),
  ("Base-point: E = [[ [[Q_{1} − Q_{0}||Q_{0}]] || [[P_{1} − P_{0}||P_{0}]] ]]", "Two data points (P₀, Q₀), (P₁, Q₁)."),
  ("Arc: same, but divide by the averages of Q₀, Q₁ and of P₀, P₁", "Two data points."),
  ("Point: E = ([[dQ||dP]]) × ([[P||Q]])", "Whole demand curve, e.g. Q = a − bP."),
 ],
 "m2:income and cross-price": [
  ("Income elasticity = [[%ΔQ||%Δ income]]", "Normal > 0 · Luxury > 1 · Inferior < 0."),
  ("Cross-price elasticity = [[%ΔQ of my good||%ΔP of another good]]", "Substitute > 0 · Complement < 0."),
 ],
 "m2:own-price elasticity": [
  ("E = [[%ΔQ||%ΔP]] < 0", "Always negative (law of demand). Rivian R3: [[−40||11]] = −3.636."),
 ],
 "m2:elasticity changes along": [
  ("E = slope × [[P||Q]]", "Slope = number in front of P in Q = a − bP (constant). [[P||Q]] changes at every point."),
  ("Midpoint: E = −1 · above: E < −1 · below: −1 < E < 0", "Unit elastic · elastic · inelastic."),
 ],
 "m2:elasticity from a full demand": [
  ("E = ([[dQ||dP]]) × [[P||Q]]", "Use the demand function (Q on the left), not the inverse demand."),
  ("Q = A − B·P  ⇒  E = −B × [[P||Q]]", "Slope is −B."),
  ("d(constant) = 0 · d(bX) = b · d(cX²) = 2cX", "The calculus you need."),
 ],
 "m2:total revenue and elasticity": [
  ("TR = P × Q", "Total revenue."),
  ("%ΔTR ≈ %ΔP + %ΔQ", "Cheat code for small changes."),
 ],
 "m2:marginal revenue: the three-step": [
  ("MR = [[dTR||dQ]]", "Extra revenue from one more unit; slope of TR. Write TR = P × Q with P in terms of Q, then differentiate."),
  ("1) solve for P  2) TR = P × Q  3) differentiate", "Q = 1600 − 4P → P = 400 − 0.25Q → TR = 400Q − 0.25Q² → MR = 400 − 0.5Q."),
 ],
 "m2:marginal revenue and price": [
  ("MR = P × (1 − [[1||\u007cE\u007c]])", "Use the absolute value of E."),
  ("P = a − bQ  ⇒  MR = a − 2bQ", "Same intercept, twice as steep. P = 200 − Q → MR = 200 − 2Q."),
 ],
 "m2:profit maximization": [
  ("Profit = TR − TC", ""),
  ("[[d(Profit)||dQ]] = MR − MC = 0  ⇒  MR = MC", "“The bread and butter of this course.”"),
  ("P* = demand price at Q*", "Trap: plug Q* into the demand curve, not into MR."),
 ],
 "m2:markup rule": [
  ("P* = [[MC||(1 − [[1||\u007cE\u007c]])]]", "Combine MR = MC with MR = P(1 − [[1||\u007cE\u007c]]). Assumes |E| > 1."),
 ],
 "m2:estimating demand": [
  ("Q = 478.55 − 1.63P", "Airline route estimate. Q on the y-axis (dependent), P on the x-axis."),
  ("Point E = coefficient × [[P||Q]] = −1.63 × [[230||103.65]] = −3.617", ""),
 ],
 "m2:reading regression output": [
  ("\u007ct\u007c > 2 ⇔ significant (p-value < 0.05)", "R² = share of the variation explained."),
 ],
 "m2:opportunity cost": [
  ("Economic profit = accounting profit − opportunity cost", "Cindy: 100,000 − 150,000 = −$50,000."),
 ],
 # ---------------- Module 3
 "m3:first-degree": [
  ("Price_{i} = WTP_{i}; stop when WTP < MC", "Charge each customer exactly their WTP."),
 ],
 "m3:adding demand curves": [
  ("Q_{joint}(P) = Q_{SM}(P) + Q_{W}(P)", "Add quantities horizontally, price by price. Negative Q counts as 0."),
 ],
 "m3:volume pricing": [
  ("Flat fee (MC = 0) = area under demand = ½ × 20 × 20 = $200", "Netflix, P = 20 − Q."),
 ],
 "m3:two-part tariff": [
  ("Usage fee = MC", "TA rule."),
  ("Fixed fee = ½ × (choke price − MC) × Q", "Consumer surplus at that usage fee."),
  ("Single price: P* = demand price at Q*", "Trap: plug Q* into demand, not MR. MoviePass P = 20 − Q, MC = 10: Q* = 5, so P = $15 (MR would give $10)."),
 ],
 "m3:ta takeaways: pricing": [
  ("CS = ½ × base × height, height = choke price − price", "Choke price: Q demanded is 0."),
  ("Optimal price: MR = MC, then P from inverse demand", "MC is not the price."),
 ],
 "m3:auction formats": [
  ("Surplus = v_{i} − p if you win, 0 if not", "v = value, b = bid, p = price."),
 ],
 "m3:bidding in a first-price": [
  ("Pr(win) = [[B||10]]   Surplus if win = 10 − B", "Value $10, one rival uniform on $0–$10. Optimal B = 5."),
  ("3 bidders: Pr(win) = ([[B||10]])²", "Optimal bid 6.66."),
 ],
 "m3:the production function": [
  ("Q = F(K, L, M, …)", "K capital, L labor, M materials."),
  ("Cobb-Douglas: Q = A K^{α} L^{1−α}", "Not on problem sets or the exam."),
 ],
 "m3:short run, long run": [
  ("MP_{L} = [[ΔQ||ΔL]]", "Marginal product of labor."),
 ],
 "m3:returns to scale": [
  ("Double inputs → output ×2 constant · >2 increasing · <2 decreasing", "2 + 2 = 190 vs. 2 × 93 = 186 → increasing."),
 ],
 "m3:dictionary of costs": [
  ("TC = FC + VC", "FC = the constant term of TC. VC = every term of TC that has Q."),
  ("MC = [[ΔTC||ΔQ]] = [[dTC||dQ]]", "Differentiate TC, or take the change in TC between two quantities."),
  ("ATC = [[TC||Q]]   AFC = [[FC||Q]]   AVC = [[VC||Q]]", "TC, FC and VC come from splitting TC; Q = output. AVC is VC/Q, not MC/Q."),
 ],
 "m3:cost curves": [
  ("TC = 1000 + 100Q + 10Q²", ""),
  ("MC = 100 + 20Q   AVC = 100 + 10Q", ""),
  ("ATC = [[1000||Q]] + 100 + 10Q   AFC = [[1000||Q]]", "MC crosses ATC at the minimum of ATC."),
 ],
 "m3:economies of scale": [
  ("P(1 − [[1||E_{d}]]) = MC", "iPhone: P = $1,100, MC = $500 → E_d = 1.83."),
 ],
 "m3:principle of cost effectiveness": [
  ("[[Benefit||Cost]] = output per labor dollar", ""),
 ],
 "m3:ta takeaways: costs": [
  ("TC = 10 + 5Q + 0.5Q²: FC = 10, VC = 5Q + 0.5Q²", "Fixed cost = the term with no Q."),
  ("MC = 5 + Q   AVC = 5 + 0.5Q   ATC = [[10||Q]] + 5 + 0.5Q", "MC = ATC at the minimum of ATC."),
 ],
 # ---------------- Module 4
 "m4:four market structures": [
  ("MR = MC", "Whatever the structure."),
 ],
 "m4:price taker vs. price searcher": [
  ("Price taker: MR = P", "Extra revenue P₀(Q₁ − Q₀) ÷ (Q₁ − Q₀) = P₀."),
  ("Price searcher: MR < P", "Linear demand: MR has the same intercept, twice the slope."),
  ("Danielle: MC = 2 + 5Q = 602  ⇒  Q = 120 tons", "TC(Q) = 2Q + 2.5Q², market price $602."),
 ],
 "m4:perfect competition: short run": [
  ("Q* where MR = MC (MR = P)", "MR = P for a price taker. MC = dTC/dQ: differentiate TC."),
  ("Profit = (P − ATC) × Q*", "ATC = TC/Q at Q*. Same as P × Q* − TC."),
  ("Operate if P > AVC · Shut down if P < AVC", "Fixed cost is sunk. At P = AVC assume the firm operates."),
 ],
 "m4:perfect competition: long run": [
  ("P* = min LATC = LMC, profit = 0", "Long-run equilibrium."),
  ("Set ATC = MC to find min ATC", "Tree removal: Q² = 10,000 → Q = 100, P = $220."),
 ],
 "m4:monopoly": [
  ("MR = MC, then read P* off demand", ""),
  ("Profit = (P* − ATC) × Q*", ""),
 ],
 "m4:monopolistic competition": [
  ("Long run: entry stops when P = ATC", "Zero profit."),
 ],
 "m4:oligopoly: cournot": [
  ("Residual demand: P = 100 − Q_{A} − Q_{B}", ""),
  ("MR = 100 − Q_{B} − 2Q_{A} = MC = 10", ""),
  ("Reaction: Q_{A} = 45 − 0.5Q_{B}", "Equilibrium: Q_A = Q_B = 30, Q_M = 60, P = 40."),
 ],
 "m4:oligopoly: bertrand": [
  ("Undercut until P = MC", "P = 10, 45 units each, zero profit."),
 ],
 "m4:regulation": [
  ("CS = ½ × Q × (choke price − P)", "Area below demand, above the price."),
  ("PS = ½ × Q × (P − supply intercept)", "Area above supply, below the price."),
  ("DWL = ½ × (Q* − Q) × (WTP − cost)", "Avocados: ½ × (20 − 16) × (38 − 26) = 24."),
 ],
 "m4:taxes": [
  ("P_{B} = P_{S} + t", "Per-unit tax t. Buyers pay P_B, sellers keep P_S."),
  ("Revenue = t × Q   DWL = B + D", "t = 12: Q = 16, P_B = 38, P_S = 26, revenue 192, DWL 24."),
 ],
 # ---------------- Module 5
 "m5:measuring market power": [
  ("HHI = s_{1}² + s_{2}² + … + s_{N}²", "s_i (0 to 1) = market share of firm i. 0 < HHI < 1."),
 ],
 "m5:switching costs": [
  ("Samsung max price falls by exactly $X", "X = switching cost; Samsung must match Apple's consumer surplus."),
 ],
 "m5:ta takeaways": [
  ("Competitive: Demand = MC  ⇒  Q_{PC}, P_{PC}", ""),
  ("Monopoly: MR = MC  ⇒  Q_{M}, then P_{M} from demand", ""),
  ("Profit = (P_{M} − MC) × Q_{M}", "Since ATC = MC."),
 ],
}

DEFINITIONS = {
 "m1:think like an economist": [
  ("Economics", "How individuals and firms make choices. This course is microeconomics."),
  ("Model", "Always wrong, sometimes useful. Like a map: less detail, easier to navigate."),
  ("Homo economicus", "100% selfish, 100% rational, 100% informed. A simplifying assumption."),
 ],
 "m1:firm value": [
  ("Firm value", "Present discounted value of future profits."),
 ],
 "m1:marginal analysis": [
  ("Marginal analysis", "Isolate one choice; compare the extra benefit and extra cost of the next unit."),
 ],
 "m1:supply and demand": [
  ("Inverse demand", "Price as a function of quantity (the line drawn with P on the vertical axis)."),
 ],
 "m1:willingness to pay": [
  ("Willingness to pay (WTP)", "The most a customer would pay."),
  ("Law of demand", "Line people up from highest WTP to lowest: a downward staircase."),
 ],
 "m1:consumer surplus": [
  ("Consumer surplus", "Willingness to pay − price paid. Happiness left over after paying."),
 ],
 "m1:market equilibrium": [
  ("Equilibrium", "The price and quantity where quantity supplied = quantity demanded. Unique."),
  ("Invisible hand", "The stabilizing force that pushes price back to equilibrium."),
 ],
 "m1:comparative statics": [
  ("Comparative statics", "Change one factor, hold everything else constant, compare the new equilibrium with the old one."),
 ],
 "m1:change in quantity demanded": [
  ("Change in quantity demanded", "Movement along D. Cause: the good’s own price changes."),
  ("Change in demand", "The whole curve shifts. Cause: anything other than P (income, substitutes, complements, tastes, buyers, expectations)."),
 ],
 "m2:what elasticity measures": [
  ("Elasticity", "Sensitivity: how much one variable reacts when another one changes."),
 ],
 "m2:income and cross-price": [
  ("Normal / luxury / inferior good", "Income elasticity > 0 / > 1 / < 0."),
  ("Substitutes / complements", "Cross-price elasticity > 0 / < 0."),
 ],
 "m2:own-price elasticity": [
  ("Own-price elasticity", "How much quantity demanded changes when the good’s own price changes. Always negative."),
 ],
 "m2:elasticity changes along": [
  ("Elastic / unit elastic / inelastic", "E < −1 / E = −1 / −1 < E < 0."),
  ("Perfectly elastic / perfectly inelastic", "Horizontal demand, E = −∞ / vertical demand, E = 0."),
 ],
 "m2:total revenue and elasticity": [
  ("Total revenue", "TR = P × Q. Elastic: price ↑, TR ↓. Inelastic: price ↑, TR ↑."),
 ],
 "m2:marginal revenue: the three-step": [
  ("Marginal revenue", "Extra revenue from one more unit = [[dTR||dQ]], the slope of total revenue."),
 ],
 "m2:markup rule": [
  ("Iso-elastic demand", "Same elasticity at every point. Linear demand has a different E at each point."),
 ],
 "m2:estimating demand": [
  ("OLS (linear regression)", "Finds the line with the smallest sum of squared errors."),
 ],
 "m2:reading regression output": [
  ("Coefficient", "If X rises 1 unit, Q rises or falls by [coefficient] units, holding the other variables constant."),
  ("t Stat", "|t| > 2 means significant (same test: p-value < 0.05)."),
  ("R²", "Share of the variation in demand explained (airline: 0.58 = 58%)."),
 ],
 "m2:opportunity cost": [
  ("Opportunity cost", "The value of the next best alternative. Often implicit."),
  ("Relevant costs", "Costs that change across your options. Costs common to every option cancel out."),
  ("Accounting vs. economic profit", "Accounting: taxes and net worth. Economic: whether to invest or open a store."),
 ],
 "m3:simple vs. complex pricing": [
  ("Simple pricing", "One price per unit, no matter how many, where, or when."),
  ("Complex pricing", "Any strategy with more than a single price."),
 ],
 "m3:first-degree": [
  ("First-degree price discrimination", "Charge each customer exactly their willingness to pay."),
 ],
 "m3:segment pricing": [
  ("Segment pricing (third-degree)", "Split demand into groups and charge each its own price; higher price for the less elastic group."),
 ],
 "m3:versioning": [
  ("Versioning (second-degree)", "Two versions, premium for inelastic buyers and basic for elastic buyers; customers self-select."),
 ],
 "m3:impediments": [
  ("Arbitrage", "Discount buyers resell to inelastic buyers."),
 ],
 "m3:ta takeaways: pricing": [
  ("Choke price", "The price where quantity demanded is 0."),
 ],
 "m3:two-part tariff": [
  ("Two-part tariff", "A fixed fee plus a per-unit usage fee (usage fee = MC)."),
 ],
 "m3:auction formats": [
  ("English / Dutch", "Bids go up in public / price falls until someone buys."),
  ("Second-price / first-price sealed", "Best bid wins, pays 2nd best / pays own bid."),
  ("Revenue equivalence theorem", "Private values, rational risk-neutral bidders: all formats give the same expected revenue."),
 ],
 "m3:private vs. common values": [
  ("Private values", "Buyers differ in how much they like the good (art)."),
  ("Common values", "Same true value, but nobody knows it (oil field)."),
  ("Winner’s curse", "In common-value auctions the wildest over-estimate wins and loses money."),
 ],
 "m3:the production function": [
  ("Production function", "Q = F(K, L, M, …): output from capital, labor, materials."),
 ],
 "m3:short run, long run": [
  ("Long run / short run", "All inputs can change / at least one input is fixed."),
  ("Diminishing marginal returns", "With capital fixed, MP_L stays positive but falls."),
 ],
 "m3:returns to scale": [
  ("Returns to scale", "Long run, production side: double all inputs and compare output."),
 ],
 "m3:dictionary of costs": [
  ("Fixed vs. variable cost", "Variable means “variable with respect to quantity.”"),
 ],
 "m3:fixed costs vs. sunk costs": [
  ("Fixed cost", "Does not depend on Q."),
  ("Sunk cost", "Fixed and not recoverable. Ignore it (sunk cost fallacy)."),
 ],
 "m3:economies of scale": [
  ("Economies of scale", "Average cost falls as output rises. Diseconomies: average cost rises."),
  ("Economies of scope", "One firm makes a portfolio of related products more cheaply than separate firms."),
 ],
 "m3:principle of cost effectiveness": [
  ("Cost effectiveness", "Compare benefit to cost (output per dollar), not just the cheapest input."),
 ],
 "m4:four market structures": [
  ("Long run", "Enough time to change all factors and for new firms to enter."),
  ("Economic profit", "“Zero” still covers the opportunity cost of capital and labor."),
 ],
 "m4:price taker vs. price searcher": [
  ("Price taker", "Output is a tiny fraction of the market, so it faces a horizontal demand at the market price. MR = P."),
  ("Price searcher", "Everyone else: change quantity and the price changes. Downward demand, MR < P."),
 ],
 "m4:perfect competition: short run": [
  ("Shut-down rule", "Operate if P > AVC, shut down if P < AVC."),
  ("Firm supply", "The MC curve above minimum AVC, zero below."),
 ],
 "m4:monopoly": [
  ("Monopoly", "One seller, barriers to entry (a patent or exclusive rights)."),
 ],
 "m4:monopolistic competition": [
  ("Monopolistic competition", "Many firms, a bit of differentiation, no barriers."),
 ],
 "m4:oligopoly: cournot": [
  ("Oligopoly", "Few firms, barriers to entry, interdependent decisions."),
  ("Cournot", "Firms pick quantities at the same time."),
  ("Reaction function", "A firm’s best quantity for each quantity of its rival."),
 ],
 "m4:oligopoly: bertrand": [
  ("Bertrand", "Firms pick prices; buyers choose where to buy."),
 ],
 "m4:game theory": [
  ("Best response", "The optimal action given a hypothetical action by the others."),
  ("Dominant strategy", "An action that is a best response to every action of the others."),
  ("Nash equilibrium", "A combination of actions where no player wants to deviate."),
 ],
 "m4:cournot as a game": [
  ("Tacit collusion", "Competitors “cooperate” without communicating. Not necessarily illegal."),
  ("Explicit collusion", "Firms communicate (price fixing). Illegal per se."),
 ],
 "m4:regulation": [
  ("Consumer surplus", "Area below demand, above the price."),
  ("Producer surplus", "Area above supply, below the price."),
  ("Deadweight loss", "Surplus captured by no one because fewer units trade than the efficient quantity."),
 ],
 "m4:incidence": [
  ("Remittance ≠ incidence", "Who sends the check does not matter; incidence falls on the more inelastic side."),
 ],
 "m5:measuring market power": [
  ("Herfindahl index (HHI)", "Counts firms but weights them by market share."),
 ],
 "m5:define the market first": [
  ("Market definition", "Market power depends on how you define the market."),
 ],
 "m5:barriers to entry": [
  ("Natural monopoly", "Economies of scale make many providers too costly; usually regulated."),
  ("Network externalities", "Value depends on others using it."),
 ],
 "m5:switching costs": [
  ("Switching cost", "The cost customers pay to switch brands."),
 ],
 "m5:asymmetric information": [
  ("Asymmetric information", "One party knows something the other doesn’t."),
  ("Principal-agent", "The agent acts; the principal is affected by the action."),
  ("Moral hazard", "Needs (1) private information about the action and (2) conflicting preferences."),
 ],
 "m5:insurance and moral hazard": [
  ("Moral hazard (insurance)", "Insurance removes the financial consequences of a risky action, so people take more risk."),
 ],
 "m5:adverse selection": [
  ("Adverse selection", "Asymmetric information between buyers and sellers; good types drop out (unravelling)."),
  ("Screening / risk pooling", "Health insurance fixes for adverse selection."),
 ],
}

# Widgets: section key -> list of (widget type, json-able config)
WIDGETS = {
 "m1:supply and demand": [("sd", {"a": 5, "b": 0.005, "c": 1, "d": 0.005, "qmax": 1000, "pmax": 7,
     "src": "Flyer §9: Demand P = 5 − 0.005Q, Supply P = 1 + 0.005Q"})],
 "m1:consumer surplus": [("surplus", {"a": 5, "b": 0.005, "c": 1, "d": 0.005, "qmax": 1000, "pmax": 6, "p0": 3,
     "src": "Flyer §9 curves: Demand P = 5 − 0.005Q, Supply P = 1 + 0.005Q"})],
 "m1:comparative statics": [("sd", {"a": 5, "b": 0.005, "c": 1, "d": 0.005, "qmax": 1000, "pmax": 7, "noprobe": True,
     "src": "Flyer §9 curves. Shift one or both and compare"})],
 "m2:elasticity changes along": [("elastic", {"a": 2.5, "b": 0.25, "qmax": 10,
     "src": "TA example Q = 10 − 4P (inverse: P = 2.5 − 0.25Q)"})],
 "m2:marginal revenue: the three-step": [("mrcalc", {"A": 1600, "B": 4, "q": 9,
     "src": "Slides: Q = 1600 − 4P"})],
 "m2:profit maximization": [("profit", {"src": "Sample final Q15: TR = 50Q − 0.5Q², TC = 100 + 2Q²"})],
 "m2:markup rule": [("markup", {"mc": 10, "e": 2, "src": "Slides: MC = $10, E = −2 → P = $20"})],
 "m3:bidding in a first-price": [("auction", {"src": "Value $10, rivals bid uniformly on $0–$10"})],
 "m3:cost curves": [("costs", {"fc": 1000, "b": 100, "c": 10, "src": "TC = 1000 + 100Q + 10Q²"})],
 "m4:price taker vs. price searcher": [("taker", {"src": "Taker: Danielle, TC = 2Q + 2.5Q², P = $602. Searcher: P = 100 − Q, MC = 10 (Module 4 §7–8)"})],
 "m4:oligopoly: cournot": [("cournot", {"src": "P = 100 − Q_A − Q_B, MC = 10"})],
 "m4:game theory": [("game", {"preset": "pd"})],
 "m4:cournot as a game": [("game", {"preset": "cournot"})],
 "m4:regulation": [("surplus", {"a": 70, "b": 2, "c": 10, "d": 1, "qmax": 35, "pmax": 70, "p0": 30,
     "src": "Avocados: D: P = 70 − 2Q, S: P = 10 + Q"})],
 "m4:taxes": [("tax", {"a": 70, "b": 2, "c": 10, "d": 1, "t": 12, "src": "TA Week 8 avocados: D: P = 70 − 2Q, S: P = 10 + Q"})],
 "m1:firm value": [("value", {"src": "Formula from the course slide (via UCLA Buddy). The starting profits are placeholders, not course numbers: type your own."})],
 "m2:what elasticity measures": [("twopoint", {"src": "TA example: (P₀, Q₀) = (2, 10), (P₁, Q₁) = (5, 2)"})],
 "m2:total revenue and elasticity": [("revchange", {"src": "Flyer table: P = $10, Q = 100, price 10 → 11"})],
 "m3:two-part tariff": [("tariff", {"src": "Netflix / MoviePass: P = 20 − Q. MC = 10 is the MoviePass case"})],
 "m3:fixed costs vs. sunk costs": [("sunk", {"src": "Waterworld, December: budget $175M, sunk $100M, revenue $150M"})],
 "m5:measuring market power": [("hhi", {"src": "Search engine ad revenue"})],
}

# ------------------------------------------------------------------ search: course concept map
# Each group is a set of terms that count as the same idea when searching. Terms match whole
# words / phrases (case-insensitive). Short ALL-CAPS acronyms (MC, MR, CS ...) only match when
# written in capitals, so "cs" inside a word or a lowercase "e" never triggers them.
# Built from the acronyms and terms used in the five flyers and UCLA Buddy's content/*.md.
SYNONYMS = [
    ["MC", "marginal cost"],
    ["MR", "marginal revenue"],
    ["MB", "marginal benefit"],
    ["TR", "total revenue"],
    ["TC", "total cost"],
    ["FC", "fixed cost"],
    ["VC", "variable cost"],
    ["ATC", "average total cost"],
    ["AVC", "average variable cost"],
    ["AFC", "average fixed cost"],
    ["LATC", "long-run average cost", "long run average cost"],
    ["LMC", "long-run marginal cost"],
    ["CS", "consumer surplus"],
    ["PS", "producer surplus"],
    ["DWL", "deadweight loss", "dead weight loss"],
    ["WTP", "willingness to pay"],
    ["ε", "elasticity", "price elasticity", "own-price elasticity"],
    ["Ed", "elasticity of demand"],
    ["HHI", "Herfindahl", "Herfindahl index", "concentration", "market concentration"],
    ["MP", "MPL", "marginal product", "marginal product of labor"],
    ["OLS", "regression", "linear regression", "least squares"],
    ["NPV", "present discounted value", "present value", "discounted"],
    ["PC", "perfect competition", "perfectly competitive"],
    ["QM", "monopoly quantity"],
    ["price searcher", "market power", "downward-sloping demand", "downward sloping demand"],
    ["price taker", "perfect competition", "perfectly competitive", "P = MR", "horizontal demand", "flat demand"],
    ["market power", "monopoly", "concentration"],
    ["Lerner", "Lerner index", "markup", "markup rule", "Ramsey", "Ramsey pricing"],
    ["Cournot", "oligopoly", "reaction function", "quantity competition"],
    ["Bertrand", "oligopoly", "price competition", "undercutting"],
    ["oligopoly", "Cournot", "Bertrand", "few firms"],
    ["Nash", "Nash equilibrium", "best response", "dominant strategy"],
    ["R²", "R squared", "R-squared", "goodness of fit"],
    ["break even", "breakeven quantity", "break-even quantity"],
    ["adding demand", "adding demand curves", "horizontal sum", "joint demand", "total demand"],
    ["dominant strategy", "Nash", "prisoner's dilemma", "prisoners dilemma"],
    ["game theory", "payoff table", "payoff matrix", "Nash"],
    ["collusion", "cartel", "price fixing", "tacit collusion", "explicit collusion"],
    ["asymmetric information", "adverse selection", "moral hazard", "principal-agent", "hidden information"],
    ["adverse selection", "lemons", "used cars", "unravelling", "screening", "risk pooling"],
    ["moral hazard", "hidden action", "principal-agent", "incentives"],
    ["principal-agent", "principal agent", "agent", "principal"],
    ["two-part tariff", "flat fee", "usage fee", "fixed fee", "entry fee", "membership fee", "access fee", "volume pricing"],
    ["third-degree", "third degree", "segment pricing", "price discrimination"],
    ["second-degree", "second degree", "versioning", "self-selection"],
    ["first-degree", "first degree", "perfect price discrimination", "perfect discrimination"],
    ["price discrimination", "first-degree", "second-degree", "third-degree", "segment pricing", "versioning"],
    ["iso-elastic", "constant elasticity", "constant-elasticity"],
    ["sunk cost", "sunk"],
    ["opportunity cost", "forgone", "relevant cost", "economic profit"],
    ["comparative statics", "shift", "demand shift", "supply shift"],
    ["equilibrium", "market equilibrium", "Qd = Qs"],
    ["choke price", "choke"],
    ["auction", "English auction", "Dutch auction", "first-price", "second-price", "sealed bid", "bidding"],
    ["winner's curse", "common value", "common values"],
    ["switching cost", "switching costs", "lock-in"],
    ["barriers to entry", "barrier to entry", "barriers", "patents", "network externalities"],
    ["natural monopoly", "economies of scale"],
    ["returns to scale", "constant returns", "increasing returns", "decreasing returns"],
    ["economies of scale", "economies of scope", "scale"],
    ["shut down", "shut-down", "shutdown", "shut down rule"],
    ["minimum wage", "price floor"],
    ["price ceiling", "rent control"],
    ["incidence", "tax incidence", "tax burden", "who bears the tax"],
    ["tax", "per-unit tax", "taxes"],
    ["tariff", "tariffs", "import tax"],
    ["firm value", "value of the firm", "profit stream"],
    ["marginal analysis", "margin", "MB = MC"],
    ["homo economicus", "rational", "incentives"],
]

MODULE_TOPICS = {1: 'Demand/Supply', 2: 'Elasticity/MR', 3: 'Pricing/Costs', 4: 'Markets/Games', 5: 'Power/Info'}

FINDER = [
    ('Demand or supply shifts: which way do P and Q move?', 'm1-s8', ['m1-equilibrium']),
    ('Demand and supply equations: find the equilibrium', 'm1-s9', ['m1-equilibrium', 'm1-flip-line']),
    ('Firm value, present value of profits', 'm1-s2', []),
    ('Cost table: marginal cost, marginal benefit', 'm1-s3', ['m1-marginal']),
    ('WTP list: quantity demanded, consumer surplus', 'm1-s6', ['m1-consumer-surplus']),
    ('Two prices and two quantities: elasticity', 'm2-s3', ['m2-elasticity-percent']),
    ('Demand equation and one point: elasticity', 'm2-s5', ['m2-elasticity-point']),
    ('Income or cross-price elasticity', 'm2-s2', ['m2-elasticity-income', 'm2-elasticity-cross']),
    ('Price changes by x%: new Q and revenue', 'm2-s6', ['m2-elasticity-predict']),
    ('Price and elasticity: raise or lower the price?', 'm2-s8', ['m2-markup-mr']),
    ('Markup rule: price from MC and elasticity', 'm2-s10', ['m2-markup-price', 'm2-markup-elasticity']),
    ('Linear demand and MC: best price and quantity', 'm2-s9', ['m2-linear-demand-best-price']),
    ('TR & TC equations', 'm2-s9', ['m2-linear-demand-tr-tc']),
    ('Excel regression table', 'm2-s12', ['m2-regression']),
    ('Break-even quantity', 'm2-n1', ['m2-breakeven']),
    ('Economic vs. accounting profit', 'm2-s15', ['m2-economic-profit']),
    ('Revenue-max vs. profit-max price, choke price', 'm2-n2', ['m2-revenue-max']),
    ('Two segments or countries: segment pricing, arbitrage', 'm3-s3', ['m3-segment-pricing-linear', 'm3-segment-pricing-elasticity']),
    ('Adding demand curves (joint demand)', 'm3-s6', ['m3-add-demand']),
    ('WTP table / flat fee', 'm3-n1', ['m3-two-part-tariff-wtp']),
    ('Two-part tariff: entry fee plus usage fee', 'm3-s8', ['m3-one-customer', 'm3-two-part-tariff-groups']),
    ('Auction: how much to bid', 'm3-s11', []),
    ('Production: marginal product, returns to scale', 'm3-s15', ['m3-production']),
    ('Cost curves: ATC, AVC, MC from TC', 'm3-s17', ['m3-cost-curves']),
    ('Benefit per dollar: cost-effectiveness', 'm3-s20', ['m3-cost-effectiveness']),
    ('Sunk cost: finish or stop?', 'm3-s18', ['m3-sunk-cost']),
    ('AFC/AVC/ATC/MC table', 'm4-s3', ['m4-cost-table']),
    ('Price taker: P = MC and profit', 'm4-s3', ['m4-price-taker']),
    ('Operate or shut down?', 'm4-s3', ['m4-operate-shutdown']),
    ('Monopoly vs. competition, deadweight loss', 'm4-s11', ['m4-monopoly-vs-competition', 'm4-surplus']),
    ('Per-unit tax or tariff: who pays?', 'm4-s12', ['m4-tax-incidence']),
    ('Price floor, minimum wage', 'm4-s13', []),
    ('Cournot or Bertrand duopoly', 'm4-s7', ['m4-cournot']),
    ('2\u00d72 payoff matrix / Nash', 'm4-s9', ['m4-game-2x2']),
    ('Guess 2/3 of the average (beauty contest)', 'm4-n2', ['m4-beauty-contest']),
    ('HHI / market share', 'm5-s1', ['m5-hhi']),
    ('Switching costs: the challenger\u2019s price', 'm5-s5', []),
    ('Commission, principal-agent', 'm5-s8', ['m5-realtor']),
    ('Adverse selection: used cars, insurance', 'm5-s11', ['m5-adverse-selection']),
]

TERMS = [
    dict(name='AVC', aka=['average variable cost'],
         means='Average variable cost: the variable cost per unit of output.',
         formula='AVC = VC / Q',
         inputs='VC = the terms of TC that contain Q; Q = output.',
         card='m3-s17', calc='m3-cost-curves', also=['m4-s3', 'm4-operate-shutdown']),
    dict(name='VC', aka=['variable cost'],
         means='Variable cost: the part of total cost that changes with output.',
         formula='VC = TC - FC',
         inputs='TC = total cost; FC = the constant term of TC. VC = every term of TC that contains Q.',
         card='m3-s17', calc='m3-cost-curves', also=['m4-s3', 'm4-operate-shutdown']),
    dict(name='FC', aka=['fixed cost'],
         means='Fixed cost: the part of total cost that does not change with output.',
         formula='FC = TC - VC',
         inputs='FC = the constant term of TC (no Q). If only AFC is given, FC = AFC x Q.',
         card='m3-s16', calc='m3-cost-curves'),
    dict(name='MC', aka=['marginal cost'],
         means='Marginal cost: the extra cost of producing one more unit.',
         formula='MC = dTC/dQ = ΔTC/ΔQ',
         inputs='Differentiate TC with respect to Q, or take the change in TC between two output levels.',
         card='m3-s16', calc='m3-cost-curves'),
    dict(name='ATC', aka=['average total cost', 'average cost'],
         means='Average total cost: total cost per unit of output.',
         formula='ATC = TC / Q = AFC + AVC',
         inputs='TC = total cost; Q = output.',
         card='m3-s16', calc='m3-cost-curves'),
    dict(name='AFC', aka=['average fixed cost'],
         means='Average fixed cost: fixed cost per unit of output. It falls as Q rises.',
         formula='AFC = FC / Q',
         inputs='FC = the constant term of TC; Q = output.',
         card='m3-s16', calc='m3-cost-curves'),
    dict(name='MR', aka=['marginal revenue'],
         means='Marginal revenue: the extra revenue from selling one more unit. It is the slope of TR.',
         formula='MR = dTR/dQ',
         inputs='Differentiate TR with respect to Q. For P = a - bQ, MR = a - 2bQ.',
         card='m2-s7', calc='m2-linear-demand-tr-tc'),
    dict(name='AR', aka=['average revenue'],
         means='Average revenue: revenue per unit, which is the price.',
         formula='AR = TR / Q = P',
         inputs='TR = P x Q, so TR/Q = P. MR = dTR/dQ is different: it is the slope of TR.',
         card='m2-s6', calc=''),
    dict(name='CS', aka=['consumer surplus'],
         means='Consumer surplus: willingness to pay minus the price paid, summed over units bought.',
         formula='CS = ½ x Q x (choke price - P)',
         inputs='Choke price = the demand intercept (price at Q = 0); P = price paid; Q = quantity bought.',
         card='m1-s6', calc='m1-consumer-surplus'),
    dict(name='PS', aka=['producer surplus'],
         means='Producer surplus: the price received minus the cost of producing, summed over units sold.',
         formula='PS = area above supply and below price',
         inputs='Supply = the sellers\' minimum price for each unit.',
         card='m4-s11', calc='m4-surplus'),
    dict(name='DWL', aka=['deadweight loss', 'dead weight loss'],
         means='Deadweight loss: the surplus lost when quantity is not at the efficient level.',
         formula='DWL = ½ x (Q efficient - Q actual) x price gap',
         inputs='Price gap = demand price minus supply price at the actual quantity.',
         card='m4-s11', calc='m4-surplus'),
    dict(name='HHI', aka=['herfindahl', 'herfindahl index', 'herfindahl-hirschman index'],
         means='Herfindahl-Hirschman index: market concentration, the sum of squared market shares.',
         formula='HHI = s1² + s2² + … + sN²',
         inputs='s = each firm\'s market share. Use decimals for the 0 to 1 index, or percentages for the 0 to 10,000 index.',
         card='m5-s1', calc='m5-hhi'),
    dict(name='Elasticity', aka=['price elasticity', 'own-price elasticity', 'elasticity of demand'],
         means='Elasticity: how much quantity responds to a change in price, as a ratio of percent changes.',
         formula='E = %ΔQ / %ΔP = (dQ/dP) x (P/Q)',
         inputs='%ΔQ and %ΔP = percent changes in quantity and price; dQ/dP = slope of demand with Q on the left.',
         card='m2-s1', calc='m2-elasticity-percent'),
    dict(name='Income elasticity', aka=['elasticity of income'],
         means='Income elasticity: how much quantity responds to a change in income.',
         formula='E income = %ΔQ / %Δincome',
         inputs='%ΔQ = percent change in quantity; %Δincome = percent change in income.',
         card='m2-s2', calc='m2-elasticity-income'),
    dict(name='Cross-price elasticity', aka=['cross price elasticity'],
         means='Cross-price elasticity: how much quantity of one good responds to a change in the price of another good.',
         formula='E cross = %ΔQ of my good / %ΔP of another good',
         inputs='Positive = substitutes; negative = complements.',
         card='m2-s2', calc='m2-elasticity-cross'),
    dict(name='Two-part tariff', aka=['two part tariff'],
         means='Two-part tariff: a fixed entry fee plus a per-unit usage fee.',
         formula='Usage fee = MC; entry fee = consumer surplus at that usage fee',
         inputs='MC = marginal cost; the entry fee is the customer\'s surplus when the usage price equals MC.',
         card='m3-s8', calc='m3-two-part-tariff-groups'),
    dict(name='Choke price', aka=['choke'],
         means='Choke price: the price at which quantity demanded falls to zero. It is the demand intercept.',
         formula='P choke = a in P = a - bQ',
         inputs='a = the price intercept of inverse demand.',
         card='m2-n3', calc=''),
    dict(name='Shutdown', aka=['shut down', 'shut-down', 'shutdown rule', 'shut-down rule', 'operate or shut down'],
         means='Shut-down rule: in the short run, operate if price covers average variable cost.',
         formula='Operate if P ≥ AVC; shut down if P < AVC',
         inputs='P = market price; AVC = VC/Q at the output where P = MC. Fixed cost is sunk.',
         card='m4-s3', calc='m4-operate-shutdown', also=['m3-s17', 'm3-cost-curves']),
    dict(name='Nash equilibrium', aka=['nash'],
         means='Nash equilibrium: a pair of strategies where neither player wants to change, given the other\'s choice.',
         formula='Each player\'s strategy is a best response to the other\'s',
         inputs='Payoffs come from the game table; is each cell a best response for both?',
         card='m4-s9', calc='m4-game-2x2'),
    dict(name='TR', aka=['total revenue'],
         means='Total revenue: price times quantity sold.',
         formula='TR = P x Q',
         inputs='P = price; Q = quantity sold.',
         card='m2-s6', calc=''),
    dict(name='TC', aka=['total cost'],
         means='Total cost: fixed cost plus variable cost.',
         formula='TC = FC + VC',
         inputs='FC = the constant term; VC = every term with Q.',
         card='m3-s16', calc='m3-cost-curves'),
]
TERM_NOTATION = {'tr/q': 'AR', 'dtr/dq': 'MR', 'dtc/dq': 'MC', 'tc/q': 'ATC', 'vc/q': 'AVC', 'fc/q': 'AFC'}
