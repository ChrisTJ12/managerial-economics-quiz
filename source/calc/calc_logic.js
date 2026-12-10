/* Pure calculator logic, one entry per card id. The first 20 cards port the Google Sheet "CT - Econ Final Formula Calculator"
   (cell references are the sheet's). The rest come from course_calculations.md (C numbers are its types).
   Each entry takes the card's raw inputs (numbers, null for a blank, strings for text inputs) and returns outputs by key.
   Runs in the browser (window.CalcLogic) and in node (module.exports). */
(function (root) {
  'use strict';
  var z = function (x) { return x == null ? 0 : x; };          // a blank cell counts as 0 in a sheet formula
  var abs = Math.abs, max = Math.max, min = Math.min;
  var blank = function (x) { return x == null || x === ''; };
  var L = {};
  var fmtN = function (x) {
    var r = Math.round(x * 100) / 100, p = Math.abs(r).toFixed(2).replace(/\.?0+$/, '').split('.');
    return (r < 0 ? '\u2212' : '') + p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (p[1] ? '.' + p[1] : '');
  };
  var ARROW = ' \u2192 ';

  /* ---- Main - Elasticity ------------------------------------------------ */
  L['m2-elasticity-percent'] = function (v) {                    // B23:B25
    var pP = (z(v.np) - z(v.op)) / z(v.op), pQ = (z(v.nq) - z(v.oq)) / z(v.oq);
    var aP = (z(v.np) - z(v.op)) / ((z(v.np) + z(v.op)) / 2), aQ = (z(v.nq) - z(v.oq)) / ((z(v.nq) + z(v.oq)) / 2);   // course C8: midpoint (arc) version
    var E = pP === 0 ? 0 : pQ / pP;
    return { pP: pP, pQ: pQ, E: E, Ea: aP === 0 || !isFinite(aP) ? 0 : aQ / aP, kind: abs(E) > 1 ? 'Elastic' : (abs(E) === 1 ? 'Unit elastic' : 'Inelastic') };
  };
  L['m2-elasticity-point'] = function (v) {                      // B31:B32
    var E = z(v.q) === 0 ? 0 : z(v.slope) * z(v.p) / z(v.q);
    return { E: E, kind: abs(E) > 1 ? 'Elastic' : (abs(E) === 1 ? 'Unit elastic' : 'Inelastic') };
  };
  L['m2-elasticity-income'] = function (v) {                     // B37 (inputs are decimals here: percent boxes divide by 100 first)
    var E = z(v.pI) === 0 ? 0 : z(v.pQ) / z(v.pI);
    return { E: E, kind: E < 0 ? 'Inferior good' : (E > 1 ? 'Luxury good (normal, E > 1)' : (E > 0 ? 'Normal good' : 'No response')) };
  };
  L['m2-elasticity-predict'] = function (v) {                    // B42:B43
    var pQ = z(v.E) * z(v.pP), o = { pQ: pQ, pR: (1 + z(v.pP)) * (1 + pQ) - 1, q1: '', r0: '', r1: '' };
    if (!blank(v.p0) && !blank(v.q0)) { o.q1 = v.q0 * (1 + pQ); o.r0 = v.p0 * v.q0; o.r1 = v.p0 * (1 + z(v.pP)) * o.q1; }   // course C12: Q and TR before and after
    return o;
  };

  /* ---- Main - MR and Markup --------------------------------------------- */
  L['m2-markup-mr'] = function (v) {                             // B20:B21
    var mr = abs(z(v.E)) === 0 ? 0 : z(v.p) * (1 - 1 / abs(z(v.E)));
    return { mr: mr, todo: blank(v.mc) ? '' : mr - v.mc };
  };
  L['m2-markup-price'] = function (v) {                          // B26
    return { p: abs(z(v.E)) <= 1 ? '' : z(v.mc) / (1 - 1 / abs(z(v.E))) };
  };
  L['m2-markup-elasticity'] = function (v) {                     // B31
    return { E: z(v.p) === z(v.mc) ? 0 : z(v.p) / (z(v.p) - z(v.mc)) };
  };

  /* ---- Main - Linear Demand --------------------------------------------- */
  L['m2-linear-demand-best-price'] = function (v) {              // A: B23:B28, B: B32:B35
    var a = z(v.a), b = z(v.b), mc = z(v.mc), fc = z(v.fc);
    var choke = a / b, Q = max(0, (a - b * mc) / 2), P = (choke + mc) / 2;
    var o = { choke: choke, Q: Q, P: P, profit: (P - mc) * Q - fc, cs: 0.5 * Q * (choke - P), E: Q === 0 ? 0 : -b * P / Q };
    var q = max(0, a - b * z(v.pg));
    o.qg = q; o.Eg = q === 0 ? 0 : -b * z(v.pg) / q; o.mrg = choke - 2 * q / b;
    o.todo = blank(v.mc) ? '' : o.mrg - mc;
    if (blank(v.mc)) { o.Q = o.P = o.profit = o.cs = o.E = ''; }
    return o;
  };
  L['m2-linear-demand-tr-tc'] = function (v) {                   // C: B44:B45
    var c1 = z(v.c1), c2 = abs(z(v.c2)), fc = z(v.fc), d1 = z(v.d1), d2 = z(v.d2);
    var Q = (c1 - d1) / (2 * c2 + 2 * d2);
    return { Q: Q, P: c1 - c2 * Q, profit: (c1 * Q - c2 * Math.pow(Q, 2)) - (fc + d1 * Q + d2 * Math.pow(Q, 2)),
      c2note: z(v.c2) < 0 ? 'Used c\u2082 = ' + fmtN(c2) + '. TR = c\u2081Q \u2212 c\u2082Q\u00b2 already has the minus sign.' : '' };
  };

  /* ---- Main - Regression Demand ----------------------------------------- */
  L['m2-regression'] = function (v) {                            // B28:B31 (rows 18-25 = variables 1-8, row 18 = price)
    var s = z(v.int);
    for (var i = 1; i <= 8; i++) s += z(v['b' + i]) * z(v['x' + i]);
    var E = s === 0 ? 0 : z(v.b1) * z(v.x1) / s;
    var mr = abs(E) === 0 ? '' : z(v.x1) * (1 - 1 / abs(E));
    var todo = (blank(v.mc) || mr === '') ? '' : mr - v.mc;
    return { Q: s, E: E, mr: mr, todo: todo };
  };

  /* ---- Main - Segment Pricing ------------------------------------------- */
  L['m3-segment-pricing-linear'] = function (v) {                        // A: rows 21-34
    var mc = z(v.mc), o = {};
    [1, 2].forEach(function (k) {
      var a = z(v['a' + k]), b = z(v['b' + k]);
      var choke = a / b, P = (choke + mc) / 2, Q = max(0, (a - b * mc) / 2);
      o['choke' + k] = choke; o['P' + k] = P; o['Q' + k] = Q; o['vp' + k] = (P - mc) * Q;
    });
    o.gap = abs(o.P1 - o.P2);
    o.seg = o.vp1 + o.vp2 - z(v.fc) - z(v.mon);
    var Qat = function (P) { return max(0, z(v.a1) - z(v.b1) * P) + max(0, z(v.a2) - z(v.b2) * P); };      // course C27: a group drops out above its choke price
    var cands = [((z(v.a1) + z(v.a2)) / (z(v.b1) + z(v.b2)) + mc) / 2, (o.choke1 + mc) / 2, (o.choke2 + mc) / 2, o.choke1, o.choke2];
    o.Pu = cands[0];
    cands.forEach(function (P) { if ((P - mc) * Qat(P) > (o.Pu - mc) * Qat(o.Pu) + 1e-9) o.Pu = P; });
    o.Qu = Qat(o.Pu);
    o.uni = (o.Pu - mc) * o.Qu - z(v.fc);
    o.warn = o.Pu >= min(o.choke1, o.choke2);                 
    return o;
  };
  L['m3-segment-pricing-elasticity'] = function (v) {                    // B: rows 40-42
    var o = {};
    [1, 2].forEach(function (k) {
      var P = z(v['p' + k]), mc = z(v['mc' + k]), E = z(v['E' + k]);
      var mr = P * (1 - 1 / abs(E));
      o['mr' + k] = mr;
      o['todo' + k] = mr - mc;
      o['opt' + k] = abs(E) <= 1 ? '' : mc / (1 - 1 / abs(E));
    });
    return o;
  };

  /* ---- Main - Two-Part Tariff ------------------------------------------- */
  L['m3-two-part-tariff-groups'] = function (v) {                       // A: rows 23-27
    var o = {}, tot = 0;
    [1, 2].forEach(function (k) {
      var a = z(v['a' + k]), b = z(v['b' + k]), mc = z(v['mc' + k]);
      var use = max(0, a - b * mc);
      var fee = 0.5 * use * (a / b - mc) * z(v['sc' + k]);
      o['fee' + k] = mc; o['use' + k] = use; o['entry' + k] = fee; o['gp' + k] = fee * z(v['n' + k]);
      tot += o['gp' + k];
    });
    o.total = tot;
    return o;
  };
  L['m3-two-part-tariff-wtp'] = function (v) {                          // B: rows 33-59
    var mc = z(v.mc), o = {}, C = [], D = [], E = [], A = [];
    var prev = 0;
    for (var n = 1; n <= 20; n++) {
      var t = v['t' + n];
      if (blank(t)) { o['c' + n] = ''; o['d' + n] = ''; o['e' + n] = ''; prev = 0; continue; }
      var c = t - prev; prev = t;
      o['c' + n] = c; o['d' + n] = (c - mc) * n; o['e' + n] = t - mc * n;
      C.push(c); D.push(o['d' + n]); E.push(o['e' + n]); A.push(n);
    }
    if (!D.length) { ['price', 'units', 'profit', 'nsat', 'flatMax', 'flatBest', 'flatProfit', 'extra', 'tptUnits', 'tptFee', 'tptProfit'].forEach(function (k) { o[k] = ''; }); return o; }
    var mD = max.apply(null, D), idx = D.indexOf(mD);
    o.price = C[idx]; o.units = A[idx]; o.profit = mD;
    var k = 0;
    while (k < C.length && C[k] > 0) k++;
    if (k < C.length && C[k] < 0) k--;
    k = min(k, C.length - 1);
    o.nsat = A[k]; o.flatMax = v['t' + A[k]];
    o.flatBest = o.flatMax - mc * o.nsat;
    o.flatProfit = blank(v.fee) ? '' : (v.fee <= o.flatMax ? v.fee - mc * o.nsat : 0);
    o.extra = blank(v.fee) ? '' : o.flatProfit - o.profit;
    var mE = max.apply(null, E);
    o.tptUnits = A[E.indexOf(mE)]; o.tptFee = mE; o.tptProfit = mE;
    return o;
  };

  /* ---- Main - Cost Table ------------------------------------------------ */
  L['m4-cost-table'] = function (v) {                            // rows 21-49
    var fc = z(v.fc), P = z(v.price), o = {}, TC = [];
    if (blank(v.fc)) for (var r = 1; r <= 20; r++) if (!blank(v['afc' + r])) { fc = v['afc' + r] * r; break; }
    o.fcu = fc;
    for (var n = 1; n <= 20; n++) {
      var tc = v['tc' + n], atc = v['atc' + n], avc = v['avcin' + n], used;
      if (!blank(tc)) used = tc; else if (!blank(atc)) used = atc * n; else if (!blank(avc)) used = fc + avc * n; else used = '';
      TC[n] = used;
      o['used' + n] = used;
      if (used === '') { o['mc' + n] = ''; o['avc' + n] = ''; o['atc' + n] = ''; o['pr' + n] = ''; continue; }
      o['mc' + n] = !blank(v['mcin' + n]) ? v['mcin' + n] : (n === 1 ? used - fc : (TC[n - 1] === '' ? '' : used - TC[n - 1]));
      o['avc' + n] = !blank(avc) ? avc : (used - fc) / n;
      o['atc' + n] = used / n;
      o['pr' + n] = P * n - used;
    }
    var q = 0;
    for (n = 1; n <= 20; n++) if (o['mc' + n] !== '' && o['mc' + n] <= P && n > q) q = n;   // MAXIFS(A, E, "<="&price)
    o.q = q;
    o.avc = q === 0 ? '' : o['avc' + q];
    o.atc = q === 0 ? '' : o['atc' + q];
    o.shut = -fc;
    var as = [], vs = [];
    for (n = 1; n <= 20; n++) { if (o['atc' + n] !== '') as.push(o['atc' + n]); if (o['avc' + n] !== '') vs.push(o['avc' + n]); }
    o.be = as.length ? min.apply(null, as) : 0;
    o.sd = vs.length ? min.apply(null, vs) : 0;
    return o;
  };

  /* ---- Additional ------------------------------------------------------- */
  L['m2-breakeven'] = function (v) {                             // Add - Breakeven B17:B18
    return { qbe: z(v.p) <= z(v.avc) ? '' : z(v.fc) / (z(v.p) - z(v.avc)),
             profit: (z(v.p) - z(v.avc)) * z(v.q) - z(v.fc) };
  };
  L['m4-tax-incidence'] = function (v) {                         // Add - Tax Incidence B21:B29
    var a = z(v.a), b = z(v.b), c = z(v.c), d = z(v.d), t = z(v.t);
    var slope = b + d;
    if (slope <= 0) return {};
    var Q0 = max(0, (a - c) / slope), Q1 = max(0, (a - c - t) / slope);
    var P0 = Q0 > 0 ? a - b * Q0 : '', Pb = Q1 > 0 ? a - b * Q1 : '';
    var sh = t !== 0 && Q0 > 0 && Q1 > 0 ? (Pb - P0) / t : '';
    var surplus = function (q) { return q * (a - c - 0.5 * slope * q); };
    return { Q0: Q0, P0: P0, Q1: Q1, Pb: Pb, Ps: Q1 > 0 ? Pb - t : '', shB: sh, shS: sh === '' ? '' : 1 - sh, rev: t * Q1, dwl: surplus(Q0) - surplus(Q1) };
  };
  L['m4-cournot'] = function (v) {                               // Add - Cournot B19:B28
    var A = z(v.A), B = z(v.B), m1 = z(v.mc1), m2 = z(v.mc2);
    if (B <= 0) return {};
    var qm = max(0, (A - m1) / (2 * B));
    var q1 = max(0, (A - 2 * m1 + m2) / (3 * B)), q2 = max(0, (A - 2 * m2 + m1) / (3 * B));
    if (q1 === 0) q2 = max(0, (A - m2) / (2 * B));
    if (q2 === 0) q1 = qm;
    var P = A - B * (q1 + q2);
    return { refl: qm, q1: q1, q2: q2, P: P, pi1: (P - m1) * q1, pi2: (P - m2) * q2,
             qm: qm, pm: A - B * qm, qc: 2 * qm, pc: m1 };
  };
  L['m4-game-2x2'] = function (v) {                              // Add - Game 2x2 B28:B34 (r11,c11 = row/col payoff at row move 1, col move 1 ...)
    var y = function (c) { return c ? 'Yes' : 'No'; };
    var n11 = v.r11 >= v.r21 && v.c11 >= v.c12, n12 = v.r12 >= v.r22 && v.c12 >= v.c11;
    var n21 = v.r21 >= v.r11 && v.c21 >= v.c22, n22 = v.r22 >= v.r12 && v.c22 >= v.c21;
    var weak = function (strict, name) { return strict ? name : name + ' (weakly)'; };     // course C38: say when a tie makes it weak
    var rowDom = (v.r11 >= v.r21 && v.r12 >= v.r22) ? weak(v.r11 > v.r21 && v.r12 > v.r22, v.row1) : ((v.r21 >= v.r11 && v.r22 >= v.r12) ? weak(v.r21 > v.r11 && v.r22 > v.r12, v.row2) : 'None');
    var colDom = (v.c11 >= v.c12 && v.c21 >= v.c22) ? weak(v.c11 > v.c12 && v.c21 > v.c22, v.col1) : ((v.c12 >= v.c11 && v.c22 >= v.c21) ? weak(v.c12 > v.c11 && v.c22 > v.c21, v.col2) : 'None');
    return { n11: y(n11), n12: y(n12), n21: y(n21), n22: y(n22), count: n11 + n12 + n21 + n22, rowDom: rowDom, colDom: colDom };
  };
  L['m5-hhi'] = function (v) {                                   // Add - HHI B25:B28 (shares as decimals)
    var tot = 0, h = 0;
    for (var i = 1; i <= 10; i++) { var s = z(v['s' + i]); tot += s; h += s * s; }
    return { total: tot, hhi: h, hhi10k: h * 10000 };
  };

  /* ---- Course calculations that are not in the sheet (course_calculations.md, C numbers in comments) ------------- */
  var NONE = '';
  var sum = function (a) { return a.reduce(function (s, x) { return s + x; }, 0); };
  var listOf = function (v, prefix, n) { var a = []; for (var i = 1; i <= n; i++) if (!blank(v[prefix + i]) && !isNaN(v[prefix + i])) a.push(v[prefix + i]); return a; };

  L['m1-marginal'] = function (v) {                              // C2
    var o = { mc: z(v.q1) === z(v.q0) ? NONE : (z(v.t1) - z(v.t0)) / (z(v.q1) - z(v.q0)) }, units = 0, gain = 0, going = true;
    for (var i = 1; i <= 8; i++) {
      var empty = blank(v['mb' + i]) && blank(v['mc' + i]);
      o['n' + i] = empty ? NONE : z(v['mb' + i]) - z(v['mc' + i]);
      if (going && !empty && o['n' + i] >= 0) { units++; gain += o['n' + i]; } else going = false;
    }
    o.units = units; o.gain = gain;
    return o;
  };
  L['m1-consumer-surplus'] = function (v) {                      // C3, C4
    var o = { qd: NONE, cs: NONE, rev: NONE, qt: NONE, cst: NONE, revt: NONE };
    if (!blank(v.p)) {
      var buy = listOf(v, 'w', 8).filter(function (w) { return w >= v.p; });
      o.qd = buy.length; o.cs = sum(buy.map(function (w) { return w - v.p; })); o.rev = v.p * buy.length;
    }
    if (!blank(v.al) && !blank(v.be) && v.be > 0 && !blank(v.pt)) {
      o.qt = max(0, (v.al - v.pt) / v.be); o.cst = 0.5 * o.qt * max(0, v.al - v.pt); o.revt = v.pt * o.qt;
    }
    return o;
  };
  L['m1-flip-line'] = function (v) {                             // C5: P = c + d*Q  <->  Q = a + b*P is the same line turned around
    var flip = function (i, s) { return s === 0 || blank(s) ? [NONE, NONE] : [-z(i) / s, 1 / s]; };
    var f = flip(v.pc, v.pd), g = flip(v.qa2, v.qb2);
    return { qa: f[0], qb: f[1], pc2: g[0], pd2: g[1] };
  };
  L['m1-equilibrium'] = function (v) {                           // C6 (regular form Q = a - bP and Q = c + dP)
    var den = z(v.db) + z(v.sb);
    if (den === 0) return { P0: NONE, Q0: NONE, P1: NONE, Q1: NONE };
    var P0 = (z(v.da) - z(v.sa)) / den, P1 = (z(v.da) + z(v.sh) - z(v.sa)) / den;
    return { P0: P0, Q0: z(v.da) - z(v.db) * P0, P1: P1, Q1: z(v.da) + z(v.sh) - z(v.db) * P1 };
  };

  L['m2-elasticity-cross'] = function (v) {                      // C11
    var kind = function (E) { return E === '' ? '' : (E > 0 ? 'Substitutes' : (E < 0 ? 'Complements' : 'Unrelated')); };
    var E = z(v.pX) === 0 ? NONE : z(v.pQ) / z(v.pX), E2 = z(v.q) === 0 ? NONE : z(v.coef) * z(v.px) / z(v.q);
    return { E: E, kind: kind(E), E2: E2, kind2: kind(E2) };
  };
  L['m2-economic-profit'] = function (v) {                       // C19
    var acc = z(v.rev) - z(v.cost), econ = acc - z(v.opp);
    return { acc: acc, econ: econ };
  };
  L['m2-revenue-max'] = function (v) {                           // C20 (Q = a - bP)
    var a = z(v.a), b = z(v.b);
    if (b === 0) return {};
    var choke = a / b, o = { choke: choke, Qrev: a / 2, Prev: choke / 2, TR: a * choke / 4, Pprof: NONE, Qprof: NONE };
    if (!blank(v.mc)) {
      if (v.mc >= choke) { o.Pprof = 0; o.Qprof = 0; }
      else { o.Pprof = (choke + v.mc) / 2; o.Qprof = (a - b * v.mc) / 2; }
    }
    return o;
  };

  L['m3-cost-curves'] = function (v) {                           // C21 mode A, C34
    var fc = z(v.fc), b = z(v.b), c = z(v.c), d = z(v.d), o = { vc: NONE, tc: NONE, mc: NONE, avc: NONE, atc: NONE, afc: NONE, qmin: NONE, atcmin: NONE, n: NONE };
    if (!blank(v.q)) {
      var q = v.q;
      o.vc = b * q + c * q * q + d * q * q * q; o.tc = fc + o.vc; o.mc = b + 2 * c * q + 3 * d * q * q;
      if (q !== 0) { o.avc = o.vc / q; o.afc = fc / q; o.atc = o.tc / q; }
    }
    if (d === 0 && c > 0 && fc >= 0) {
      o.qmin = Math.sqrt(fc / c); o.atcmin = b + 2 * c * o.qmin;
      if (!blank(v.qm) && o.qmin > 0) o.n = v.qm / o.qmin;
    }
    return o;
  };
  L['m3-production'] = function (v) {                            // C22
    var o = { trend: NONE, rts: NONE }, mp = [];
    for (var i = 1; i <= 8; i++) {
      var d = (i > 1 && !blank(v['o' + i]) && !blank(v['o' + (i - 1)])) ? v['o' + i] - v['o' + (i - 1)] : NONE;
      o['mp' + i] = d; if (d !== NONE) mp.push(d);
    }
    if (mp.length >= 2) o.trend = mp.every(function (x, k) { return k === 0 || x < mp[k - 1]; }) ? 'Marginal product is falling (diminishing returns)' : 'Marginal product is not falling';
    if (!blank(v.f1) && !blank(v.f2) && v.f1 > 0) {
      var r = v.f2 / (2 * v.f1);
      o.rts = abs(r - 1) < 1e-9 ? 'Constant returns to scale' : (r > 1 ? 'Increasing returns to scale' : 'Decreasing returns to scale');
    }
    return o;
  };
  L['m3-cost-effectiveness'] = function (v) {                    // C23
    var o = { best: NONE }, top = -Infinity;
    for (var i = 1; i <= 6; i++) {
      var r = (blank(v['ben' + i]) || blank(v['cost' + i]) || v['cost' + i] === 0) ? NONE : v['ben' + i] / v['cost' + i];
      o['r' + i] = r;
    }
    return o;
  };
  L['m3-sunk-cost'] = function (v) {                             // C24
    var remain = z(v.budget) - z(v.sunk);
    return { remain: remain, fin: z(v.rev) - z(v.budget), stop: -z(v.sunk) };
  };
  L['m3-one-customer'] = function (v) {                          // C25, C29, C30 (one customer, Q = a - bP)
    var a = z(v.a), b = z(v.b), mc = z(v.mc);
    if (b === 0) return {};
    var choke = a / b, sQ = max(0, (a - b * mc) / 2), sP = (choke + mc) / 2, tQ = max(0, a - b * mc);
    var o = { sP: sP, sQ: sQ, sProfit: (sP - mc) * sQ, fFee: 0.5 * a * choke, fUse: a, tQ: tQ, tFee: 0.5 * tQ * max(0, choke - mc) };
    o.fProfit = o.fFee - mc * a; o.tProfit = o.tFee;
    var best = max(o.sProfit, o.fProfit, o.tProfit);
    return o;
  };
  L['m3-add-demand'] = function (v) {                            // C27
    var o = {}, n1 = z(v.n1), n2 = z(v.n2);
    o.q1 = n1 * max(0, z(v.a1) - z(v.b1) * z(v.p)); o.q2 = n2 * max(0, z(v.a2) - z(v.b2) * z(v.p)); o.qj = o.q1 + o.q2;
    o.ja = n1 * z(v.a1) + n2 * z(v.a2); o.jb = n1 * z(v.b1) + n2 * z(v.b2);
    o.kink = (z(v.b1) === 0 || z(v.b2) === 0) ? NONE : min(z(v.a1) / z(v.b1), z(v.a2) / z(v.b2));
    o.seg = o.bP = o.bQ = o.bProfit = NONE;
    if (blank(v.mc) || o.kink === NONE || o.jb === 0) { o.seg = blank(v.mc) ? 'Enter MC to price it' : NONE; return o; }
    var mc = v.mc, hi = z(v.a1) / z(v.b1) >= z(v.a2) / z(v.b2) ? 1 : 2;
    var ha = (hi === 1 ? n1 * z(v.a1) : n2 * z(v.a2)), hb = (hi === 1 ? n1 * z(v.b1) : n2 * z(v.b2));
    var best = null;
    [[o.ja, o.jb, function (P) { return P <= o.kink + 1e-9; }, 'Both groups buy (P* is below the kink)'],
     [ha, hb, function (P) { return P >= o.kink - 1e-9; }, 'Only Group ' + hi + ' buys (P* is above the kink)']].forEach(function (c) {
      var P = (c[0] / c[1] + mc) / 2, Q = max(0, c[0] - c[1] * P), pr = (P - mc) * Q;
      if (c[2](P) && Q > 0 && (!best || pr > best.pr)) best = { P: P, Q: Q, pr: pr, seg: c[3] };
    });
    if (!best) { o.seg = 'No profitable price (MC is above every choke price)'; return o; }
    o.seg = best.seg; o.bP = best.P; o.bQ = best.Q; o.bProfit = best.pr;
    return o;
  };

  L['m4-price-taker'] = function (v) {                           // C32 (TC = FC + d1*Q + d2*Q^2, price taker)
    var P = z(v.price), fc = z(v.fc), d1 = z(v.d1), d2 = z(v.d2);
    if (d2 <= 0) return {};
    var q = max(0, (P - d1) / (2 * d2)), tr = P * q, tc = fc + d1 * q + d2 * q * q, avc = d1 + d2 * q;
    return { q: q, tr: tr, tc: tc, profit: tr - tc, atc: q > 0 ? tc / q : NONE, avc: q > 0 ? avc : NONE, shut: -fc };
  };
  function bestQ(P, b, c, d) {
    var roots = [];
    if (d === 0) { if (c > 0) roots.push((P - b) / (2 * c)); }
    else {
      var A = 3 * d, B = 2 * c, C = b - P, disc = B * B - 4 * A * C;
      if (disc >= 0) { roots.push((-B + Math.sqrt(disc)) / (2 * A)); roots.push((-B - Math.sqrt(disc)) / (2 * A)); }
    }
    var best = 0, bp = -Infinity;
    roots.forEach(function (q) {
      if (!(q > 0)) return;
      var pr = P * q - (b * q + c * q * q + d * q * q * q);
      if (pr > bp) { bp = pr; best = q; }
    });
    return best;
  }
  L['m4-operate-shutdown'] = function (v) {                      // C33 (per-unit numbers at the output where MC = P)
    var o = { op: z(v.price) - z(v.atc), fixed: z(v.atc) - z(v.avc) };
    o.shut = -o.fixed;
    o.pshut = -z(v.a);
    ['pq', 'pfc', 'pvc', 'pavc', 'patc', 'pmc', 'ptr', 'ptc', 'pprofit'].forEach(function (k) { o[k] = NONE; });
    if (blank(v.a) && blank(v.b) && blank(v.c) && blank(v.d)) return o;
    var a = z(v.a), b = z(v.b), c = z(v.c), d = z(v.d), P = z(v.price);
    var q = blank(v.price) ? 0 : bestQ(P, b, c, d);
    var vc = b * q + c * q * q + d * q * q * q, tc = a + vc;
    o.pq = q; o.pfc = a; o.pvc = vc; o.ptc = tc; o.pmc = b + 2 * c * q + 3 * d * q * q;
    if (q > 0) {
      o.pavc = vc / q; o.patc = tc / q; o.ptr = P * q; o.pprofit = P * q - tc;
    } else {
      o.pprofit = -a;
    }
    return o;
  };
  L['m4-monopoly-vs-competition'] = function (v) {               // C35 (P = a - bQ, constant MC)
    var a = z(v.a), b = z(v.b), mc = z(v.mc), fc = z(v.fc);
    if (b <= 0) return {};
    var pcQ = max(0, (a - mc) / b), mQ = pcQ / 2, mP = a - b * mQ;
    return { pcQ: pcQ, pcP: mc, pcCS: 0.5 * pcQ * (a - mc), pcProfit: -fc,
             mQ: mQ, mP: mP, mCS: 0.5 * mQ * (a - mP), mProfit: (mP - mc) * mQ - fc, dwl: 0.5 * (pcQ - mQ) * (mP - mc) };
  };
  L['m4-surplus'] = function (v) {                               // C39 (demand P = a - bQ, supply P = c + dQ)
    var a = z(v.a), b = z(v.b), c = z(v.c), d = z(v.d);
    if (b + d <= 0) return {};
    var Q = (a - c) / (b + d), P = a - b * Q;
    if (Q <= 0) return { Q: 0, P: NONE, cs: 0, ps: 0, ts: 0, dwl: NONE };
    var o = { Q: Q, P: P, cs: 0.5 * Q * (a - P), ps: 0.5 * Q * (P - c), dwl: NONE };
    o.ts = o.cs + o.ps;
    if (!blank(v.q1)) o.dwl = 0.5 * abs(Q - v.q1) * abs((a - b * v.q1) - (c + d * v.q1));
    return o;
  };
  L['m4-beauty-contest'] = function (v) {                        // C42
    return { target: 2 / 3 * z(v.avg), lvl: blank(v.k) ? NONE : 50 * Math.pow(2 / 3, v.k) };
  };

  L['m5-realtor'] = function (v) {                               // C45 (rate arrives as a decimal)
    var c = z(v.rate), s0 = z(v.p0) * (1 - c), s1 = z(v.p1) * (1 - c), r0 = z(v.p0) * c, r1 = z(v.p1) * c;
    return { s0: s0, s1: s1, r0: r0, r1: r1, sg: s1 - s0, rg: r1 - r0 };
  };
  L['m5-adverse-selection'] = function (v) {                     // C46: both conventions, the class slide and the practice items
    var vals = listOf(v, 'v', 10);
    var run = function (oneAtATime) {
      var rem = vals.slice().sort(function (x, y) { return x - y; }), seq = [];
      for (var guard = 0; guard < 50 && rem.length; guard++) {
        var offer = sum(rem) / rem.length, next;
        seq.push(fmtN(offer));
        if (oneAtATime) next = rem[rem.length - 1] > offer + 1e-9 ? rem.slice(0, -1) : rem;
        else next = rem.filter(function (x) { return x <= offer + 1e-9; });
        if (next.length === rem.length) break;
        rem = next;
      }
      return seq.length ? seq.join(ARROW) : NONE;
    };
    return { slide: run(true), thr: run(false) };
  };

  root.CalcLogic = L;
  if (typeof module !== 'undefined' && module.exports) module.exports = L;
})(typeof window !== 'undefined' ? window : globalThis);
