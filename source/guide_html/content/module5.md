# Module 5: Market power, asymmetric information and review of course themes (expanded study guide content)

<!-- Heading convention: every "## " heading copies the flyer's section title, with the flyer's section number in front (the TA takeaways box in the flyer has no number, so its heading has none). Headings that start with "New:" are topics the course covers that the flyer lacks. -->
<!-- Sources: Module 5 async slides and captions (barriers to entry, switching costs, principal-agent, solutions, moral hazard and incentives, insurance), in-person Week 5 slides, live-class captions from Nov 21, TA Office Hour 8 (slides and transcript), sample final with solutions, TA practice items and the geer-ang practice site. Course materials only. -->

## 1 Measuring market power

### Explanation
Counting firms can mislead. Picture one firm with 99% of the revenue and a hundred tiny firms with a sliver each. You would still call that a monopoly. The **Herfindahl index (HHI)** fixes this by counting firms *but weighting them by market share*. It is the sum of each firm's squared market share. You square the shares because simply adding them would always give 1.

Shares are between 0 and 1, so HHI is between 0 and 1. Near 0 means perfect competition (lots of tiny firms). Near 1 means monopoly (one firm has everything). The Department of Justice (DOJ) treats HHI between 0.15 and 0.25 as "moderate" concentration, and above 0.25 as "high".

The professor's warning: the formula "can be extremely misleading". The government uses it, and many economists too, and you will come across it in articles, so you should know what it is. But its main problem is that every share depends on how you define the market (Section 2). As an economist, you do not care whether HHI is 0.8 or 0.76. You care about the harm to consumers and the size of the efficiency loss.

### Formulas
$$HHI = s_1^2 + s_2^2 + \dots + s_N^2$$
$$0 < HHI < 1$$

- \(s_i\): market share of firm \(i\), a number between 0 and 1 (revenue share). \(N\): number of firms.
- My algebra (not stated in the slides): if all \(N\) firms have equal shares, each \(s_i = \frac{1}{N}\), so \(HHI = \frac{1}{N}\). One firm gives 1.

### Key terms
- **Herfindahl index (HHI):** market concentration, the sum of squared shares.
- **Market share:** a firm's share of the revenue in a market.
- **Concentration:** how much of the market a few firms hold.
- **DOJ thresholds:** 0.15 to 0.25 moderate; above 0.25 high.

### Worked examples
1. **Search engine advertising.** Shares: Google 92%, Bing 2%, Yahoo 1%, Baidu 1%, others negligible. \(HHI \approx 0.92^2 + 0.02^2 + 0.01^2 + 0.01^2 = 0.8464 + 0.0004 + 0.0001 + 0.0001 = 0.847\). That is well above 0.25, so "high". [In-person lecture M5]
2. **Sample Q7.** "What is the Herfindahl Index for the search engine market?" The answer is **"it depends on the definition of the market"**. 0.847 holds only if the market is search engine advertising. With online advertising or all advertising as the market, the shares and the HHI are very different. And the index cannot be negative (so \(-0.847\) is impossible). [Sample final Q7]
3. **Extremes.** One firm: \(1^2 = 1\). Millions of tiny firms: close to 0. [In-person lecture M5]

### Exam traps
- Q7: computing 0.847 and picking it. That number holds only under one market definition.
- Adding the shares instead of squaring them (you would always get 1).
- Forgetting that HHI is between 0 and 1 (not a percentage out of 10,000, in this course).
- Treating the DOJ thresholds as a verdict. The professor says the index can be misleading.

### Widget idea
**HHI calculator.** Inputs: a list of market shares (default 92, 2, 1, 1). Outputs: HHI, a label (competitive, moderate, high, using 0.15 and 0.25), and a comparison with \(\frac{1}{N}\) for equal shares. A second panel re-computes the same firm's HHI under a narrower or broader market definition, to show how the answer moves.

## 2 Define the market first

### Explanation
A market share is always a share *of some market*, so it changes with the definition. Whether market power is concentrated is "subjective": how do you define the market? There is no mathematical way to say that one definition is correct and the others are not. The DOJ might say the relevant market is search engine advertising. The company will say it is online advertising, or all advertising.

Google Search: 92% of search engine advertising, 14% of all online advertising, 3.4% of all advertising. Microsoft Windows: 70% of desktops, 60% of desktops plus laptops, 10% of desktops, laptops, cell phones and tablets, and under 1% if you count all computing devices (even microwaves). You can always find another product so that a company looks like a monopoly, or broaden the definition until it looks like perfect competition.

Two more points. **Don't forget potential competitors.** The threat of new entrants counts, not only firms already in the market. And lawyers and economists speak different languages. Lawyers love ambiguity about definitions ("is this a market or not?"). Economists would rather compute the **deadweight-loss triangle** and ask how much harm the firm does to consumers and society. Executives are even trained to say "segment leader" rather than "dominant", to keep the market definition narrow or favorable in a future lawsuit.

### Formulas
$$\text{Market share} = \frac{\text{firm's revenue}}{\text{total revenue in the defined market}}$$

- The denominator is whatever the market definition says. A *broader* market has a *larger* denominator, so the same firm gets a *smaller* share.

### Key terms
- **Market definition:** deciding which products and firms count as "the market".
- **Potential competitors:** firms that could enter, which discipline prices even if they have not.
- **Subjective:** concentration depends on the market definition.

### Worked examples
1. **Google.** Search engine advertising 92%. All online advertising 14% (Facebook, Instagram and many other websites compete for the same ad dollars). All advertising 3.4%. [In-person lecture M5; live class Nov 21]
2. **Windows.** 70% (desktops), 60% (desktops and laptops), 10% (plus phones and tablets), under 1% (all computing devices). In the 1990s antitrust case, the government's lawyers said Microsoft owned about 70% of the market (desktops), and Microsoft's lawyers argued otherwise. A judge ordered Microsoft to be split, but Microsoft won on appeal, so nothing happened. [In-person lecture M5; live class Nov 21]
3. **LA Times.** 80% if the market is daily newspapers in the city, 5% if the market is news from all sources. Same firm, two market definitions. Both numbers can be measured correctly, and neither is *the* true share. [Practice site M5]
4. **Luxottica class action.** The first class action was lost. In the ruling that favored Luxottica, the plaintiffs' lawyers argued about the market definition rather than consumer harm, and the judge found their definition too narrow. The second class action was still ongoing at the time. [Live class Nov 21]

### Exam traps
- Presenting one market share as *the* answer. Always ask "share of what market?"
- Thinking antitrust is only about shares. The economist's lens is consumer harm and efficiency.
- Forgetting potential entrants.
- Mixing up which direction a broader market definition pushes the share. Broader market means a smaller share.

### Widget idea
**Market-definition slider.** A nested set of markets (search ads, online ads, all ads; desktops, desktops + laptops, + phones and tablets, all devices) with the firm's revenue fixed. Slide from narrow to broad and watch the share and HHI fall (92%, 14%, 3.4%; 70%, 60%, 10%, under 1%).

## 3 Effects of market power

### Explanation
Compare a monopoly with a long-run perfectly competitive market, using the simplifying assumption of a **flat \(MC = ATC\)** (the cost to make one more unit stays the same and there are no fixed costs). Under perfect competition, price equals marginal cost (\(P_{PC} = MC\)) and the quantity is \(Q_{PC}\). The firms earn zero profit, and consumer surplus is the big triangle under demand and above the price.

Under monopoly, the firm finds \(MR = MC\) and sets the quantity \(Q_M\). It then goes **up to the demand curve** to read the price \(P_M\). So the monopolist sells *fewer units at a higher price*. Consumer surplus shrinks to a smaller triangle. The firm earns the **monopoly profit** rectangle, height \(P_M - MC\) and base \(Q_M\). And there is a **deadweight loss** triangle between \(Q_M\) and \(Q_{PC}\): trades that would have created value but do not happen.

Verdict: **consumers are worse off, the firm is better off, and society is worse off.** Market power is good for profits and bad for consumers and efficiency. The relevant question is not whether there are \(N = 1\) or \(N = 10\) firms, but whether consumers are being harmed.

### Formulas
$$\text{Monopoly profit} = (P_M - MC) \times Q_M \quad (\text{since } ATC = MC)$$
$$DWL = \frac{1}{2} \times (Q_{PC} - Q_M) \times (P_M - MC)$$

- \(P_M, Q_M\): monopoly price and quantity. \(P_{PC}, Q_{PC}\): perfectly competitive price and quantity. \(MC\): marginal cost.
- The DWL formula is the triangle with base \(Q_{PC} - Q_M\) and height \(P_M - MC\). (It applies when demand is linear and \(MC\) is flat, as in the TA's practice.)

### Key terms
- **Deadweight loss:** the surplus that nobody captures.
- **Monopoly profit:** the rectangle \((P_M - MC) \times Q_M\).
- **Consumer surplus:** triangle below demand, above price.

### Worked examples
1. **Luxottica (class discussion).** Marginal cost about $20 (plastic, manufacturing and shipping for a pair of frames). Price about $400 for the frames (with prescription lenses, $600 or more). Under perfect competition the price would fall to about $20. The monopoly profit per unit is about \(\$400 - \$20 = \$380\). To estimate the DWL, the class approximates the height of the triangle with this markup (\(\$400 - \$20 = \$380\)), and the base is how many more pairs would be sold at $20 than at $400, "potentially hundreds of millions" of pairs. Multiply the two and divide by 2. Economists in real cases estimate the demand function and the marginal cost and compute this triangle. [Live class Nov 21]
2. **LAX parking lots.** Many lots (perfect competition) are bought by one company (monopoly). The price rises and the quantity falls. The *deadweight loss* is the gains from the trades that no longer happen: travelers who would have parked at the competitive price. The monopoly's extra profit and the higher price paid by the remaining travelers are only a transfer from consumers to the firm. [Practice site M5]
3. **TA numbers (below).** \(P = 100 - Q\), \(MC = ATC = 20\): see the next section. [TA session M5, Week 8]

### Exam traps
- Calling the profit rectangle a "loss to society". It is a transfer (consumers to firm). Only the triangle is lost.
- Using the competitive quantity for the monopolist, or reading the monopoly price off the MC curve.
- Thinking a bigger market share means a bigger DWL. The economist's lens is the size of the triangle, not the share.
- Q12 (sample final, also in Module 4): the false statement is that quantity increases. Quantity falls.

### Widget idea
**Monopoly vs. competition picture.** Inputs: demand \(P = a - bQ\), \(MC\). Outputs: \(Q_{PC}, P_{PC}\), \(Q_M, P_M\), consumer surplus under each, monopoly profit rectangle, and the DWL triangle, with color-coded areas and the three-line verdict (consumers worse, firm better, society worse). Preset: \(a = 100, b = 1, MC = 20\), and a Luxottica preset (\(MC = 20\), markup $380, base as a slider).

## 4 Barriers to entry

### Explanation
Profit attracts imitators, and competition erases profit. To earn **sustainable** profit, you need to guard against potential competitors. That is what barriers to entry do. The course lists seven types:

1. **Patents.** They legally block rivals from using a technology (or let you license it). In pharma, a drug can cost about $2 billion in R&D, but the marginal cost of a pill is essentially zero, so without patents competitors could reverse-engineer it and nobody would invest. (The class notes patents "often get a bad rap" but create incentives for R&D.) *Shark Tank* investors love patents.
2. **Trade secrets.** A "secret sauce" (a formula, process, design, algorithm or recipe). Coca-Cola's formula is not patented, only kept secret. It ships ingredients to factories as numbered "merchandises" 1 to 9, and the managers know the proportions but not the ingredients.
3. **Network externalities.** The value depends on others using it (Uber, social media, marketplaces, cryptocurrencies). A new player struggles to get its first customers. But all barriers can crack: MySpace.
4. **Economies of scale.** PG&E: running many pipelines into every home is too costly, so the government grants the right to operate to one company, a **natural monopoly**, usually regulated, so it may not be as profitable as the name suggests.
5. **Law and geography.** Champagne must come from the Champagne region of France (elsewhere it is Prosecco or sparkling wine). Tequila must be made in authorized Mexican states (most in Jalisco).
6. **Brand recognition.** Q-tips: customers pay a premium for the name, even if they cannot tell it apart in a blind test.
7. **Lobbying.** Intuit (TurboTax) and H&R Block spent millions to block a government-prepared tax return, which exists in much of Europe and in Chile. That keeps a simple substitute out of the market.

**Switching costs** are a barrier with their own video (next section).

### Formulas
No formulas. The logic is the long-run result from Module 4: with free entry, profit is zero; with barriers, profit can persist.

$$\text{Barriers to entry} \;\Rightarrow\; \text{long-run economic profit can be positive}$$

### Key terms
- **Barrier to entry:** anything that protects an incumbent's profit from entrants.
- **Patent, trade secret, network externality, economies of scale, brand, lobbying.**
- **Natural monopoly:** one firm with the legal right to operate; usually regulated.

### Worked examples
1. **Pharma.** $2 billion of R&D, near-zero marginal cost. Patent protection is what lets the firm earn it back. [Async lecture M5: Barriers to Entry Part 1]
2. **Coca-Cola.** Trade secret, with ingredients shipped as numbered "merchandises" 1 to 9. [Async lecture M5: Barriers to Entry Part 1]
3. **Intuit and H&R Block.** Lobbying to keep a free government-prepared return from existing. [Async lecture M5: Barriers to Entry Part 2]
4. **Matching practice.** A seller advertising "only champagne from the Champagne region" uses law and geography. A company trusting its name in a blind test is using brand recognition. [Async lecture M5]

### Exam traps
- Calling a natural monopoly "very profitable". It is often regulated to keep prices equitable.
- Forgetting that barriers can crack (MySpace).
- Thinking a patent always harms consumers. The class stresses its role in incentivizing R&D.

### Widget idea
**Barrier matcher.** A card game: show a scenario (Coca-Cola's numbered ingredients, PG&E pipelines, Q-tips, champagne, Intuit, Uber, a pharma patent) and ask the student to pick one of the seven barrier types, with instant feedback quoting the example.

## 5 Switching costs

### Explanation
A **switching cost** is the cost customers pay to switch brands. It is a barrier to entry with its own video. The model uses **Apple as the incumbent** and **Samsung as the challenger**, with a single consumer who owns an iPhone and many other Apple products ("Apple's walled garden": iCloud, AirDrop, AirPlay, iMessage).

Let \(V_i\) be the consumer's willingness to pay for the newest iPhone and \(P_i\) its price. Then \(V_i - P_i\) is the consumer surplus from buying Apple. Let \(V_S\) be the value of the Samsung phone (it could be higher or lower; in the picture it is lower). To win the customer, Samsung must offer **at least the same consumer surplus**. The most it can charge is \(P_S^*\), where the two surpluses are equal (the customer is indifferent).

Now add a switching cost \(X\) (for example, re-buying apps in the Android marketplace). The customer gets the surplus from Samsung *minus* \(X\), so Samsung's indifference price **falls by exactly \(X\)**. If Apple makes \(X\) large enough, it becomes almost impossible to switch, and that is where much of its market power comes from.

Switching costs are widely used. **Oracle** offers free training for your employees, which creates switching costs. **Verizon** discounts phones (sometimes free) with a contract and charges a termination fee. They can **backfire**: if buyers anticipate switching costs, they are less excited to buy. Wireless contracts became less common, and T-Mobile educated customers about the disadvantages. Apple was the victim in the 1990s: MS Office did not run on a Mac and files were hard to move, so Apple cut those costs (even letting Macs run Windows) and ran the "Hello, I'm a Mac" ads.

### Formulas
$$\text{Apple's surplus} = V_i - P_i$$
$$\text{Samsung must match: } V_S - P_S^* = V_i - P_i \;\Rightarrow\; P_S^* = P_i - (V_i - V_S)$$
$$\text{With switching cost } X: \quad V_S - P_S - X = V_i - P_i \;\Rightarrow\; P_S = P_S^* - X$$

- \(V_i, V_S\): willingness to pay for the iPhone and the Samsung phone. \(P_i\): Apple's price. \(P_S^*\): Samsung's maximum price without switching costs. \(X\): switching cost. The middle line is my rearrangement of the slide's "the two areas should be the same size".

### Key terms
- **Switching cost:** what a customer pays to move to another brand.
- **Incumbent / challenger:** Apple / Samsung (and Microsoft / Apple in the 1990s).
- **Walled garden:** a closed ecosystem that makes leaving costly.
- **Indifference price:** the price at which the customer is indifferent between the two products.

### Worked examples
1. **Apps.** The customer must re-buy the apps in the Android marketplace, at cost \(X\). Samsung's maximum price falls by exactly \(X\). [Async lecture M5: Switching Costs]
2. **Oracle.** Free training creates switching costs and protects future profit. [Async lecture M5: Switching Costs]
3. **Verizon.** A deep phone discount for signing a contract. Leaving early costs a termination fee. [Async lecture M5: Switching Costs]
4. **Backfire.** Buyers who expect switching costs are less excited to buy, so contracts became less common over time. [Async lecture M5: Switching Costs]

### Exam traps
- Saying the switching cost *adds* to Samsung's price. It *lowers* the most Samsung can charge, by exactly \(X\).
- Forgetting the comparison is on consumer surplus (\(V - P\)), not on prices alone.
- Assuming the challenger's product must be better. In the model \(V_S\) can be lower than \(V_i\).

### Widget idea
**Indifference-price calculator.** Inputs: \(V_i\), \(P_i\), \(V_S\), switching cost \(X\). Outputs: Apple's surplus, \(P_S^*\), and the lower price Samsung must charge with \(X\), drawn as two bars ("same surplus") with a shaded block for \(X\). The source gives no numbers, so use sliders with placeholder defaults and say so.

## TA takeaways: monopoly and welfare

### Explanation
Same method as Weeks 1 to 3. **Competitive:** demand equals MC, which gives \(Q_{PC}\) and \(P_{PC}\). Here \(P = MC\) and profit is zero. **Monopoly:** \(MR = MC\) gives \(Q_M\), then go up to demand for \(P_M\). For a linear demand, MR has the same intercept and twice the slope. The monopoly sells fewer units at a higher price (\(Q_M < Q_{PC}\), \(P_M > P_{PC}\)). The profit rectangle is \((P_M - MC) \times Q_M\) (because \(ATC = MC\)). The deadweight loss is the triangle between \(Q_M\) and \(Q_{PC}\), surplus captured by nobody.

The TA's caveat: "market power is bad" is a **belief of the neoclassical framework** taught here, a mainstream school of thought. It is useful for arguing about things like the minimum wage and which taxes are efficient, but it is not a fact about the world.

### Formulas
$$\text{Competitive: } P = MC, \quad CS = \frac{1}{2} \times Q_{PC} \times (P_{\text{choke}} - MC)$$
$$\text{Monopoly: } MR = a - 2bQ = MC \;\Rightarrow\; Q_M, \quad P_M = a - b\,Q_M$$
$$\text{Profit} = (P_M - MC)\,Q_M, \qquad DWL = \frac{1}{2}\,(Q_{PC} - Q_M)\,(P_M - MC)$$

- \(P_{\text{choke}}\): the price at which demand reaches zero (the intercept). \(a, b\): intercept and slope of inverse demand.

### Key terms
- **Choke price, CS, profit rectangle, DWL.**

### Worked examples
1. **TA practice (Week 8).** Demand \(P = 100 - Q\), \(MC = ATC = 20\).
   - (a) Perfect competition: \(P = MC = 20\), so \(100 - Q = 20\) and \(Q = 80\). \(CS = \frac{1}{2} \times 80 \times (100 - 20) = \$3{,}200\). Profit \(= 0\).
   - (b) Monopoly: \(MR = 100 - 2Q = 20\), so \(Q = 40\) and \(P = 100 - 40 = \$60\) (off demand, not off MC). \(CS = \frac{1}{2} \times 40 \times (100 - 60) = \$800\). Profit \(= (60 - 20) \times 40 = \$1{,}600\).
   - (c) DWL \(= \frac{1}{2} \times (80 - 40) \times (60 - 20) = \$800\).
   - My check: competitive total surplus \(= 3{,}200\). Monopoly: \(800 + 1{,}600 = 2{,}400\). The difference is the DWL of 800. [TA session M5, Week 8]
2. **Avocados.** \(P = 70 - 2Q\), \(P = 10 + Q\): \(Q^* = 20\), \(P^* = 30\), \(CS = 400\), \(PS = 200\). If only 16 sell: \(DWL = \frac{1}{2} \times 4 \times 12 = 24\). [TA session M5, Week 8]

### Exam traps
- Reading the price off MC (it would be $20).
- Using the monopoly quantity in the competitive CS formula (or forgetting the \(\frac{1}{2}\): $6,400 instead of $3,200).
- Confusing the DWL with the profit rectangle (\(\$1{,}600\) vs. \(\$800\)).

### Widget idea
Covered by the "Monopoly vs. competition picture" widget in Section 3, with the TA preset (\(a = 100, b = 1, MC = 20\)) showing 3,200 / 800 / 1,600 / 800.

## 6 Asymmetric information

### Explanation
**Asymmetric information** means one party knows something the other does not. The informed party has **private (or hidden) information**. It can lead to two different problems: **moral hazard** and **adverse selection**. They are related but different.

Moral hazard can arise in a **principal-agent relationship**: the **agent** is the person who *acts* (or recommends the action), and the **principal** is the person *affected* by the action. For moral hazard, two conditions must both hold: (1) the agent has **private information about the action**, and (2) the agent's preferences **conflict** with the principal's.

For each example, identify who is the principal, who is the agent, where is the hidden information, and why the incentives are misaligned:

- **Car shop.** You are the principal (you need the car fixed and pay). The mechanic is the agent. He knows far more about the car (in the video, the "transfixtor", a made-up part, at $250 for parts and $250 for labor). He may recommend repairs you do not need.
- **Voters and politicians.** Voters are the principal, the politician the agent. The politician may take lobbying money, campaign contributions or bribes and support policies against voters' interests.
- **Dentist.** You are the principal, the dentist the agent, who may recommend a filling you do not need.
- **Households and financial advisors** (the John Oliver segment on retirement savings). Households are the principal, hedge funds and advisors the agent, who are more sophisticated and may recommend high-fee products that do not beat the market.

Does it really happen? In the Zurich experiment, an actor with a perfect smile was inspected by four trusted dentists, who confirmed that he had no cavities. Then he visited 180 dentists. **50 of 180 (28%)** wanted to fill at least one tooth, some up to 6 teeth, and the dentists did not agree on which tooth, which is evidence of dishonesty rather than sloppiness. The unnecessary work would have cost about **$550** on average. But **72% were honest**, and reputation (reviews, lost clients) helps.

### Formulas
$$\text{Moral hazard} = \text{private information about the action} \;+\; \text{conflict of preferences}$$
$$\text{Share of dishonest dentists} = \frac{50}{180} \approx 28\%$$

### Key terms
- **Asymmetric information; private (hidden) information.**
- **Principal:** affected by the action. **Agent:** acts, or recommends the action.
- **Moral hazard:** an agent with private information and a conflicting interest acts against the principal.

### Worked examples
1. **Zurich dentists.** 4 dentists confirmed no cavities. 180 visited. 50 (28%) wanted fillings (up to 6 teeth), $550 on average. 72% honest. [Async lecture M5: The Principal-Agent Problem]
2. **LA Galaxy.** Owners hire a head coach who decides who plays and how the team trains, while the owners bear profit or loss. The coach is the **agent**, the owners are the **principal**. Paying the coach does not make the owners the agent. [Practice site M5]
3. **Guitar salesperson.** Private information (he knows more) is one condition. The second condition is met if a more expensive guitar pays a bigger **commission**, so his preferences conflict with the beginner's. Reading reviews shrinks the information gap, a fixed salary removes the conflict, and price tags are public. [Practice site M5]
4. **Mattel hiring (adverse selection, not moral hazard).** A toy-designer job at one fixed salary gets 200 similar-looking applications. All applicants know their own productivity, Mattel cannot tell. The informed side is the applicants. [Practice site M5]

### Exam traps
- Mixing up principal and agent. The agent acts. The principal is affected.
- Treating "who pays whom" as the test. The party that bears the result is the principal.
- Forgetting that *both* conditions are needed for moral hazard.
- Confusing the informed side. In the hiring story the applicants are informed.
- Concluding that all dentists are dishonest. 72% were honest.

### Widget idea
**Principal or agent?** A classifier that gives a short story (mechanic, politician, dentist, advisor, coach, salesperson, CEO, boss) and asks: principal? agent? hidden information? conflict? Instant feedback with the course's answer.

## 7 Solutions to the principal-agent problem

### Explanation
Three solutions:

1. **Reduce the asymmetric information.** Get a second opinion from another mechanic, research the policy and the politicians' positions, read about the risks and benefits of a surgery. The more research you do, the less you need to worry about moral hazard.
2. **Fix the conflict of interest.** Find a trustworthy agent: ask friends, check online reviews. If the dentist is honest, you do not worry.
3. **Anticipate the moral hazard and adjust.** Once you identify the conflict of interest, take the recommendation with a grain of salt.

The realtor example for number 3: you list an investment property and get an offer of $1 million. If the house is really worth $1.2 million (and selling at the full price takes six more months), you should turn down the offer. The realtor typically gets a 5% commission. You compare: **sell now** gives you \(\$1{,}000{,}000 - 5\% = \$950{,}000\) and the realtor \$50,000. **Wait** gives you \(\$1{,}200{,}000 - 5\% = \$1{,}140{,}000\) and the realtor \$60,000. Waiting pays you **\$190,000 more**, but the realtor only \$10,000 more for six more months of showing the house, when he could sell another home for \$50,000. So the realtor prefers that you sell fast. An honest realtor tells you to wait. A dishonest one says "a bird in the hand is worth two in the bush" or "the market is taking a turn for the worse". You cannot see which kind you have, but you can **adjust** for the conflict.

### Formulas
$$\text{Seller's net} = \text{price} \times (1 - \text{commission rate}), \qquad \text{Realtor's pay} = \text{price} \times \text{commission rate}$$

- Commission rate = 5% = 0.05.

### Key terms
- **Second opinion, reviews and reputation:** ways to cut hidden information or find an honest agent.
- **Conflict of interest:** the agent gains from what hurts you.
- **Anticipate and adjust:** discount advice for the agent's incentive.

### Worked examples
1. **Realtor.** Sell now: \(1{,}000{,}000 \times 0.95 = 950{,}000\). Realtor: \(0.05 \times 1{,}000{,}000 = 50{,}000\). Wait six months: \(1{,}200{,}000 \times 0.95 = 1{,}140{,}000\). Realtor: \(0.05 \times 1{,}200{,}000 = 60{,}000\). You gain \(1{,}140{,}000 - 950{,}000 = 190{,}000\). The realtor gains \(60{,}000 - 50{,}000 = 10{,}000\). [Async lecture M5: Solutions to the Principal-Agent Problem]
2. **Sample Q8 (used phones on Craigslist).** Mitigation options: hire an expert to inspect (reduces the information gap), a warranty (puts the cost of a bad phone on the seller), buying only from sellers with good referrals (finds a trustworthy seller). **Not** a solution: asking the seller if the phone is in good condition, because the seller has no incentive to say "bad condition". The answer is (c). [Sample final Q8]

### Exam traps
- Q8: choosing a mitigation that merely "sounds weaker" (like referrals). The correct pick is the one that leaves the information gap untouched: just asking.
- Thinking the realtor is dishonest. The model says only that his incentives differ from yours.
- Computing the realtor's extra pay on the full price instead of the *difference* in commission.

### Widget idea
**Realtor calculator.** Inputs: offer, true value, commission rate, months to wait. Outputs: seller's net for each choice, the realtor's pay for each choice, and a message ("the realtor prefers you to sell fast: his gain from waiting is only $10,000"). Defaults: 1,000,000, 1,200,000, 5%, 6 months.

## 8 Re-aligning incentives

### Explanation
If you cannot find an honest agent, **re-align the agent's incentives** with yours. The example is **shareholders and the CEO**. Shareholders (the principal) care only about firm value, the stream of profits. The CEO (the agent) cares about firm value but also about career, fame, social good, and time with loved ones. You cannot have it all, so there are trade-offs, and shareholders cannot see the CEO's daily business (think of your 401(k) holding hundreds of firms).

Two fixes: **profit sharing** (pay depends on profit), which may push the CEO toward short-term profit at the expense of long-term profit. **Stock options** are much more common, because the stock price reflects long-term profitability, exactly what shareholders care about.

Another example: **boss and employees**. The boss sees hours in the office but not effort. The fix is **incentive pay**: a sales commission on top of base pay, or a bonus per call taken.

But **incentives can backfire**. (1) A bonus per hour in the office produces an employee playing solitaire. (2) With many tasks, workers ignore the unpaid ones, as in the Dilbert episode where he treats the goals as written permission to ignore everything else. (3) "Teaching to the test": paying teachers on test scores makes them ignore grit, self-confidence and creativity. (4) Incentives can create a hostile, unethical culture: **Wells Fargo, 2016**. Sales targets led to about **2 million fake accounts**, **5,300 employees fired**, and a **$185 million** fine. The executive who led the unit left with about $124 million in shares, options and restricted stock.

### Formulas
No formulas. The key logic: pay the agent for what the principal cares about, and watch for tasks that are not measured.

### Key terms
- **Re-aligning incentives:** make the agent's pay depend on what the principal cares about.
- **Profit sharing; stock options; commission; bonus per call.**
- **Multitasking problem:** agents ignore the unpaid tasks.
- **Teaching to the test.**

### Worked examples
1. **CEO.** Profit sharing risks short-termism. Stock options track the stock price, which reflects long-term profitability. [Async lecture M5: Moral Hazard and Incentives]
2. **Warner Bros. Studio Tour.** Managers cannot watch every tour, so they pay guides a bonus for every tour completed. Likely result: guides rush, tours get shorter and quality suffers. The bonus counts completed tours, not happy visitors. Longer tours would *lower* the bonus, and a bonus changes incentives, not information. [Practice site M5]
3. **Wells Fargo.** Pressure for sales targets: 2 million fake accounts, 5,300 fired, $185 million fine. [Async lecture M5: Moral Hazard and Incentives]

### Exam traps
- Assuming incentive pay always works. It backfires if it rewards only what is easy to measure.
- Choosing profit sharing as "obviously best" for a CEO. The class prefers stock options because of short-termism.
- Thinking incentives change what the principal can observe. They change the agent's motivation, not the information.

### Widget idea
**Incentive designer.** Pick a job (CEO, salesperson, call agent, teacher, tour guide) and a pay rule (commission, bonus per call, bonus per tour, stock options, test-score bonus). The tool shows the target the rule rewards, what the principal really wants, and the likely distortion (short-termism, rushing, teaching to the test, fake accounts).

## 9 Insurance and moral hazard

### Explanation
Insurance removes the financial consequences of a risky action, so people take more risk or use more of a service. The professor's examples:

- **Health insurance.** Healthcare is one of the fastest-growing markets, projected at 20% of US GDP by 2028. Taking more *risks* because you are insured is possible in theory (the *Friends* clip: "When I had insurance, I could get hit by a bus... it wouldn't matter") but "not important in practice". The bigger issue is that a **$20 co-pay** means people go to the doctor a lot more often than they would if each visit cost hundreds or thousands of dollars.
- **Unemployment insurance.** Some people delay starting a new job until the benefits run out (the 2020 pandemic debate).
- **Banks.** "Too big to fail": the government will save them, so they take more risk.
- **Speeding-ticket insurance.** Undoes the point of the fine. Limits: higher car insurance and eventually a lost license.
- **Parental insurance.** Kids may not work hard because parents will bail them out, but they may also take risky careers (entrepreneur, artist).

The evidence says moral hazard is real in the data, but **more important in some cases than in others**.

### Formulas
No formulas.

### Key terms
- **Moral hazard (insurance):** protected people take more risk or use more services.
- **Co-pay:** the small amount you pay per visit.
- **Too big to fail:** a bank expects a government rescue.

### Worked examples
1. **Hiker with a sore knee.** A physical-therapy session used to cost her $150. Now she pays $5 and the plan pays the rest. She will book **more** sessions, the ones she would have skipped at $150. Fewer sessions or longer waits would follow from a *higher* price. [Practice site M5]
2. **Health insurance.** With a symbolic co-pay, people with insurance go to the doctor far more often. [Async lecture M5: Insurance and Moral Hazard]
3. **Too big to fail.** Big banks know they take the economy down with them, so the government steps in, so they can take much more risk. [Async lecture M5: Insurance and Moral Hazard]

### Exam traps
- Saying moral hazard in health insurance is mainly about reckless behavior. The class says the bigger issue is the extra doctor visits.
- Reading "moral hazard" as a moral judgment. It is about incentives.
- Saying the hiker books fewer sessions because her price fell. A lower price means more.

### Widget idea
**Co-pay demand slider.** A simple demand-for-visits curve with a price slider from $150 down to $5. Output: number of visits and a note on who pays the rest. Illustrates why insured people use more care. Use illustrative numbers only and say so.

## 10 Adverse selection

### Explanation
**Adverse selection** is asymmetric information between buyers and sellers, where the informed side's choice to participate depends on what it knows. Used cars: the seller knows the car, the buyer does not. Other cases (the course's list of four): **labor** (the employer does not know who is productive), **financial** (the bank does not know which loan applicant is trustworthy) and **insurance** (the insurer does not know who is high or low risk).

The used-car story: seven cars worth $2,000, $4,000, $6,000, $8,000, $10,000, $12,000 and $14,000. The buyer cannot tell them apart, so she bids the average, **$8,000**. The owner of the best car (worth $14,000) will not sell for less, so he leaves. The average of the remaining cars is **$7,000**, so the bid falls to $7,000, and the next-best car leaves. The bid keeps falling: $8,000, $7,000, $6,000, $5,000, $4,000, $3,000, $2,000. This is **unravelling**: good cars drop out, the average falls, more drop out, until some (or all) customers leave. It is bad for customers and firms, a **market failure**.

In insurance: at one price for everyone, the safest (healthiest) people find the price too high and drop out first, the average risk of those left rises, the price goes up, and more drop out. Health insurance fixes: **screening** (pre-existing conditions) and **risk pooling** (employer insurance, the Affordable Care Act).

### Formulas
$$\text{Bid (offer)} = \frac{\text{sum of values of the cars still for sale}}{\text{number of cars still for sale}}$$

- An owner sells only if the offer is at least what the car is worth to them.

### Key terms
- **Adverse selection:** the informed side opts in or out based on what it knows, leaving the uninformed side with the worse deals.
- **Unravelling:** the market shrinks as the best items drop out, round after round.
- **Screening:** gathering information (for example, pre-existing conditions).
- **Risk pooling:** forcing a broad group into the same plan.

### Worked examples
1. **Seven used cars.** Values: 2, 4, 6, 8, 10, 12, 14 (in $ thousands). Bid \(= \frac{2 + 4 + 6 + 8 + 10 + 12 + 14}{7} = 8\). After the $14,000 car leaves: \(\frac{2 + 4 + \dots + 12}{6} = 7\). And so on down to 2. [In-person lecture M5]
2. **Motorcycles.** Four bikes worth $4,500, $5,500, $6,500, $13,500. Buyers offer the average, \(\frac{30{,}000}{4} = \$7{,}500\). Only the $13,500 bike's owner refuses. The three that remain average \(\frac{4{,}500 + 5{,}500 + 6{,}500}{3} = \$5{,}500\). The slips: $7,500 (as if nobody left), $8,500 (as if the worst bike left), $4,500 (just the worst bike). [Practice site M5]
   - My extension (arithmetic; the same rule): buyers now offer $5,500. The $6,500 bike's owner leaves, and the two left average \(\frac{4{,}500 + 5{,}500}{2} = \$5{,}000\). At $5,000 the $5,500 bike leaves, and the last bike is the $4,500 one. Only the worst bike is left.
3. **Earthquake insurance.** The insurer cannot tell houses apart and charges one price based on the average house. The owners of the **safest** houses drop out first (the price is too high for them). The owners of average houses are about right and the riskiest get a bargain, so both stay for now. Then the price rises and the next-safest drop out. [Practice site M5]
4. **Mattel hiring.** The employer cannot tell productive applicants from others before hiring. [Practice site M5]

### Exam traps
- Mixing up who is informed: in adverse selection the *sellers* (used cars) or the *customers* (insurance) are informed.
- Saying that the riskiest customers drop out first. The *best* (safest, healthiest) drop out first.
- Using the old average after someone leaves. Recompute the average of those who stay.
- Confusing adverse selection with moral hazard (a decision *after* the deal vs. who is in the deal).

### Widget idea
**Unravelling simulator.** Input a list of values (defaults 2, 4, ..., 14 for cars, or 4.5, 5.5, 6.5, 13.5 for bikes). Each click: compute the bid (average), remove owners who are worth more than the bid, and show the new average, until it stops. Chart the falling bid.

## 11 Review of course themes

### Explanation
The professor's heads-up: **only 1 or 2 final exam questions are about Week 5**, so Weeks 1 to 4 carry most of the exam.

The "roadmap of microeconomics": **Firm value** is the net present value of profits, and the right price is where \(MR = MC\) (Week 1). Then, how to figure out MR: price elasticity and demand estimation (Week 2). How to estimate MC: AVC, ATC and sunk costs (Week 3). There is more than one right price (segment pricing, versioning, volume pricing, auctions), also in Week 3. Week 4 covers perfect competition, monopolistic competition, oligopoly, monopoly, game theory, collusion and regulation. Week 5 covers market power and asymmetric information (principal-agent, moral hazard, adverse selection).

The big lessons: an **economist and an accountant think differently**: think like an accountant when filing taxes, like an economist when setting prices. Don't let the math intimidate you: calculus, Excel or charts, the principles are the same, and if someone cannot explain an economic argument in simple terms, they probably do not understand it. Models help you understand the past, predict the future (it depends), and identify winners, losers and efficiency costs. But **models can mislead, so listen to the data**: the effect of the minimum wage on employment, Cournot vs. Bertrand, and market power is not just counting the number of firms. Use data and cost-benefit analysis (there is a "right" price and a "right" bid), break complicated problems into smaller pieces (\(MB = MC\)), and collect your own data when needed (A/B tests, surveys). And if you ignore moral hazard or adverse selection, you lose money. Fixes: incentive pay, screening, risk pooling.

Learning economics is like **building muscle** (no shortcuts) and like **learning a language** (you cannot be fluent overnight).

### Formulas
$$\text{Firm value} = \text{net present value of profits}, \qquad \text{right price (and right quantity): } MR = MC, \qquad MB = MC$$

- NPV: net present value (Module 1).

### Key terms
- **Roadmap:** Week 1 firm value and MR = MC; Week 2 elasticity and demand estimation; Week 3 costs and pricing; Week 4 market structures; Week 5 market power and asymmetric information.
- **Economist vs. accountant.**
- **A/B testing, surveys.**
- **The zombie-apocalypse list:** elasticity, marginal cost, marginal revenue, law of demand, diminishing marginal returns, demand estimation; sunk costs, fixed costs, long-run vs. short-run, price taker/searcher, consumer/producer surplus, deadweight loss; game theory, Nash equilibrium, auctions, winner's curse, adverse selection, moral hazard, principal-agent, price discrimination.

### Worked examples
1. **Where do the modules fit?** Week 1: firm value, NPV, MR = MC, supply and demand. Week 2: elasticity, MR, regression. Week 3: complex pricing, auctions, costs. Week 4: market structures, game theory, regulation. Week 5: market power and asymmetric information. [In-person lecture M5]
2. **Where models mislead.** Minimum wage (the fear of big job losses vs. the data), Cournot vs. Bertrand (two sound models with very different predictions), and market power is not just counting firms. [In-person lecture M5]
3. **After this course.** Pricing and elasticities continue in Marketing Management, market structures in Competitive Strategy & Business Policy, firm value in Financial Policy for Managers, and many tools in Global Economics & Business Cycles. [In-person lecture M5]

### Exam traps
- Over-studying Module 5 and neglecting Weeks 1 to 4. The professor says 1 to 2 questions.
- Using accounting profit where the course wants economic profit.

### Widget idea
**Course roadmap tiles.** Five clickable tiles (Weeks 1 to 5), each flipping to the key tools, formulas and a link to the module. A checklist where the student marks which tools they can use from memory.

## ✓ Sample Test Questions

### Explanation
Three sample-final questions test Module 5: Q7 (Herfindahl index and market definition), Q8 (asymmetric information fixes), and Q12 (monopoly vs. perfect competition, which is also covered in Module 4). The professor says only 1 or 2 final exam questions are from Week 5.

### Formulas
- \(HHI = s_1^2 + \dots + s_N^2\), between 0 and 1.
- Monopoly: \(MR = MC\), price from demand, so fewer units at a higher price.

### Key terms
HHI; market definition; asymmetric information; warranty, inspection and referrals; deadweight loss.

### Worked examples
1. **Q7.** HHI for the search engine market: the answer is "it depends on the definition of the market" (answer c). Search advertising gives \(0.92^2 + 0.02^2 + 0.01^2 + 0.01^2 \approx 0.847\), but with online or all advertising the shares and HHI change. \(-0.847\) is impossible. [Sample final Q7]
2. **Q8.** Which is NOT a way to mitigate asymmetric information in a used-phone market? Asking the seller whether the phone is in good condition (answer c). The seller has no incentive to say it is in bad condition. An inspection, a warranty and referrals do reduce the problem. [Sample final Q8]
3. **Q12.** The false statement is that the equilibrium quantity would increase (answer b). The monopolist raises price and cuts quantity to reach \(MR = MC\). The other four (DWL, lower consumer surplus, higher price, higher producer surplus) are true. [Sample final Q12]

### Exam traps
- Q7: picking 0.847 or the impossible \(-0.847\).
- Q8: choosing a mitigation. The question asks for the one that is NOT.
- Q12: missing the NOT.
- Note on Q8: the Module 5 notes list second opinions, reviews and reputation, screening and risk pooling. Warranties are not named, so the answer rests on the solution's reasoning about the seller's incentives.

## New: Exam logistics and strategy (Saturday, December 12)

### Explanation
This is not course content, but it affects how you should use your time. What the professor said in class on Nov 21, plus the TA in Week 8:

**Format.** 25 multiple-choice questions (the professor thinks 4 or 5 options each) taken on your **laptop on BruinLearn**. It should be "exactly like the sample final but different words". You hit submit at the end and leave. You do not show work, only answers. Wrong answers are **not penalized**, so never leave one blank. (The professor's joke: flip a coin between two options, "that's the dominant strategy".)

**Open book.** You may use any course material (slides, lecture notes, problem sets and solutions, textbook, your notes). Excel is fine, a portable second monitor is fine, and scratch paper is OK. (Asked about using a phone as a calculator, the professor said to use only one device, so plan to use the laptop.) You may **not** communicate with anyone or use AI. The internet is for BruinLearn only (no Google, because of AI summaries). The professor's tip: append every file you want to use into **one mega PDF** so you can press Ctrl+F (for example "elasticity") and jump to the right slide. You do not have to memorize anything, since you can search for a formula. The TA adds: export notes to PDF so they are searchable, and keep a short **formula cheat sheet** (for instance, how to calculate elasticity: "I'm sure elasticity will show up"). Digital notes were allowed in past exams, but confirm with the professor.

**Time.** Many finish in 1 to 1 hour 15 minutes, but you have up to two hours. The biggest risk is getting stuck: **answer the easy ones first**, and if you are unsure which tool to use, skip after about five minutes and come back. Some students get stuck for 25 to 30 minutes and run out of time. Take the sample final once, timed, a few days before. The TA says the sample may be slightly *more* difficult than the real exam.

**What to expect.** Mostly easy questions, a few with math. One question will involve a linear regression, but you will get a **screenshot of the Excel results** and have to interpret the numbers (Module 2). There will probably be an exercise like the in-class **segment-pricing** problem in which two countries (for example, Germany and the US for BMW) have different elasticities (Module 2). Problems may be simpler versions of the problem-set questions or in-person exercises. Only 1 to 2 questions from Week 5.

**Sessions.** The TA's Week 8 slides list: review of the sample final, EMBA Monday 12/7 7 to 8 pm and **FEMBA Tuesday 12/8 7 to 8 pm**. Final exam office hours: EMBA Wednesday 12/9 and **FEMBA Thursday 12/10 7 to 8 pm**. (The transcript says FEMBA may attend Monday and EMBA Tuesday, which conflicts with the slide. The slide is the clearer source. Cross-attendance is welcome.) The TA will try to record all of them. The exam: the TA mentions two sittings on Saturday, a morning exam for EMBA and an afternoon exam for FEMBA, and says the professor will confirm times. The professor said the exam is at the time of the class in the same classroom, with an added room for more space.

### Formulas
No formulas.

### Key terms
- **Open book / open notes; mega PDF; formula cheat sheet.**

### Worked examples
1. **Time plan.** 25 questions in about 2 hours: a first pass on the easy ones, mark the hard ones, then come back. Skip any question that stalls you for about 5 minutes. [Live class Nov 21; TA session M5, Week 8]
2. **Searchable PDF.** Combine lecture slides, TA slides, problem sets and solutions and the sample final solutions into one file. Search "elasticity", "sunk", "Nash", "HHI". [Live class Nov 21; TA session M5, Week 8]

### Exam traps
- Leaving a question blank. There is no penalty for a wrong answer.
- Using Google or AI during the exam. Not allowed.
- Spending half an hour on one question.

### Widget idea
**Exam time planner.** Input: 25 questions, total minutes (120). Output: a checkpoint table (for example, "question 10 by minute 40") and a "stuck timer" reminder at 5 minutes. A keyword cheat sheet of search terms by module.

## New: Is it worth it? (UCSC cutoff study, Bleemer and Mehta 2021)

### Explanation
The professor's closing question: is studying economics worth it? The ideal experiment would flip a coin for each student (tails: take microeconomics, heads: don't), wait 10 years, and compare earnings and job satisfaction. That is not feasible, so a recent study (**Bleemer and Mehta, 2021**) uses a **quasi-experiment**. University of California Santa Cruz restricted who could choose the economics major early: take the average grade of Economics 1 and 2. If it is above **2.8**, you can pursue the major. If it is below 2.8, you cannot. The empirical strategy: getting 2.79 versus 2.81 is like a lottery, so students just above and just below the cutoff are similar in everything except the economics major. Being above the threshold causes a sharp increase in the probability of majoring in economics and in earnings after graduation: an economics major boosts early-career wages by **46%**.

### Formulas
No formulas. Cutoff: average grade above 2.8.

### Key terms
- **Quasi-experiment:** a natural situation that works like random assignment.
- **Treatment and control group:** those who get the "treatment" and those who do not.

### Worked examples
1. **The cutoff.** 2.79 vs. 2.81: almost identical students, but only one can major in economics. Result: early-career wages up 46%. [In-person lecture M5]

### Exam traps
- None expected (it is a closing discussion).

### Widget idea
None needed.

## New: Principal-agent cheat table (every example in one place)

### Explanation
A one-page summary of the roles in each example the course uses. When you meet a new story, ask the same four questions: Who acts (agent)? Who is affected (principal)? What does the agent know that the principal does not? Why might their interests differ?

### Formulas
No formulas.

### Key terms
- **Principal, agent, hidden information, conflict of interest.**

### Worked examples

| Story | Principal | Agent | Hidden information | Conflict |
|---|---|---|---|---|
| Car shop | Car owner | Mechanic | What the car really needs | Mechanic may add repairs to earn more |
| Politics | Voters | Politician | Effects of policies | Lobbying money, campaign contributions, bribes |
| Dentist | Patient | Dentist | Whether a filling is needed | Extra income from fillings |
| Household finance | Households | Hedge funds, financial advisors | Financial sophistication | High-fee products that do not beat the market |
| Realtor | Seller | Realtor | True house value and market | 5% commission: $10,000 extra for six months' work |
| Company | Shareholders | CEO | Daily business of the firm | CEO wants career, fame, social good, family time |
| Workplace | Boss | Employees | Effort (boss sees only hours) | Employees prefer to take it slowly |
| Sports club | Owners | Head coach | Who plays, how the team trains | Not stated in the item (it only asks who the agent is) |
| Guitar store | Beginner | Salesperson | Which guitar the beginner needs | Commission on a more expensive guitar |

Sources: async lectures M5 (The Principal-Agent Problem; Solutions; Moral Hazard and Incentives), in-person lecture M5, practice site M5.

### Exam traps
- The sports-club item only asks who the agent is. Do not invent a conflict of interest for it.

### Widget idea
Covered by "Principal or agent?" in Section 6.

---
**Gaps and notes for this module.**
- The slides give no numbers for the switching-cost model, so Section 5 is symbolic. The widget uses placeholder defaults.
- The Nov 21 live captions cover only the Market Power class. The asymmetric-information live class (Synchronous Lecture #2) is only in the slides, so Sections 6 to 10 rely on the async videos, the slides and the practice site.
- Adverse selection has no async video in the materials. The used-car chain comes from the in-person slides (the slide shows the best remaining car leaving each round).
- The motorcycle extension (bids falling to $5,500, $5,000, then only the worst bike) and the \(HHI = \frac{1}{N}\) line are my arithmetic, not stated in the sources.
- The Luxottica DWL is described only qualitatively in class (height about $380, base "hundreds of millions" of pairs). There is no final dollar figure to quote.
- Practice problems in the TA deck were answered on slides (the monopoly practice), which I used. No other worked examples exist for Week 5 in the TA materials.
- TA Week 8: the slides say FEMBA sample-final review is Tuesday 12/8 and final Q&A is Thursday 12/10, both 7 to 8 pm. The transcript's wording about who attends which day conflicts with the slide.
