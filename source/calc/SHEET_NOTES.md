# What is in the sheet "CT - Econ Final Formula Calculator" (read 2026-12-08)

14 tabs. Two index tabs (Main = "calculators you're likely to need on the exam", Additional = "less likely, kept for reference") and 12 calculator tabs. Inputs are yellow cells with blue text, answers are green. Every tab has a Formula block, a "How to use it" block and the calculator, with class/PS/practice answers beside the example numbers. No charts, named ranges, or hidden tabs.

| Tab | Calculators (inputs -> outputs) | Course concept / module |
|---|---|---|
| Main - Elasticity | A percent version (old/new P, Q -> %dP, %dQ, E); B point version (slope, P, Q -> E, elastic?); C income elasticity (%dIncome, %dQ -> E); D predict (E, %dP -> %dQ, %dRevenue) | M2 s1, s2, s3, s5, s6 |
| Main - MR and Markup | A MR at current price (P, E, MC -> MR, what to do); B optimal price (MC, E -> P); C elasticity from P and MC | M2 s8, s9, s10 (M3 s19) |
| Main - Linear Demand | A best price (a, b, MC, FC -> choke, Q*, P*, profit, CS, E); B check a price (P -> Q, E, MR, what to do); C from TR and TC (c1, c2, FC, d1, d2 -> Q*, profit) | M2 s4, s7, s8, s9; M1 s6 (CS); M4 s5 |
| Main - Segment Pricing | A two linear markets (a1,b1,a2,b2, MC, FC, monitoring -> segment P,Q,profit, uniform P,Q,profit, better choice); B two constant-elasticity markets (P, MC, E -> MR, what to do, optimal P) | M3 s3, s5, s6, new "US/Brazil" |
| Main - Two-Part Tariff | A two groups (a, b, MC, N, scale -> usage, entry fee, profit); B WTP table (total WTP by unit, MC, optional flat fee -> marginal WTP, best simple price, profit, best flat fee, extra profit) | M3 s7, s8, new "WTP table"; M1 s5 |
| Main - Cost Table | FC, price, TC or ATC by output -> MC, AVC, ATC, profit by Q; largest Q with MC <= P, operate/shut down, units, profit, breakeven and shutdown prices | M4 s3, s4; M3 s16, s17 |
| Main - Regression Demand | intercept, coefficient and value for up to 8 variables (price in row 1), optional MC -> Q, E, MR, what to do | M2 s11, s12 |
| Add - Breakeven | FC, P, AVC, optional Q -> breakeven Q, profit | M2 new "Break-even quantity" |
| Add - Tax Incidence | a, b, c, d, t -> Q0, P0, Q1, P buyers, P sellers, shares, revenue, DWL | M4 s12, s13; M1 s7, s9 |
| Add - Cournot | A, B, MC1, MC2 -> reaction intercept, q1, q2, P, profits, monopoly Q,P, competition/Bertrand Q,P | M4 s5, s7, s8, s10 |
| Add - Game 2x2 | move names + 8 payoffs -> Nash yes/no in each cell, count, dominant strategies | M4 s9, s10, new "ice-cream game" |
| Add - HHI | up to 10 market shares -> total, HHI, HHI x 10,000, concentration (DOJ 0.15 / 0.25) | M5 s1, s2 |

## Sheet formulas (cell refs are the sheet's)

Elasticity: B23 `(B20-B19)/B19`, B24 `(B22-B21)/B21`, B25 `IF(B23=0,0,B24/B23)`; B31 `IF(B30=0,0,B28*B29/B30)`; B32 `IF(ABS(B31)>1,"Elastic",IF(ABS(B31)=1,"Unit elastic","Inelastic"))`; B37 `IF(B35=0,0,B36/B35)`; B42 `B40*B41`; B43 `(1+B41)*(1+B42)-1`.
MR and Markup: B20 `IF(ABS(B18)=0,0,B17*(1-1/ABS(B18)))`; B21 compares B20 with B19 ("MR > MC: lower the price" / "MR < MC: raise the price" / "MR = MC: price is optimal"); B26 `IF(ABS(B25)<=1,"Needs |E| > 1",B24/(1-1/ABS(B25)))`; B31 `IF(B29=B30,0,B29/(B29-B30))`.
Linear demand: B23 `a/b`; B24 `MAX(0,(a-b*MC)/2)`; B25 `(B23+MC)/2`; B26 `(P-MC)*Q-FC`; B27 `0.5*Q*(B23-P)`; B28 `IF(Q=0,0,-b*P/Q)`; B32 `MAX(0,a-b*Pg)`; B33 `IF(B32=0,0,-b*Pg/B32)`; B34 `B23-2*B32/b`; B35 compares B34 with MC; B44 `(c1-d1)/(2*c2+2*d2)`; B45 `(c1*Q-c2*Q^2)-(FC+d1*Q+d2*Q^2)`.
Segment pricing: price `(a/b+MC)/2`, quantity `MAX(0,(a-b*MC)/2)`, variable profit `(P-MC)*Q`; gap `ABS(P1-P2)`; segment profit `vp1+vp2-FC-monitoring`; uniform price `((a1+a2)/(b1+b2)+MC)/2`; uniform Q `MAX(0,a1-b1*Pu)+MAX(0,a2-b2*Pu)`; uniform profit `(Pu-MC)*Qu-FC`; better = segment if its profit is larger. Part B: MR `P*(1-1/ABS(E))`, "Lower price"/"Raise price"/"Optimal", optimal price like markup B26.
Two-part tariff: usage `MAX(0,a-b*MC)`; entry fee `0.5*usage*(a/b-MC)*scale`; group profit `fee*N`. WTP table: marginal WTP `total(k)-total(k-1)`; profit `(MWTP-MC)*k`; `total-MC*k`; best price = MWTP at the first max profit (`INDEX/MATCH`); best flat fee `MAX(total-MC*k)`; flat profit `IF(fee<=maxflat,fee,0)`; extra = flat profit - best simple profit.
Cost table: TC used = TC, else ATC*Q; MC = TC(Q)-TC(Q-1) (Q=1: TC-FC); AVC `(TC-FC)/Q`; ATC `TC/Q`; profit `P*Q-TC`; Q* `MAXIFS(Q, MC, "<="&P)`; operate if `P>=AVC(Q*)`; units = Q* or 0; profit `(P-ATC)*units`, or `-FC` when shut down; breakeven `MIN(ATC)`, shutdown `MIN(AVC)`.
Regression: Q `intercept+SUMPRODUCT(coef,value)`; E `b1*P/Q`; MR `P*(1-1/ABS(E))`; what to do compares MR with the optional MC.
Breakeven: `IF(P<=AVC,"Never breaks even",FC/(P-AVC))`; profit `(P-AVC)*Q-FC`.
Tax: Q0 `(a-c)/(b+d)`; P0 `a-b*Q0`; Q1 `MAX(0,(a-c-t)/(b+d))`; Pb `a-b*Q1`; Ps `Pb-t`; buyers' share `(Pb-P0)/t`; revenue `t*Q1`; DWL `0.5*t*(Q0-Q1)`.
Cournot: q1 `MAX(0,(A-2*MC1+MC2)/(3B))`, q2 symmetric; P `A-B*(q1+q2)`; profit `(P-MC)*q`; monopoly Q `(A-MC1)/(2B)`, P `(A+MC1)/2`; competition Q `(A-MC1)/B`, P `MC1`.
Game: Nash (row i, col j) = row payoff >= row payoff in the other row (same column) AND column payoff >= column payoff in the other column (same row); dominance uses >= in both columns/rows.
HHI: `SUMPRODUCT(shares,shares)`, x 10,000, High if > 0.25, Moderate if >= 0.15, else Low.

## Quirks kept on purpose
- Blank input = 0, as in the sheet. A blank optional field (regression MC, WTP flat fee) behaves as the sheet's `=""` checks.
- Where a sheet shows `#DIV/0!` the page shows a dash.
- Segment pricing has one MC for part A (market 2's MC is `=B20`) and separate MCs for part B, as in the sheet.

## Added after the sheet

20 cards were added from the course catalog. They are listed in `coverage.md`. The sheet inventory above is unchanged.
