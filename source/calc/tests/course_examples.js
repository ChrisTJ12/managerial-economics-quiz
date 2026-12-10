// Every worked example in course_calculations.md, as {card, inputs typed into the page, outputs expected}.
// Inputs are exactly what a student types (percent boxes take whole percents). Outputs are compared with the page's raw values.
// A number is checked to a relative 1e-9; [value, abs] allows an absolute tolerance where the course rounds. A string is checked exactly.
// Source codes (SF, SL-W2, M4-IP ...) are the ones in course_calculations.md.
const E = [];
const ex = (c, card, name, src, inp, out, add) => E.push({ c, card, name, src, inp, out, add: add || 0 });
const blanks = (prefix, from, to) => { const o = {}; for (let i = from; i <= to; i++) { o['b' + i] = ''; o['x' + i] = ''; } return o; };

// ---- Module 1
ex('C2', 'm1-marginal', 'Workout sessions: MC of the 2nd session', 'M1-IP', { t0: 26, t1: 48, q0: 1, q1: 2 }, { mc: 22 });
ex('C2', 'm1-marginal', "Barry's classes: MC of the 4th class", 'g-m1-q02', { t0: 750, t1: 920, q0: 3, q1: 4 }, { mc: 170 });
ex('C2', 'm1-marginal', "Leo's Tacos Truck: send 3 trucks", 'g-m1-q03', { mb1: 900, mc1: 400, mb2: 700, mc2: 500, mb3: 600, mc3: 550, mb4: 400, mc4: 650 }, { n1: 500, n2: 200, n3: 50, n4: -250, units: 3, gain: 750 });
for (const [p, q] of [[12, 1], [9, 2], [6, 3], [3, 4], [0, 5]]) ex('C3', 'm1-consumer-surplus', 'Pizza slices demanded at $' + p, 'M1 async: Consumer Surplus', { w1: 12, w2: 9, w3: 6, w4: 3, w5: 0, p }, { qd: q });
ex('C4', 'm1-consumer-surplus', 'Pizza at $3: CS 18, revenue 12', 'M1 async: Consumer Surplus', { w1: 12, w2: 9, w3: 6, w4: 3, w5: 0, p: 3 }, { qd: 4, cs: 18, rev: 12 });
ex('C4', 'm1-consumer-surplus', 'Dodgers tickets at $50: CS 45, revenue 150', 'g-m1-q04', { w1: 80, w2: 65, w3: 50, w4: 35, w5: '', p: 50 }, { qd: 3, cs: 45, rev: 150 });
ex('C4', 'm1-consumer-surplus', 'Triangle: P = 20 \u2212 Q at $10', 'TA-W5', { al: 20, be: 1, pt: 10 }, { qt: 10, cst: 50, revt: 100 });
ex('C5', 'm1-flip-line', 'P = 400 \u2212 0.25Q flips to Q = 1600 \u2212 4P', 'M2 async: Calculus Refresher', { pc: 400, pd: -0.25 }, { qa: 1600, qb: -4 });
ex('C5', 'm1-flip-line', 'TA demand P = 5 \u2212 0.005Q', 'M1 TA Week 1', { pc: 5, pd: -0.005 }, { qa: 1000, qb: -200 });
ex('C5', 'm1-flip-line', 'TA supply P = 1 + 0.005Q', 'M1 TA Week 1', { pc: 1, pd: 0.005 }, { qa: -200, qb: 200 });
ex('C5', 'm1-flip-line', 'Q = 300 \u2212 10P flips to P = 30 \u2212 0.1Q', 'TA-W1', { qa2: 300, qb2: -10 }, { pc2: 30, pd2: -0.1 });
ex('C6', 'm1-equilibrium', 'Haircuts, US: P = 20, Q = 100; demand +100 gives 23.33 and 166.7', 'TA-W1', { da: 300, db: 10, sa: -300, sb: 20, sh: 100 }, { P0: 20, Q0: 100, P1: [70 / 3, 1e-9], Q1: [500 / 3, 1e-9] });
ex('C6', 'm1-equilibrium', 'Haircuts, France: P = 20, Q = 100; demand +100 gives 26 and 140', 'TA-W1', { da: 300, db: 10, sa: -100 / 3, sb: 20 / 3, sh: 100 }, { P0: [20, 1e-6], Q0: [100, 1e-6], P1: [26, 1e-6], Q1: [140, 1e-6] });
ex('C6', 'm4-tax-incidence', 'TA office-hour curves P = 5 \u2212 0.005Q, P = 1 + 0.005Q (t = 0)', 'M1 TA Week 1', { a: 5, b: 0.005, c: 1, d: 0.005, t: 0 }, { Q0: 400, P0: 3 });

// ---- Module 2
ex('C8', 'm2-elasticity-percent', 'Red Hot Cigars: E = \u22120.5', 'SL-W2', { op: 10, np: 11, oq: 1000, nq: 950 }, { pP: 0.1, pQ: -0.05, E: -0.5 });
ex('C8', 'm2-elasticity-percent', 'Coffee shop, base point: E = \u22121.5', 'TA-W2', { op: 45, np: 30, oq: 1200, nq: 1800 }, { E: -1.5 });
ex('C8', 'm2-elasticity-percent', 'Coffee shop, arc: E = \u22121.0', 'TA-W2', { op: 45, np: 30, oq: 1200, nq: 1800 }, { Ea: -1 });
ex('C8', 'm2-elasticity-percent', 'Rivian R3: +11% price, \u221240% units, E = \u22123.636', 'M2 async: Elasticities', { op: 100, np: 111, oq: 100, nq: 60 }, { E: [-40 / 11, 1e-9] });
ex('C9', 'm2-elasticity-point', 'Slides, Q = 1600 \u2212 4P at P = 200: E = \u22121', 'M2 async: Point Elasticity', { slope: -4, p: 200, q: 800 }, { E: -1 });
ex('C9', 'm2-elasticity-point', 'Boeing: E = \u221214/11', 'TA-W2, SL-W3', { slope: -1, p: 140, q: 110 }, { E: -14 / 11 });
ex('C9', 'm2-elasticity-point', 'Q = 10 \u2212 4P at P = 2: E = \u22124', 'TA-W2', { slope: -4, p: 2, q: 2 }, { E: -4 });
ex('C9', 'm2-elasticity-point', 'Q = 10 \u2212 4P at P = 0.5: E = \u22120.25, inelastic', 'TA-W2', { slope: -4, p: 0.5, q: 8 }, { E: -0.25 });
ex('C9', 'm2-elasticity-point', 'Gin at P = 20: E = \u22121.084', 'SL-W4', { slope: -56.6, p: 20, q: 1044.55 }, { E: [-1.084, 0.001] });
ex('C9', 'm2-linear-demand-best-price', 'Slides Q = 1600 \u2212 4P: Q = 800 and E = \u22121 at P = 200', 'M2 async: Point Elasticity', { a: 1600, b: 4, mc: 5, fc: 0, pg: 200 }, { qg: 800, Eg: -1, choke: 400 });
ex('C9', 'm2-linear-demand-best-price', 'Boeing Q = 250 \u2212 P at P = 140', 'TA-W2', { a: 250, b: 1, mc: 5, fc: 0, pg: 140 }, { qg: 110, Eg: -14 / 11 });
ex('C9', 'm2-linear-demand-best-price', 'Q = 10 \u2212 4P at P = 1.25: midpoint, E = \u22121', 'TA-W2', { a: 10, b: 4, mc: 0, fc: 0, pg: 1.25 }, { qg: 5, Eg: -1 });
ex('C10', 'm2-elasticity-income', 'Maruchan ramen: \u22120.4, inferior', 'SFS Q14', { pI: 5, pQ: -2 }, { E: -0.4 });
ex('C10', 'm2-elasticity-income', 'Rivian R3: income +10%, demand +20%: E = 2', 'M2 async: Elasticities', { pI: 10, pQ: 20 }, { E: 2 });
ex('C11', 'm2-elasticity-cross', 'Cereal: 10% dearer Corn Flakes, +1.5% Frosted Flakes', 'M2 async: Examples of Elasticities', { pQ: 1.5, pX: 10 }, { E: 0.15 });
ex('C11', 'm2-elasticity-cross', 'Organic carrots: 1 \u00d7 5 / 50 = +0.1', 'SL-W2', { coef: 1, px: 5, q: 50 }, { E2: 0.1 });
ex('C11', 'm2-elasticity-cross', 'Gin and tonic: negative coefficient means complements', 'SL-W4', { coef: -23.3, px: 2, q: 1044.55 }, { E2: [-23.3 * 2 / 1044.55, 1e-9] });
ex('C12', 'm2-elasticity-predict', 'Coffee shop E = \u22121.5, price +10%: quantity \u221215%', 'TA-W2', { E: -1.5, pP: 10, p0: 45, q0: 1200 }, { pQ: -0.15, pR: -0.065, q1: 1020, r0: 54000, r1: 50490 });
ex('C12', 'm2-elasticity-predict', 'TA table E = \u22120.5: Q = 95, TR = 1045', 'SL-W3', { E: -0.5, pP: 10, p0: 10, q0: 100 }, { q1: 95, r0: 1000, r1: 1045 });
ex('C12', 'm2-elasticity-predict', 'TA table E = \u22121: Q = 90, TR = 990', 'SL-W3', { E: -1, pP: 10, p0: 10, q0: 100 }, { q1: 90, r1: 990 });
ex('C12', 'm2-elasticity-predict', 'TA table E = \u22122: Q = 80, TR = 880', 'SL-W3', { E: -2, pP: 10, p0: 10, q0: 100 }, { q1: 80, r1: 880 });
ex('C13', 'm2-linear-demand-best-price', 'Slides Q = 1600 \u2212 4P at Q = 9 (P = 397.75): MR = 395.50', 'M2 async: Calculating MR', { a: 1600, b: 4, mc: 5, fc: 0, pg: 397.75 }, { qg: 9, mrg: 395.5 });
ex('C13', 'm2-linear-demand-best-price', 'Electricity P = 50 \u2212 0.5Q at P = 30: MR = 10', 'SL-W3', { a: 100, b: 2, mc: 5, fc: 0, pg: 30 }, { qg: 40, mrg: 10 });
ex('C13', 'm2-linear-demand-best-price', 'Boeing at P = 140 (Q = 110): MR = 30', 'SL-W3', { a: 250, b: 1, mc: 5, fc: 0, pg: 140 }, { mrg: 30 });
ex('C13', 'm2-revenue-max', 'Electricity: MR = 0 at Q = 50', 'SL-W3', { a: 100, b: 2, mc: '' }, { Qrev: 50 });
ex('C14', 'm2-markup-mr', 'Universal Studios: P = 150, E = \u22125, MR = 120', 'g-m2-q03', { p: 150, E: -5, mc: 100 }, { mr: 120 });
ex('C14', 'm2-markup-elasticity', 'Boeing: P = 140, MR = 30 gives |E| = 14/11', 'SL-W3', { p: 140, mc: 30 }, { E: 14 / 11 });
ex('C14', 'm2-markup-mr', 'Gin check: MR at P = 20, E = \u22121.084', 'SL-W4', { p: 20, E: -1.084, mc: 5 }, { mr: [1.55, 0.01] });
ex('C15', 'm2-linear-demand-best-price', 'Airbus and Boeing as one firm: Q = 45, P = 55, profit 2025', 'Bertrand Competition', { a: 100, b: 1, mc: 10, fc: 0 }, { Q: 45, P: 55, profit: 2025 });
ex('C15', 'm2-linear-demand-best-price', 'TA practice P = 100 \u2212 Q, MC = 20: Q = 40, P = 60, profit 1600', 'SL-W8', { a: 100, b: 1, mc: 20, fc: 0 }, { Q: 40, P: 60, profit: 1600 });
ex('C15', 'm2-linear-demand-best-price', 'Gin: Q = 946.78, P = 21.73', 'SL-W4', { a: 2176.55, b: 56.6, mc: 5, fc: 0 }, { Q: [946.78, 0.01], P: [21.73, 0.01] });
ex('C15', 'm2-linear-demand-best-price', 'PS2 pharma, US: Q = 950,000, P = 52.50, profit 5,125,000', 'TA-W5', { a: 2000000, b: 20000, mc: 5, fc: 40000000 }, { Q: 950000, P: 52.5, profit: 5125000 });
ex('C15', 'm2-linear-demand-tr-tc', 'AI startup (SFS Q15): Q = 10', 'SFS Q15', { c1: 50, c2: 0.5, fc: 100, d1: 0, d2: 2 }, { Q: 10, P: 45 });
ex('C15', 'm2-regression', 'Sprinkles (SFS Q22): MR 3.0996 > MC 2, lower the price', 'SFS Q22', { int: 9099.533, b1: -1022.37, x1: 6, ...blanks('', 2, 8), mc: 2 }, { Q: [2965.313, 1e-3], mr: [3.0995665, 1e-4], todo: [3.0995665 - 2, 1e-4] });
ex('C16', 'm2-markup-price', 'Slides: MC = $10, E = \u22122, P = $20', 'M2 async: MR and Demand Elasticity', { mc: 10, E: -2 }, { p: 20 });
ex('C16', 'm2-markup-price', 'BMW US: $40,000', 'M2 in-person', { mc: 20000, E: -2 }, { p: 40000 });
ex('C16', 'm2-markup-price', 'BMW Germany: $30,000', 'M2 in-person', { mc: 20000, E: -3 }, { p: 30000 });
ex('C16', 'm2-markup-mr', 'BMW US: MR $18,000, raise the price', 'M2 in-person', { p: 36000, E: -2, mc: 20000 }, { mr: 18000, todo: -2000 });
ex('C16', 'm2-markup-mr', 'BMW Germany: MR $24,000, lower the price', 'M2 in-person', { p: 36000, E: -3, mc: 20000 }, { mr: 24000, todo: 4000 });
ex('C16', 'm2-markup-elasticity', 'iPhone: |E| = 1.83', 'M3-IP', { p: 1100, mc: 500 }, { E: [1100 / 600, 1e-9] });
ex('C16', 'm2-markup-price', 'Gin: MC = 5, |E| = 1.299, P = 21.73', 'SL-W4', { mc: 5, E: -1.299 }, { p: [21.73, 0.01] });
ex('C17', 'm2-regression', 'Airline route: Q = 103.65, E = \u22123.617', 'M2 async: Interpreting Regression Output', { int: 478.55, b1: -1.63, x1: 230, ...blanks('', 2, 8), mc: '' }, { Q: [103.65, 1e-9], E: [-3.617, 0.001] });
ex('C17', 'm2-regression', 'Gin and tonic: Q = 1044.55, E = \u22121.084', 'SL-W4', { int: 2202, b1: -56.6, x1: 20, b2: -23.3, x2: 2, b3: 42.3, x3: 0.5, ...blanks('', 4, 8), mc: '' }, { Q: [1044.55, 1e-9], E: [-1.084, 0.001] });
ex('C17', 'm2-regression', 'Sprinkles (SFS Q22): price coefficient \u22121022.37 at P = 6', 'SFS Q22', { int: 9099.533, b1: -1022.37, x1: 6, ...blanks('', 2, 8), mc: '' }, { Q: [2965.313, 1e-3] });
ex('C18', 'm2-breakeven', 'Boeing new aircraft: 150 planes, profit \u22121,600', 'TA-W2, PS1 Q2', { fc: 6000, p: 140, avc: 100, q: 110 }, { qbe: 150, profit: -1600 });
ex('C19', 'm2-economic-profit', "Cindy's startup: accounting 100,000, economic \u221250,000", 'M2 in-person', { rev: 300000, cost: 200000, opp: 150000 }, { acc: 100000, econ: -50000 });
ex('C19', 'm2-economic-profit', "Priya's vintage shop: accounting 120,000, economic 30,000", 'g-m2-q05', { rev: 500000, cost: 380000, opp: 90000 }, { acc: 120000, econ: 30000 });
ex('C20', 'm2-revenue-max', 'Electricity: revenue max at P = 25, Q = 50', 'SL-W3', { a: 100, b: 2, mc: '' }, { Prev: 25, Qrev: 50, TR: 1250 });
ex('C20', 'm2-revenue-max', 'Gin: revenue max P = 19.23; with MC = 5 profit max P = 21.73', 'SL-W4', { a: 2176.55, b: 56.6, mc: 5 }, { Qrev: [1088.275, 1e-9], Prev: [19.23, 0.01], Pprof: [21.73, 0.01] });
ex('C20', 'm2-revenue-max', 'Organic carrots: choke price $20', 'SL-W2', { a: 100, b: 5, mc: '' }, { choke: 20 });

// ---- Module 3
ex('C21', 'm3-cost-curves', 'TC = 10 + 2Q + Q\u00b2: TC(1) = 13, MC = 4', 'M3 async: Average and Marginal Cost', { fc: 10, b: 2, c: 1, q: 1, qm: '' }, { tc: 13, mc: 4 });
ex('C21', 'm3-cost-curves', 'TA Week 6, TC = 10 + 5Q + 0.5Q\u00b2: minimum ATC at Q = 4.47', 'TA-W6', { fc: 10, b: 5, c: 0.5, q: 4, qm: '' }, { qmin: [Math.sqrt(20), 1e-9], mc: 9, avc: 7, afc: 2.5 });
ex('C21', 'm3-cost-curves', 'Textbook TC = 1000 + 100Q + 10Q\u00b2: min ATC = MC = 300 at Q = 10', 'M3-IP', { fc: 1000, b: 100, c: 10, q: 10, qm: '' }, { qmin: 10, atcmin: 300, mc: 300, atc: 300, avc: 200, afc: 100 });
ex('C21', 'm4-cost-table', 'Firm X: at $26, 8 units, loss $1.04', 'SFS Q21', { price: 26 }, { q: 8, pr8: [-1.04, 1e-9] });
ex('C22', 'm3-production', 'One machine, workers 5 to 10: MP = 30, 28, 25, 22, 20', 'M3 async: Law of Diminishing Returns', { o1: 263, o2: 293, o3: 321, o4: 346, o5: 368, o6: 388 }, { mp2: 30, mp3: 28, mp4: 25, mp5: 22, mp6: 20 });
ex('C22', 'm3-production', 'Returns to scale: 93 to 190 is increasing', 'M3 async: Returns to Scale', { f1: 93, f2: 190 }, {});
ex('C22', 'm3-production', 'Doubling inputs doubles output: constant', 'definition', { f1: 100, f2: 200 }, {});
ex('C22', 'm3-production', 'Doubling inputs less than doubles output: decreasing', 'definition', { f1: 100, f2: 150 }, {});
ex('C23', 'm3-cost-effectiveness', 'Mexico 11.90, Spain 7.90, U.S. 3.59, Britain 3.20: Mexico wins', 'M3 async: Cost Effectiveness', {}, { r1: [25 / 2.1, 1e-9], r2: [100 / 12.66, 1e-9], r3: [61 / 16.98, 1e-9], r4: [44 / 13.74, 1e-9] });
ex('C24', 'm3-sunk-cost', 'Waterworld: finish (remaining $75M < $150M)', 'M3 async: Fixed and Sunk Costs', { rev: 150, budget: 175, sunk: 100 }, { remain: 75, fin: -25, stop: -100 });
ex('C25', 'm3-one-customer', 'P = 20 \u2212 Q, MC = 10: first-degree Q = 10, profit 50', 'M3 async: Two-Part Tariff', { a: 20, b: 1, mc: 10 }, { tQ: 10, tProfit: 50 });
ex('C26', 'm3-segment-pricing-elasticity', 'BMW: US $40,000, Germany $30,000', 'M2 in-person, TA-W3', {}, { opt1: 40000, opt2: 30000, mr1: 18000, mr2: 24000 });
ex('C26', 'm3-segment-pricing-linear', 'PS2 US/Brazil: US price $52.50, uniform about $50.33', 'TA-W5, PS2 Q1', {}, { P1: 52.5, Q1: 950000, Pu: [50.33, 0.01] });
ex('C27', 'm3-add-demand', 'Boba chain at $190: Santa Monica 5, Westwood 0', 'M3 async: Adding Demand Curves', { a1: 100, b1: 0.5, n1: 1, a2: 150, b2: 1, n2: 1, p: 190 }, { q1: 5, q2: 0, qj: 5 });
ex('C27', 'm3-add-demand', 'Boba chain at $100: 50 + 50 = 100', 'TA-W5', { a1: 100, b1: 0.5, n1: 1, a2: 150, b2: 1, n2: 1, p: 100 }, { qj: 100 });
ex('C27', 'm3-add-demand', 'Boba chain at $50: 75 + 100 = 175, joint line 250 \u2212 1.5P below $150', 'TA-W5', { a1: 100, b1: 0.5, n1: 1, a2: 150, b2: 1, n2: 1, p: 50 }, { qj: 175, ja: 250, jb: 1.5, kink: 150 });
ex('C27', 'm3-add-demand', 'Supercomputer renters: 180 \u2212 20P', 'TA-W5', { a1: 10, b1: 1, n1: 10, a2: 8, b2: 1, n2: 10, p: 2 }, { ja: 180, jb: 20, qj: 140 });
ex('C27', 'm3-segment-pricing-linear', 'A group drops out of the uniform price (my arithmetic: only the large market buys at 51)', 'C27 trap', { a1: 100, b1: 1, a2: 10, b2: 1, mc: 2, fc: 0, mon: 0 }, { Pu: 51, Qu: 49, uni: 2401 });
ex('C28', 'm3-two-part-tariff-wtp', 'SFS Q4: best simple price $13, 7 movies, $91', 'SFS Q4', { mc: 0, fee: 125 }, { price: 13, units: 7, profit: 91 });
ex('C29', 'm3-two-part-tariff-wtp', 'SFS Q5: flat fee $125 vs $91, extra $34', 'SFS Q5', { mc: 0, fee: 125 }, { flatMax: 169, flatProfit: 125, extra: 34 });
ex('C29', 'm3-one-customer', 'Netflix P = 20 \u2212 Q, MC = 0: simple $100, flat fee $200', 'M3 async: Flat Fee', { a: 20, b: 1, mc: 0 }, { sP: 10, sQ: 10, sProfit: 100, fFee: 200, fProfit: 200 });
ex('C29', 'm3-one-customer', "Gold's Gym P = 30 \u2212 3Q: 10 visits at a flat fee", 'g-m3-q03', { a: 10, b: 1 / 3, mc: 0 }, { fUse: 10 });
ex('C30', 'm3-one-customer', 'MoviePass P = 20 \u2212 Q, MC = 10: simple 25, flat 0, two-part 50', 'M3 async: Two-Part Tariff', { a: 20, b: 1, mc: 10 }, { sP: 15, sQ: 5, sProfit: 25, fFee: 200, fProfit: 0, tFee: 50, tQ: 10, tProfit: 50 });
ex('C30', 'm3-one-customer', 'Coffee shop Q = 12 \u2212 2P, MC = 1: 12.50, 24, 25', 'TA-W5', { a: 12, b: 2, mc: 1 }, { sP: 3.5, sProfit: 12.5, fFee: 36, fProfit: 24, tFee: 25, tQ: 10, tProfit: 25 });
ex('C30', 'm3-two-part-tariff-groups', 'Supercomputer (PS2 Q2): fees 32 and 18, total 500 (\u00d710,000)', 'TA-W5', { sc1: 1, sc2: 1 }, { entry1: 32, entry2: 18, total: 500 });
ex('C30', 'm3-segment-pricing-linear', 'Supercomputer, 10 + 10 customers, single price: combined 180 \u2212 20P, Q = 70, P = 5.5, profit 245', 'TA-W5', { a1: 100, b1: 10, a2: 80, b2: 10, mc: 2, fc: 0, mon: 0 }, { Pu: 5.5, Qu: 70, uni: 245 });

// ---- Module 4
ex('C32', 'm4-price-taker', 'Danielle, soybeans at $602: Q = 120, profit 36,000', 'M4-IP, live Nov 7', { price: 602, fc: 0, d1: 2, d2: 2.5 }, { q: 120, tr: 72240, tc: 36240, profit: 36000 });
ex('C32', 'm4-price-taker', 'Rose seller at $44: 20 boxes', 'g-m4-q05', { price: 44, fc: 0, d1: 4, d2: 1 }, { q: 20 });
ex('C32', 'm4-price-taker', 'Corn farm at $200: Q = 300, profit 2,000', 'SL-W7', { price: 200, fc: 25000, d1: 20, d2: 0.3 }, { q: 300, tr: 60000, tc: 58000, profit: 2000 });
ex('C33', 'm4-price-taker', 'Corn farm at $80: Q = 100, loss 22,000, AVC 50, operate', 'SL-W7', { price: 80, fc: 25000, d1: 20, d2: 0.3 }, { q: 100, profit: -22000, avc: 50 });
ex('C33', 'm4-operate-shutdown', "Pink's Hot Dogs: P 10, AVC 5, ATC 11: operate", 'SFS Q17', { price: 10, avc: 5, atc: 11 }, { op: -1, fixed: 6 });
ex('C33', 'm4-operate-shutdown', 'Pacific Park: P 30, AVC 20, ATC 45: operate', 'g-m4-q06', { price: 30, avc: 20, atc: 45 }, { op: -15 });
ex('C33', 'm4-operate-shutdown', 'Price below AVC: shut down', 'definition', { price: 4, avc: 5, atc: 11 }, {});
ex('C33', 'm4-cost-table', 'Firm X at $13: shut down, lose $80', 'SFS Q19', { price: 13 }, { q: 6, pr6: [-91.98, 1e-6], shut: -80 });
ex('C33', 'm4-cost-table', 'Firm X at $31: 9 units, profit 39.96', 'SFS Q20', { price: 31 }, { q: 9, pr9: [39.96, 1e-9] });
ex('C33', 'm4-cost-table', 'Firm X at $26: 8 units, loss 1.04, operate', 'SFS Q21', { price: 26 }, { q: 8, pr8: [-1.04, 1e-9] });
ex('C34', 'm3-cost-curves', 'Tree removal TC = 10,000 + 20Q + Q\u00b2: Q = 100 per firm, P = $220', 'TA-W7, PS3 Q2', { fc: 10000, b: 20, c: 1, q: 100, qm: 5000 }, { qmin: 100, atcmin: 220, mc: 220, atc: 220, n: 50 });
ex('C35', 'm4-monopoly-vs-competition', 'TA practice: competition Q 80, CS 3200', 'SL-W8', { a: 100, b: 1, mc: 20, fc: 0 }, { pcQ: 80, pcP: 20, pcCS: 3200, pcProfit: 0 });
ex('C35', 'm4-monopoly-vs-competition', 'TA practice: monopoly Q 40, P 60, CS 800, profit 1600, DWL 800', 'SL-W8', { a: 100, b: 1, mc: 20, fc: 0 }, { mQ: 40, mP: 60, mCS: 800, mProfit: 1600, dwl: 800 });
ex('C35', 'm4-monopoly-vs-competition', 'Airbus and Boeing as one firm: DWL 1,012.5', 'Bertrand Competition', { a: 100, b: 1, mc: 10, fc: 0 }, { mQ: 45, mP: 55, pcQ: 90, pcP: 10, dwl: 1012.5 });
ex('C36', 'm4-cournot', 'Cournot: 30 each, P = 40, profit 900', 'Cournot Competition', { A: 100, B: 1, mc1: 10, mc2: 10 }, { q1: 30, q2: 30, P: 40, pi1: 900, refl: 45 });
ex('C37', 'm4-cournot', 'Bertrand and competition: P = 10, Q = 90; monopoly 45 at 55', 'Bertrand Competition', { A: 100, B: 1, mc1: 10, mc2: 10 }, { qc: 90, pc: 10, qm: 45, pm: 55 });
const game = (name, src, names, pay, out) => ex('C38', 'm4-game-2x2', name, src, { row1: names[0], row2: names[1], col1: names[2], col2: names[3], r11: pay[0][0], c11: pay[0][1], r12: pay[1][0], c12: pay[1][1], r21: pay[2][0], c21: pay[2][1], r22: pay[3][0], c22: pay[3][1] }, out);
game('Diaper R&D (SFS Q18): both invest', 'SFS Q18', ['Invest', 'No', 'Invest', 'No'], [[40, 20], [80, -20], [-20, 60], [60, 40]], { count: 1 });
game('Opera and Bowling: two equilibria', 'SFS Q10', ['Opera', 'Bowling', 'Opera', 'Bowling'], [[5, 3], [0, 0], [0, 0], [2, 5]], { count: 2 });
game('Prisoner\u2019s dilemma: (Snitch, Snitch)', 'M4-IP', ['Quiet', 'Snitch', 'Quiet', 'Snitch'], [[-1, -1], [-3, 0], [0, -3], [-2, -2]], { count: 1 });
game('Ice-cream price game: (Low, Low)', 'live Nov 7', ['High', 'Low', 'High', 'Low'], [[100, 100], [50, 125], [125, 50], [75, 75]], { count: 1 });
game('Cournot as a game: only (30, 30)', 'live Nov 7', ['22.5', '30', '22.5', '30'], [[1012.5, 1012.5], [843.75, 1125], [1125, 843.75], [900, 900]], { count: 1 });
game('Split or Steal: three equilibria by the circling rule', 'live Nov 7', ['Split', 'Steal', 'Split', 'Steal'], [[50000, 50000], [0, 100000], [100000, 0], [0, 0]], { count: 3 });
ex('C39', 'm4-surplus', 'Avocados: Q = 20, P = 30, CS 400, PS 200; 16 sold gives DWL 24', 'SL-W8', { a: 70, b: 2, c: 10, d: 1, q1: 16 }, { Q: 20, P: 30, cs: 400, ps: 200, ts: 600, dwl: 24 });
ex('C40', 'm4-tax-incidence', 'PS3 Q3, $20 tax: buyers 40%, revenue 3200, DWL 400', 'TA-W7, PS3 Q3', { a: 200, b: 0.2, c: 100, d: 0.3, t: 20 }, { Q0: 200, P0: 160, Q1: 160, Pb: 168, Ps: 148, shB: 0.4, shS: 0.6, rev: 3200, dwl: 400 });
ex('C40', 'm4-tax-incidence', 'Avocados, $12 tax: P_B 38, P_S 26, buyers 2/3, revenue 192, DWL 24', 'SL-W8', { a: 70, b: 2, c: 10, d: 1, t: 12 }, { Q1: 16, Pb: 38, Ps: 26, shB: 2 / 3, rev: 192, dwl: 24 });
ex('C42', 'm4-beauty-contest', 'Class average 48.46: two thirds is 32.31', 'live Nov 7', { avg: 48.46, k: 1 }, { target: [32.31, 0.01], lvl: [33.33, 0.01] });
ex('C42', 'm4-beauty-contest', 'Level 2 is 22.2, level 3 is 14.8', 'live Nov 7', { avg: 48.46, k: 2 }, { lvl: [22.22, 0.01] });
ex('C42', 'm4-beauty-contest', 'Level 3 is 14.8', 'live Nov 7', { avg: 48.46, k: 3 }, { lvl: [14.81, 0.01] });

// ---- Module 5
ex('C43', 'm5-hhi', 'Search engine advertising: HHI 0.847, high', 'M5-IP', { s1: 92, s2: 2, s3: 1, s4: 1 }, { hhi: [0.847, 1e-9] });
ex('C43', 'm5-hhi', 'Ten equal firms: HHI 0.1, low', 'definition', { s1: 10, s2: 10, s3: 10, s4: 10, s5: 10, s6: 10, s7: 10, s8: 10, s9: 10, s10: 10 }, { hhi: 0.1 }, 5);
ex('C45', 'm5-realtor', 'Realtor at 5%: seller gains 190,000 from waiting, realtor 10,000', 'M5 async: Solutions to the Principal-Agent Model', { p0: 1000000, p1: 1200000, rate: 5 }, { s0: 950000, s1: 1140000, r0: 50000, r1: 60000, sg: 190000, rg: 10000 });
const cars = { v1: 2, v2: 4, v3: 6, v4: 8, v5: 10, v6: 12, v7: 14, v8: '', v9: '', v10: '' };
ex('C46', 'm5-adverse-selection', 'Seven used cars, class slide: 8, 7, 6, 5 ...', 'M5-IP', cars, { slide: '8 \u2192 7 \u2192 6 \u2192 5 \u2192 4 \u2192 3 \u2192 2' });
ex('C46', 'm5-adverse-selection', 'Seven used cars, practice-item rule: 8, 5, 3, 2', 'g-m5-q09 rule', cars, { thr: '8 \u2192 5 \u2192 3 \u2192 2' });
ex('C46', 'm5-adverse-selection', 'Motorcycles: 7,500 then 5,500', 'g-m5-q09', { v1: 4500, v2: 5500, v3: 6500, v4: 13500, v5: '', v6: '', v7: '', v8: '', v9: '', v10: '' }, { thr: '7,500 \u2192 5,500 \u2192 5,000 \u2192 4,500', slide: '7,500 \u2192 5,500 \u2192 5,000 \u2192 4,500' });

module.exports = E;
