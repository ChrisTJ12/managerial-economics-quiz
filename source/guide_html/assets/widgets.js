/* Interactive widgets for the Managerial Economics guide. SVG + vanilla JS.
   Every number comes from a formula on the flyers; the formula used is printed under each widget. */
(function(){
'use strict';
var NS = 'http://www.w3.org/2000/svg';
var C = {D:'#2774ae', S:'#c47b12', MR:'#c8960a', MC:'#c47b12', ATC:'#7b5ea7', AVC:'#3a9a8a', AFC:'#8aa0b2',
         CS:'rgba(39,116,174,.22)', PS:'rgba(196,123,18,.25)', DWL:'rgba(214,69,65,.38)', GOV:'rgba(20,108,54,.22)',
         PROFIT:'rgba(20,108,54,.25)', ink:'#1c2833', axis:'#8aa0b2', navy:'#003b5c', red:'#9b2c2c', green:'#146c36'};

function h(tag, attrs, parent, text){
  var e = document.createElement(tag);
  if (attrs) for (var k in attrs) { if (k === 'class') e.className = attrs[k]; else e.setAttribute(k, attrs[k]); }
  if (text != null) e.textContent = text;
  if (parent) parent.appendChild(e);
  return e;
}
function s(tag, attrs, parent, text){
  var e = document.createElementNS(NS, tag);
  if (attrs) for (var k in attrs) e.setAttribute(k, attrs[k]);
  if (text != null) e.textContent = text;
  if (parent) parent.appendChild(e);
  return e;
}
function n(x, d){
  if (!isFinite(x)) return x > 0 ? '∞' : '−∞';
  if (d == null) d = 2;
  var v = Math.abs(x) < 1e-9 ? 0 : x;
  var str = v.toLocaleString('en-US', {maximumFractionDigits: d, minimumFractionDigits: 0});
  return str.replace('-', '−');
}
function money(x, d){ return (x < 0 ? '−$' : '$') + n(Math.abs(x), d == null ? 2 : d); }
function clamp(v, a, b){ return Math.max(a, Math.min(b, v)); }
function niceStep(range){ return Math.pow(10, Math.floor(Math.log10(range / 100))); }
function snap(v, step, min){ return +(Math.round((v - min) / step) * step + min).toFixed(6); }

/* ---------- chart scaffold */
function Chart(parent, o){
  var W = o.w || 360, H = (o.h || 230) + 22, L = 40, R = 14, T = 24, B = 40;
  var svg = s('svg', {viewBox: '0 0 ' + W + ' ' + H, class: 'wsvg', role: 'img', 'aria-label': o.label || 'chart'}, parent);
  var c = {svg: svg, W: W, H: H, xmin: o.xmin || 0, xmax: o.xmax, ymin: o.ymin || 0, ymax: o.ymax,
    x: function(v){ return L + (v - c.xmin) / (c.xmax - c.xmin) * (W - L - R); },
    y: function(v){ return H - B - (v - c.ymin) / (c.ymax - c.ymin) * (H - T - B); },
    ix: function(px){ return c.xmin + (px - L) / (W - L - R) * (c.xmax - c.xmin); },
    L: L, R: R, T: T, B: B};
  c.bg = s('g', null, svg); c.fg = s('g', null, svg); c.top = s('g', null, svg);
  s('line', {x1: L, y1: T - 4, x2: L, y2: H - B, stroke: C.axis, 'stroke-width': 1.5}, svg);
  s('line', {x1: L, y1: H - B, x2: W - R + 4, y2: H - B, stroke: C.axis, 'stroke-width': 1.5}, svg);
  var yl = o.yl || 'P';
  s('text', {x: yl.length > 3 ? 4 : L - 6, y: T - 8, 'text-anchor': yl.length > 3 ? 'start' : 'end', class: 'ax'}, svg, yl);
  s('text', {x: W - R, y: H - B + 33, 'text-anchor': 'end', class: 'ax'}, svg, o.xl || 'Q');
  (o.xt || []).forEach(function(t){ s('text', {x: c.x(t), y: H - B + 14, 'text-anchor': 'middle', class: 'tk'}, svg, n(t, 1)); });
  (o.yt || []).forEach(function(t){ s('text', {x: L - 5, y: c.y(t) + 4, 'text-anchor': 'end', class: 'tk'}, svg, n(t, 1)); });
  c.clear = function(){ c.bg.textContent = ''; c.fg.textContent = ''; c.top.textContent = ''; };
  c.line = function(x1, y1, x2, y2, col, w, dash, g){
    return s('line', {x1: c.x(x1), y1: c.y(y1), x2: c.x(x2), y2: c.y(y2), stroke: col, 'stroke-width': w || 3,
      'stroke-dasharray': dash || 'none', 'stroke-linecap': 'round'}, g || c.fg); };
  c.fn = function(f, x0, x1, col, w, dash, g){
    var d = '', k, N = 80, first = true;
    for (k = 0; k <= N; k++) {
      var xv = x0 + (x1 - x0) * k / N, yv = f(xv);
      if (!isFinite(yv) || yv > c.ymax * 1.6 || yv < c.ymin - (c.ymax - c.ymin) * .6) { first = true; continue; }
      yv = clamp(yv, c.ymin - (c.ymax - c.ymin) * .05, c.ymax * 1.05);
      d += (first ? 'M' : 'L') + c.x(xv).toFixed(1) + ' ' + c.y(yv).toFixed(1) + ' '; first = false;
    }
    return s('path', {d: d, fill: 'none', stroke: col, 'stroke-width': w || 3, 'stroke-dasharray': dash || 'none', 'stroke-linejoin': 'round'}, g || c.fg);
  };
  c.poly = function(pts, fill, g){
    return s('polygon', {points: pts.map(function(p){ return c.x(p[0]).toFixed(1) + ',' + c.y(p[1]).toFixed(1); }).join(' '), fill: fill}, g || c.bg); };
  c.dot = function(x, y, col, r){ return s('circle', {cx: c.x(x), cy: c.y(y), r: r || 6, fill: col || C.navy, stroke: '#fff', 'stroke-width': 2}, c.top); };
  c.label = function(x, y, t, col, anchor, cls){ return s('text', {x: c.x(x), y: c.y(y), fill: col || C.ink, 'text-anchor': anchor || 'start', class: cls || 'lb'}, c.top, t); };
  c.guide = function(x, y){ c.line(x, c.ymin, x, y, '#5c6b76', 1.3, '4 4', c.bg); c.line(c.xmin, y, x, y, '#5c6b76', 1.3, '4 4', c.bg); };
  /* horizontal drag on the chart moves the x variable; vertical swipes still scroll the page */
  c.dragX = function(cb){
    svg.style.touchAction = 'pan-y'; svg.classList.add('draggable');
    var on = false;
    function at(e){ var r = svg.getBoundingClientRect(); return c.ix((e.clientX - r.left) / r.width * W); }
    svg.addEventListener('pointerdown', function(e){ on = true; try { svg.setPointerCapture(e.pointerId); } catch(_){} cb(at(e)); });
    svg.addEventListener('pointermove', function(e){ if (on) cb(at(e)); });
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(function(t){ svg.addEventListener(t, function(){ on = false; }); });
  };
  return c;
}

/* ---------- controls */
function Slider(parent, o, cb){
  var row = h('label', {class: 'wsl'}, parent);
  var top = h('span', {class: 'wsl-t'}, row);
  h('span', {class: 'wsl-l'}, top, o.label);
  var out = h('output', {class: 'wsl-v'}, top);
  var inp = h('input', {type: 'range', min: o.min, max: o.max, step: o.step || 1, value: o.value, 'aria-label': o.label}, row);
  function show(){ out.textContent = (o.fmt || function(v){ return n(v); })(+inp.value); }
  inp.addEventListener('input', function(){ show(); cb(+inp.value); });
  show();
  return {el: inp, set: function(v){ inp.value = v; show(); }, get: function(){ return +inp.value; }};
}
function Readout(parent){
  var box = h('div', {class: 'wro'}, parent);
  return {set: function(rows){
    box.textContent = '';
    rows.forEach(function(r){
      var d = h('div', {class: 'wro-i' + (r[2] ? ' ' + r[2] : '')}, box);
      h('span', {class: 'wro-k'}, d).innerHTML = r[0];
      h('span', {class: 'wro-v'}, d, r[1]);
    });
  }};
}
function Seg(parent, opts, val, cb){
  var g = h('div', {class: 'wseg', role: 'group'}, parent), btns = [];
  opts.forEach(function(o){
    var b = h('button', {type: 'button', 'aria-pressed': o[0] === val ? 'true' : 'false'}, g, o[1]);
    b.addEventListener('click', function(){ btns.forEach(function(x){ x.setAttribute('aria-pressed', 'false'); }); b.setAttribute('aria-pressed', 'true'); cb(o[0]); });
    btns.push(b);
  });
  return g;
}
function Shell(root, title, src){
  root.textContent = '';
  var head = h('div', {class: 'w-h'}, root);
  h('span', {class: 'w-badge'}, head, 'Try it');
  h('span', {class: 'w-t'}, head, title);
  var body = h('div', {class: 'w-b'}, root);
  var foot = h('div', {class: 'w-f'}, root);
  if (src) h('div', {class: 'w-src'}, foot, src);
  return {body: body, foot: foot, eq: function(html){ var d = h('div', {class: 'w-eq'}, foot); d.innerHTML = html; return d; }};
}
function legend(parent, items){
  var l = h('div', {class: 'wlg'}, parent);
  items.forEach(function(it){ var sp = h('span', null, l); h('i', {style: 'background:' + it[1]}, sp); sp.appendChild(document.createTextNode(it[0])); });
}
function frac(a, b){ return '<span class="sf"><span class="sn">' + a + '</span><span class="sd">' + b + '</span></span>'; }

var W = {};

/* (a) Supply and demand with shifts. Inverse curves: D: P = a − bQ, S: P = c + dQ */
W.sd = function(root, cfg){
  var sh = Shell(root, 'Shift demand and supply', cfg.src);
  var a = cfg.a, b = cfg.b, c0 = cfg.c, d = cfg.d, st = {sD: 0, sS: 0, p: null};
  var ch = Chart(sh.body, {xmax: cfg.qmax, ymax: cfg.pmax, xt: [0, cfg.qmax / 2, cfg.qmax], yt: [0, cfg.pmax / 2, cfg.pmax], label: 'Supply and demand'});
  legend(sh.body, [['Demand', C.D], ['Supply', C.S], ['Dashed = original', '#8aa0b2']]);
  var ctr = h('div', {class: 'wctl'}, sh.body);
  var R = Readout(sh.body);
  var step = cfg.qmax / 100;
  Slider(ctr, {label: 'Demand shift (units at every price)', min: -cfg.qmax * .3, max: cfg.qmax * .3, step: step, value: 0, fmt: function(v){ return (v > 0 ? '+' : '') + n(v, 0); }}, function(v){ st.sD = v; draw(); });
  Slider(ctr, {label: 'Supply shift (units at every price)', min: -cfg.qmax * .3, max: cfg.qmax * .3, step: step, value: 0, fmt: function(v){ return (v > 0 ? '+' : '') + n(v, 0); }}, function(v){ st.sS = v; draw(); });
  var probe = null;
  if (!cfg.noprobe) probe = Slider(ctr, {label: 'Try a price (excess supply / demand)', min: c0, max: a, step: niceStep(a - c0), value: (a * d + c0 * b) / (b + d), fmt: function(v){ return n(v, 2); }}, function(v){ st.p = v; draw(); });
  var eq = sh.eq('');
  function eqm(sD, sS){ var q = (a - c0 + b * sD + d * sS) / (b + d); return [q, a - b * (q - sD)]; }
  function draw(){
    ch.clear();
    var e0 = eqm(0, 0), e1 = eqm(st.sD, st.sS), aD = a + b * st.sD, cS = c0 - d * st.sS;
    var shifted = st.sD !== 0 || st.sS !== 0;
    if (shifted) {
      ch.fn(function(q){ return a - b * q; }, 0, a / b, '#8aa0b2', 2, '6 5');
      ch.fn(function(q){ return c0 + d * q; }, 0, cfg.qmax, '#8aa0b2', 2, '6 5');
    }
    ch.fn(function(q){ return aD - b * q; }, 0, Math.min(cfg.qmax, aD / b), C.D, 3.2);
    ch.fn(function(q){ return cS + d * q; }, Math.max(0, -cS / d), cfg.qmax, C.S, 3.2);
    ch.label(Math.min(cfg.qmax * .97, (aD - cfg.pmax * .08) / b), cfg.pmax * .1, 'D', C.D, 'end');
    ch.label(cfg.qmax * .97, Math.min(cfg.pmax * .97, cS + d * cfg.qmax * .97) - cfg.pmax * .05, 'S', C.S, 'end');
    ch.guide(e1[0], e1[1]);
    if (shifted) ch.dot(e0[0], e0[1], '#8aa0b2', 5);
    ch.dot(e1[0], e1[1], C.navy, 6.5);
    var rows = [['Equilibrium P*', n(e1[1], 2)], ['Equilibrium Q*', n(e1[0], 1)]];
    if (shifted) {
      var dp = e1[1] - e0[1], dq = e1[0] - e0[0];
      rows.push(['Price', (dp > 1e-9 ? '↑ ' : dp < -1e-9 ? '↓ ' : '= ') + n(dp, 2), dp > 0 ? 'up' : dp < 0 ? 'down' : '']);
      rows.push(['Quantity', (dq > 1e-9 ? '↑ ' : dq < -1e-9 ? '↓ ' : '= ') + n(dq, 1), dq > 0 ? 'up' : dq < 0 ? 'down' : '']);
    }
    if (probe && st.p != null) {
      var p = st.p, qd = Math.max(0, (aD - p) / b), qs = Math.max(0, (p - cS) / d);
      ch.line(0, p, cfg.qmax, p, C.red, 1.6, '3 4');
      ch.label(cfg.qmax * .02, p + cfg.pmax * .03, 'Try P = ' + n(p, 2), C.red);
      if (Math.abs(qd - qs) > cfg.qmax * .004) {
        ch.line(Math.min(qd, qs), p, Math.max(qd, qs), p, C.red, 5);
        rows.push([qs > qd ? 'Excess supply' : 'Excess demand', n(Math.abs(qs - qd), 1) + ' units → price ' + (qs > qd ? 'falls' : 'rises'), 'warn']);
      } else rows.push(['At this price', 'Q_D = Q_S (equilibrium)', 'ok']);
    }
    R.set(rows);
    eq.innerHTML = 'Demand: P = ' + n(aD, 3) + ' − ' + n(b, 4) + 'Q &nbsp;·&nbsp; Supply: P = ' + n(cS, 3) + ' + ' + n(d, 4) + 'Q<br>' +
      'Set Q<sub>D</sub> = Q<sub>S</sub>: ' + n(aD, 3) + ' − ' + n(b, 4) + 'Q = ' + n(cS, 3) + ' + ' + n(d, 4) + 'Q → Q* = ' + n(e1[0], 1) + ', P* = ' + n(e1[1], 2);
  }
  if (probe) st.p = probe.get();
  draw();
};

/* (b) Consumer surplus, producer surplus and DWL with a price slider */
W.surplus = function(root, cfg){
  var sh = Shell(root, 'Move the price: CS, PS and deadweight loss', cfg.src);
  var a = cfg.a, b = cfg.b, c0 = cfg.c, d = cfg.d;
  var qs0 = (a - c0) / (b + d), ps0 = a - b * qs0;
  var ch = Chart(sh.body, {xmax: cfg.qmax, ymax: cfg.pmax, xt: [0, n(qs0, 1) * 1, cfg.qmax], yt: [0, c0, n(ps0, 2) * 1, a], label: 'Surplus'});
  legend(sh.body, [['Consumer surplus', C.CS], ['Producer surplus', C.PS], ['Deadweight loss', C.DWL]]);
  var ctr = h('div', {class: 'wctl'}, sh.body), R = Readout(sh.body), eq = sh.eq('');
  var pst = niceStep(a - c0);
  var P = cfg.p0 != null ? cfg.p0 : ps0;
  var sl = Slider(ctr, {label: 'Price', min: c0, max: a, step: pst, value: P, fmt: function(v){ return money(v); }}, function(v){ P = Math.abs(v - ps0) < pst / 2 ? ps0 : v; draw(); });
  var bt = h('button', {type: 'button', class: 'wbtn'}, ctr, 'Reset to equilibrium');
  bt.addEventListener('click', function(){ P = ps0; sl.set(P); draw(); });
  ch.dragX(function(q){ q = clamp(q, 0, Math.min(a / b, cfg.qmax)); P = snap(clamp(a - b * q, c0, a), pst, c0); if (Math.abs(P - ps0) < pst / 2) P = ps0; sl.set(P); draw(); });
  function draw(){
    ch.clear();
    var qd = Math.max(0, (a - P) / b), qsup = Math.max(0, (P - c0) / d), Q = Math.min(qd, qsup);
    var wtp = a - b * Q, cost = c0 + d * Q;
    ch.poly([[0, a], [Q, wtp], [Q, P], [0, P]], C.CS);
    ch.poly([[0, P], [Q, P], [Q, cost], [0, c0]], C.PS);
    if (qs0 - Q > 1e-6) ch.poly([[Q, wtp], [qs0, ps0], [Q, cost]], C.DWL);
    ch.fn(function(q){ return a - b * q; }, 0, Math.min(cfg.qmax, a / b), C.D, 3);
    ch.fn(function(q){ return c0 + d * q; }, 0, cfg.qmax, C.S, 3);
    ch.line(0, P, cfg.qmax, P, C.navy, 2, '5 4');
    if (Q > 0) ch.line(Q, 0, Q, wtp, '#5c6b76', 1.3, '4 4');
    ch.label(cfg.qmax * .99, P + cfg.pmax * .025, 'P = ' + n(P, 2), C.navy, 'end');
    ch.label(Math.min(a / b, cfg.qmax) * .98, cfg.pmax * .05, 'D', C.D, 'end');
    ch.dot(qs0, ps0, '#8aa0b2', 4);
    var CS = (a - P) * Q - b * Q * Q / 2, PS = (P - c0) * Q - d * Q * Q / 2, DWL = 0.5 * (qs0 - Q) * (wtp - cost);
    var tag = Math.abs(P - ps0) < 1e-9 ? ['Market', 'Equilibrium: no deadweight loss', 'ok'] :
      P < ps0 ? ['Below P*', 'Shortage: only ' + n(Q, 1) + ' units sell (sellers limit Q)', 'warn'] :
                ['Above P*', 'Surplus: only ' + n(Q, 1) + ' units sell (buyers limit Q)', 'warn'];
    R.set([tag, ['Units traded', n(Q, 2)], ['Consumer surplus', n(CS, 2)], ['Producer surplus', n(PS, 2)], ['Deadweight loss', n(DWL, 2), DWL > 1e-6 ? 'down' : ''], ['Total surplus', n(CS + PS, 2)]]);
    eq.innerHTML = 'D: P = ' + n(a) + ' − ' + n(b, 4) + 'Q · S: P = ' + n(c0) + ' + ' + n(d, 4) + 'Q · Equilibrium Q* = ' + n(qs0, 2) + ', P* = ' + n(ps0, 2) +
      '<br>CS = area below demand, above price · PS = area above supply, below price · DWL = ½ × (Q* − Q) × (WTP − cost) = ½ × ' + n(qs0 - Q, 2) + ' × ' + n(wtp - cost, 2);
  }
  draw();
};

/* (c) Elasticity, total revenue and MR along linear inverse demand P = a − bQ */
W.elastic = function(root, cfg){
  var sh = Shell(root, 'Slide along demand: elasticity, TR and MR', cfg.src);
  var a = cfg.a, b = cfg.b, qmax = cfg.qmax, qm = a / (2 * b);
  var ch = Chart(sh.body, {xmax: qmax, ymax: a, ymin: -a * 0.5, xt: [0, qm, qmax], yt: [-a * .5, 0, a / 2, a], label: 'Demand and MR', h: 230});
  var trmax = a * a / (4 * b);
  var ch2 = Chart(sh.body, {xmax: qmax, ymax: trmax * 1.15, xt: [0, qm, qmax], yt: [0, n(trmax, 2) * 1], yl: 'TR', label: 'Total revenue', h: 150});
  legend(sh.body, [['Demand', C.D], ['MR', C.MR], ['TR = P × Q', 'rgba(39,116,174,.3)']]);
  var ctr = h('div', {class: 'wctl'}, sh.body), R = Readout(sh.body), eq = sh.eq('');
  var Q = 2;
  var sl = Slider(ctr, {label: 'Quantity Q', min: 0.1, max: qmax - 0.1, step: 0.05, value: Q, fmt: function(v){ return n(v, 2); }}, function(v){ Q = v; draw(); });
  var bt = h('button', {type: 'button', class: 'wbtn'}, ctr, 'Jump to |E| = 1');
  bt.addEventListener('click', function(){ Q = qm; sl.set(Q); draw(); });
  ch.dragX(function(q){ Q = clamp(Math.round(q * 20) / 20, 0.1, qmax - 0.1); sl.set(Q); draw(); });
  ch2.dragX(function(q){ Q = clamp(Math.round(q * 20) / 20, 0.1, qmax - 0.1); sl.set(Q); draw(); });
  function draw(){
    ch.clear(); ch2.clear();
    var P = a - b * Q, E = -(1 / b) * (P / Q), TR = P * Q, MR = a - 2 * b * Q;
    ch.line(0, 0, qmax, 0, C.axis, 1);
    ch.line(0, a, qm, a / 2, 'rgba(214,69,65,.55)', 9, null, ch.bg);
    ch.line(qm, a / 2, qmax, 0, 'rgba(20,108,54,.45)', 9, null, ch.bg);
    ch.poly([[0, 0], [Q, 0], [Q, P], [0, P]], 'rgba(39,116,174,.18)');
    ch.fn(function(q){ return a - b * q; }, 0, qmax, C.D, 3);
    ch.fn(function(q){ return a - 2 * b * q; }, 0, Math.min(qmax, a * 1.5 / (2 * b)), C.MR, 3);
    ch.line(qm, a * -.5, qm, a / 2, '#5c6b76', 1.2, '3 4');
    ch.label(qm, a * .62, '|E| = 1', C.navy, 'middle');
    ch.label(qmax * .2, a * .95, 'Elastic', C.red, 'start', 'lb sm');
    ch.label(qmax * .98, a * .2, 'Inelastic', C.green, 'end', 'lb sm');
    ch.label(qmax * .62, a * -.38, 'MR', C.MR, 'start');
    ch.guide(Q, P); ch.dot(Q, P, C.navy); ch.dot(Q, MR, C.MR, 5);
    ch2.fn(function(q){ return (a - b * q) * q; }, 0, qmax, C.D, 3);
    ch2.line(qm, 0, qm, trmax, '#5c6b76', 1.2, '3 4');
    ch2.dot(Q, TR, C.navy);
    var region = Math.abs(E + 1) < 0.02 ? ['Unit elastic', 'Max TR, MR = 0', 'ok'] : E < -1 ? ['Elastic (E < −1)', 'Raise price → TR falls', 'down'] : ['Inelastic (−1 < E < 0)', 'Raise price → TR rises', 'up'];
    R.set([['P', n(P, 3)], ['Q', n(Q, 2)], ['E = slope × ' + frac('P', 'Q'), n(E, 2)], ['TR = P × Q', n(TR, 3)], ['MR', n(MR, 3)], region]);
    eq.innerHTML = 'Demand Q = ' + n(a / b, 3) + ' − ' + n(1 / b, 3) + 'P (slope ' + n(-1 / b, 3) + ') · E = ' + n(-1 / b, 3) + ' × ' + frac(n(P, 3), n(Q, 2)) + ' = ' + n(E, 2) +
      ' · MR = ' + n(a) + ' − ' + n(2 * b, 3) + 'Q';
  }
  draw();
};

/* MR three-step calculator for demand Q = A − B·P */
W.mrcalc = function(root, cfg){
  var sh = Shell(root, 'MR in three steps (any linear demand)', cfg.src);
  var st = {A: cfg.A, B: cfg.B, q: cfg.q};
  var ctr = h('div', {class: 'wctl wnum'}, sh.body);
  function num(label, key, step){
    var l = h('label', {class: 'wnl'}, ctr); h('span', null, l, label);
    var i = h('input', {type: 'number', inputmode: 'decimal', step: step || 'any', value: st[key]}, l);
    i.addEventListener('input', function(){ var v = parseFloat(i.value); if (isFinite(v)) { st[key] = v; draw(); } });
  }
  num('Q = A − B·P, A =', 'A'); num('B =', 'B'); num('at Q =', 'q');
  var out = h('ol', {class: 'wsteps'}, sh.body);
  var ch = Chart(sh.body, {xmax: 1, ymax: 1, xt: [], yt: [], label: 'Demand and MR', h: 170});
  legend(sh.body, [['Demand', C.D], ['MR', C.MR]]);
  function draw(){
    out.textContent = '';
    if (!(st.B > 0) || !(st.A > 0)) { h('li', null, out, 'Enter A > 0 and B > 0.'); return; }
    var a = st.A / st.B, b = 1 / st.B, q = st.q, P = a - b * q, MR = a - 2 * b * q;
    var rows = [
      'Inverse demand: P = ' + n(a, 4) + ' − ' + n(b, 4) + 'Q',
      'Total revenue: TR = P × Q = ' + n(a, 4) + 'Q − ' + n(b, 4) + 'Q²',
      'Differentiate: MR = ' + n(a, 4) + ' − ' + n(2 * b, 4) + 'Q'];
    rows.forEach(function(r){ h('li', null, out, r); });
    var li = h('li', {class: 'res'}, out);
    li.textContent = 'At Q = ' + n(q, 2) + ': P = ' + n(P, 2) + ', TR = ' + n(P * q, 2) + ', MR = ' + n(MR, 2) + (q > 0 ? ', E = ' + n(-st.B * P / q, 2) : '');
    ch.xmax = a / b; ch.ymax = a; ch.ymin = 0; ch.clear();
    ch.fn(function(x){ return a - b * x; }, 0, a / b, C.D, 3);
    ch.fn(function(x){ return a - 2 * b * x; }, 0, a / (2 * b), C.MR, 3);
    ch.label(a / (2 * b) * 1.02, a * .06, 'MR', C.MR); ch.label(a / b * .97, a * .1, 'D', C.D, 'end');
    ch.label(2, a * .96, 'P-intercept ' + n(a, 2), C.navy, 'start', 'lb sm');
    if (q >= 0 && q <= a / b) { ch.dot(q, P, C.navy, 5); ch.dot(q, Math.max(0, MR), C.MR, 4); }
  }
  draw();
};

/* Profit max: TR = 50Q − 0.5Q², TC = 100 + 2Q² (sample final Q15) */
W.profit = function(root, cfg){
  var sh = Shell(root, 'Find the peak: MR = MC', cfg.src);
  var TR = function(q){ return 50 * q - 0.5 * q * q; }, TC = function(q){ return 100 + 2 * q * q; };
  var ch = Chart(sh.body, {xmax: 25, ymax: 1400, xt: [0, 10, 20, 25], yt: [0, 500, 1000], yl: '$', label: 'TR and TC', h: 190});
  var ch2 = Chart(sh.body, {xmax: 25, ymax: 100, xt: [0, 10, 20, 25], yt: [0, 40, 80], yl: '$/unit', label: 'MR and MC', h: 150});
  legend(sh.body, [['TR / MR', C.D], ['TC / MC', C.MC], ['Profit', C.PROFIT]]);
  var ctr = h('div', {class: 'wctl'}, sh.body), R = Readout(sh.body);
  sh.eq('MR = ' + frac('dTR', 'dQ') + ' = 50 − Q · MC = ' + frac('dTC', 'dQ') + ' = 4Q · 50 − Q = 4Q → Q = 10');
  var Q = 6;
  var sl = Slider(ctr, {label: 'Quantity Q', min: 0, max: 25, step: 0.5, value: Q, fmt: function(v){ return n(v, 1); }}, function(v){ Q = v; draw(); });
  function setQ(q){ Q = clamp(Math.round(q * 2) / 2, 0, 25); sl.set(Q); draw(); }
  ch.dragX(setQ); ch2.dragX(setQ);
  function draw(){
    ch.clear(); ch2.clear();
    ch.fn(TR, 0, 25, C.D, 3); ch.fn(TC, 0, 25, C.MC, 3);
    var tr = TR(Q), tc = TC(Q);
    ch.line(Q, tc, Q, tr, tr >= tc ? C.green : C.red, 5);
    ch.dot(Q, tr, C.D, 5); ch.dot(Q, tc, C.MC, 5);
    ch.label(24.5, TR(24.5) + 50, 'TR', C.D, 'end'); ch.label(18, TC(18) + 40, 'TC', C.MC, 'end');
    ch2.fn(function(q){ return 50 - q; }, 0, 25, C.D, 3); ch2.fn(function(q){ return 4 * q; }, 0, 25, C.MC, 3);
    ch2.line(Q, 0, Q, 100, '#5c6b76', 1.2, '3 4'); ch2.dot(10, 40, C.navy, 5);
    ch2.label(24.5, 30, 'MR', C.D, 'end'); ch2.label(22, 92, 'MC', C.MC, 'end');
    var mr = 50 - Q, mc = 4 * Q;
    R.set([['TR', money(tr, 1)], ['TC', money(tc, 1)], ['Profit = TR − TC', money(tr - tc, 1), tr - tc >= 0 ? 'up' : 'down'], ['MR', n(mr, 1)], ['MC', n(mc, 1)],
      Math.abs(mr - mc) < 0.01 ? ['MR = MC', 'Peak profit', 'ok'] : mr > mc ? ['MR > MC', 'Produce more', 'warn'] : ['MR < MC', 'Produce less', 'warn']]);
  }
  draw();
};

/* Markup rule P* = MC / (1 − 1/|E|) */
W.markup = function(root, cfg){
  var sh = Shell(root, 'Markup rule: optimal price from MC and |E|', cfg.src);
  var st = {mc: cfg.mc, e: cfg.e};
  var ctr = h('div', {class: 'wctl'}, sh.body);
  var bars = h('div', {class: 'wbars'}, sh.body), R = Readout(sh.body), eq = sh.eq('');
  Slider(ctr, {label: 'Marginal cost MC', min: 1, max: 50, step: 1, value: st.mc, fmt: function(v){ return money(v, 0); }}, function(v){ st.mc = v; draw(); });
  Slider(ctr, {label: 'Elasticity |E| (must be > 1)', min: 1.1, max: 6, step: 0.1, value: st.e, fmt: function(v){ return 'E = −' + n(v, 1); }}, function(v){ st.e = v; draw(); });
  function draw(){
    var P = st.mc / (1 - 1 / st.e), max = 50 / (1 - 1 / 1.1);
    bars.innerHTML = '<div class="wbar"><span class="wb-l">MC</span><span class="wb-t"><i style="width:' + (st.mc / P * 100) + '%;background:' + C.MC + '"></i><i style="width:' + ((P - st.mc) / P * 100) + '%;background:' + C.green + '"></i></span></div>' +
      '<div class="wbar-k"><span>MC ' + money(st.mc, 2) + '</span><span>markup ' + money(P - st.mc, 2) + '</span></div>';
    R.set([['Optimal price P*', money(P, 2)], ['Markup P* − MC', money(P - st.mc, 2)], ['Markup as share of P*', n(100 / st.e, 1) + '% (= ' + frac('1', '|E|') + ')'],
      ['Check MR = P(1 − ' + frac('1', '|E|') + ')', money(P * (1 - 1 / st.e), 2) + ' = MC']]);
    eq.innerHTML = 'P* = ' + frac('MC', '(1 − ' + frac('1', '|E|') + ')') + ' = ' + frac(n(st.mc, 2), '(1 − ' + frac('1', n(st.e, 1)) + ')') + ' = ' + money(P, 2) + ' · Higher MC → higher price. More elastic (higher |E|) → lower markup.';
  }
  draw();
};

/* First-price auction: value 10, Pr(win) = (B/10)^(n−1) */
W.auction = function(root, cfg){
  var sh = Shell(root, 'First-price auction: pick your bid', cfg.src);
  var st = {B: 5, n: 2};
  Seg(sh.body, [[2, '1 rival (2 bidders)'], [3, '2 rivals (3 bidders)']], 2, function(v){ st.n = v; draw(); });
  var ch = Chart(sh.body, {xmax: 10, ymax: 3, xt: [0, 5, 6.67, 10], yt: [0, 1, 2, 3], xl: 'Bid B', yl: 'E[surplus]', label: 'Expected surplus'});
  var ctr = h('div', {class: 'wctl'}, sh.body), R = Readout(sh.body), eq = sh.eq('');
  var sl = Slider(ctr, {label: 'Your bid B (your value is $10)', min: 0, max: 10, step: 0.1, value: st.B, fmt: function(v){ return money(v, 2); }}, function(v){ st.B = v; draw(); });
  ch.dragX(function(x){ st.B = clamp(Math.round(x * 10) / 10, 0, 10); sl.set(st.B); draw(); });
  function f(B){ return Math.pow(B / 10, st.n - 1) * (10 - B); }
  function draw(){
    ch.clear();
    var opt = st.n === 2 ? 5 : 20 / 3;
    ch.fn(f, 0, 10, C.D, 3);
    ch.line(opt, 0, opt, f(opt), C.green, 1.4, '4 4');
    ch.dot(st.B, f(st.B), C.navy);
    var pw = Math.pow(st.B / 10, st.n - 1);
    R.set([['Pr(win)', n(pw * 100, 1) + '%'], ['Surplus if you win', money(10 - st.B)], ['Expected surplus', money(f(st.B))], ['Best bid', money(opt, 2) + ' → ' + money(f(opt)), 'ok']]);
    eq.innerHTML = 'Pr(win) = ' + (st.n === 2 ? frac('B', '10') : '(' + frac('B', '10') + ')²') + ' · Expected surplus = Pr(win) × (10 − B). More bidders → bid more aggressively.';
  }
  draw();
};

/* Cost curves: TC = FC + bQ + cQ² */
W.costs = function(root, cfg){
  var sh = Shell(root, 'Cost curves: MC, ATC, AVC, AFC', cfg.src);
  var st = {fc: cfg.fc, q: 6}, b = cfg.b, c = cfg.c;
  var ch = Chart(sh.body, {xmin: 0, xmax: 30, ymax: 800, xt: [0, 10, 20, 30], yt: [0, 200, 400, 600, 800], yl: '$', label: 'Cost curves'});
  legend(sh.body, [['MC', C.MC], ['ATC', C.ATC], ['AVC', C.AVC], ['AFC', C.AFC]]);
  var ctr = h('div', {class: 'wctl'}, sh.body), R = Readout(sh.body), eq = sh.eq('');
  var sl = Slider(ctr, {label: 'Quantity Q', min: 1, max: 30, step: 0.5, value: st.q, fmt: function(v){ return n(v, 1); }}, function(v){ st.q = v; draw(); });
  Slider(ctr, {label: 'Fixed cost FC', min: 0, max: 3000, step: 50, value: st.fc, fmt: function(v){ return money(v, 0); }}, function(v){ st.fc = v; draw(); });
  ch.dragX(function(x){ st.q = clamp(Math.round(x * 2) / 2, 1, 30); sl.set(st.q); draw(); });
  function draw(){
    ch.clear();
    var fc = st.fc, q = st.q;
    ch.fn(function(x){ return b + 2 * c * x; }, 0, 30, C.MC, 3);
    ch.fn(function(x){ return fc / x + b + c * x; }, 0.5, 30, C.ATC, 3);
    ch.fn(function(x){ return b + c * x; }, 0, 30, C.AVC, 2.5);
    if (fc > 0) ch.fn(function(x){ return fc / x; }, 0.5, 30, C.AFC, 2, '5 4');
    var qmin = fc > 0 ? Math.sqrt(fc / c) : 0, amin = fc > 0 ? 2 * Math.sqrt(fc * c) + b : b;
    if (fc > 0 && qmin <= 30) { ch.dot(qmin, amin, C.ATC, 5); ch.label(qmin + .6, amin - 26, 'min ATC = MC', C.ATC, 'start', 'lb sm'); }
    ch.line(q, 0, q, 800, '#5c6b76', 1.2, '3 4');
    var mc = b + 2 * c * q, atc = fc / q + b + c * q, avc = b + c * q;
    ch.dot(q, Math.min(mc, 800), C.MC, 4); ch.dot(q, Math.min(atc, 800), C.ATC, 4);
    R.set([['TC', money(fc + b * q + c * q * q, 0)], ['MC', money(mc, 1)], ['ATC', money(atc, 1)], ['AVC', money(avc, 1)], ['AFC', money(fc / q, 1)],
      Math.abs(mc - atc) < 1 ? ['MC = ATC', 'ATC at its minimum', 'ok'] : mc < atc ? ['MC < ATC', 'pulls ATC down', 'down'] : ['MC > ATC', 'pulls ATC up', 'up']]);
    eq.innerHTML = 'TC = ' + n(fc, 0) + ' + ' + n(b) + 'Q + ' + n(c) + 'Q² · MC = ' + n(b) + ' + ' + n(2 * c) + 'Q · ATC = ' + frac(n(fc, 0), 'Q') + ' + ' + n(b) + ' + ' + n(c) + 'Q · AVC = ' + n(b) + ' + ' + n(c) + 'Q · AFC = ' + frac(n(fc, 0), 'Q') +
      '<br>FC changes ATC and AFC but never MC.';
  }
  draw();
};

/* (d) Price taker vs price searcher */
W.taker = function(root, cfg){
  var sh = Shell(root, 'Price taker vs. price searcher: MR = MC', cfg.src);
  var st = {mode: 'taker', P: 602, mc: 10};
  var seg = Seg(sh.body, [['taker', 'Price taker (flat demand)'], ['searcher', 'Price searcher (downward demand)']], 'taker', function(v){ st.mode = v; build(); });
  var box = h('div', null, sh.body), ch, ctr, R, eq;
  function build(){
    box.textContent = '';
    if (st.mode === 'taker') {
      ch = Chart(box, {xmax: 220, ymax: 1200, xt: [0, 60, 120, 180], yt: [0, 300, 600, 900, 1200], label: 'Price taker'});
      legend(box, [['D = MR = P', C.D], ['MC = 2 + 5Q', C.MC], ['Profit-max point', C.navy]]);
      ctr = h('div', {class: 'wctl'}, box); R = Readout(box); eq = h('div', {class: 'w-eq'}, box);
      var s1 = Slider(ctr, {label: 'Market price P', min: 50, max: 1100, step: 1, value: st.P, fmt: function(v){ return money(v, 0); }}, function(v){ st.P = v; draw(); });
    } else {
      ch = Chart(box, {xmax: 100, ymax: 100, xt: [0, 25, 50, 75, 100], yt: [0, 25, 50, 75, 100], label: 'Price searcher'});
      legend(box, [['Demand P = 100 − Q', C.D], ['MR = 100 − 2Q', C.MR], ['MC', C.MC], ['Profit', C.PROFIT], ['DWL vs. P = MC', C.DWL]]);
      ctr = h('div', {class: 'wctl'}, box); R = Readout(box); eq = h('div', {class: 'w-eq'}, box);
      Slider(ctr, {label: 'Marginal cost MC (constant)', min: 0, max: 80, step: 1, value: st.mc, fmt: function(v){ return money(v, 0); }}, function(v){ st.mc = v; draw(); });
    }
    draw();
  }
  function draw(){
    ch.clear();
    if (st.mode === 'taker') {
      var P = st.P, Q = (P - 2) / 5, TR = P * Q, TC = 2 * Q + 2.5 * Q * Q;
      ch.line(0, P, 220, P, C.D, 3.2);
      ch.fn(function(q){ return 2 + 5 * q; }, 0, 220, C.MC, 3);
      ch.label(216, Math.min(P, 1150) + 34, 'D = MR = P', C.D, 'end');
      ch.label(Math.min(215, 1150 / 5), Math.min(1180, 2 + 5 * 215) - 10, 'MC', C.MC, 'end');
      ch.guide(Q, P); ch.dot(Q, P, C.navy);
      R.set([['MR', money(P, 0) + ' (= P at every Q)'], ['Q* (MR = MC)', n(Q, 1) + ' tons'], ['TR = P × Q', money(TR, 0)], ['TC = 2Q + 2.5Q²', money(TC, 0)], ['Profit', money(TR - TC, 0), TR >= TC ? 'up' : 'down']]);
      eq.innerHTML = 'Price taker: MR = P = ' + n(P, 0) + ' · MC = 2 + 5Q · 2 + 5Q = ' + n(P, 0) + ' → Q* = ' + n(Q, 1) + '. Selling more never lowers the price.';
    } else {
      var mc = st.mc, Qm = (100 - mc) / 2, Pm = 100 - Qm, Qpc = 100 - mc;
      ch.poly([[0, Pm], [Qm, Pm], [Qm, mc], [0, mc]], C.PROFIT);
      ch.poly([[Qm, Pm], [Qpc, mc], [Qm, mc]], C.DWL);
      ch.fn(function(q){ return 100 - q; }, 0, 100, C.D, 3);
      ch.fn(function(q){ return 100 - 2 * q; }, 0, 50, C.MR, 3);
      ch.line(0, mc, 100, mc, C.MC, 3);
      ch.label(18, 87, 'D', C.D, 'start'); ch.label(50, 6, 'MR', C.MR, 'start'); ch.label(98, mc + 3, 'MC', C.MC, 'end');
      ch.guide(Qm, Pm); ch.dot(Qm, Pm, C.navy); ch.dot(Qm, mc, C.MR, 5);
      R.set([['Q* (MR = MC)', n(Qm, 1)], ['P* (read off demand)', money(Pm, 1)], ['MR at Q*', money(mc, 1) + ' < P*'], ['Profit = (P* − MC) × Q*', money((Pm - mc) * Qm, 1), 'up'],
        ['If P = MC (competition)', 'Q = ' + n(Qpc, 1) + ', P = ' + money(mc, 0)], ['Deadweight loss', n(0.5 * (Qpc - Qm) * (Pm - mc), 1), 'down']]);
      eq.innerHTML = 'Price searcher: MR = 100 − 2Q (same intercept, twice the slope) · 100 − 2Q = ' + n(mc, 0) + ' → Q* = ' + n(Qm, 1) + ' · P* = 100 − ' + n(Qm, 1) + ' = ' + n(Pm, 1);
    }
  }
  build();
};

/* Cournot reaction functions: P = 100 − QA − QB */
W.cournot = function(root, cfg){
  var sh = Shell(root, 'Cournot: best responses and equilibrium', cfg.src);
  var st = {qb: 50, mc: 10};
  var ch = Chart(sh.body, {xmax: 100, ymax: 100, xt: [0, 30, 45, 90], yt: [0, 30, 45, 90], xl: 'Q_A (Airbus)', yl: 'Q_B', label: 'Reaction functions'});
  legend(sh.body, [['Airbus reaction', C.D], ['Boeing reaction', C.S], ['Nash equilibrium', '#e0b000']]);
  var ctr = h('div', {class: 'wctl'}, sh.body), R = Readout(sh.body), eq = sh.eq('');
  Slider(ctr, {label: 'Boeing makes Q_B', min: 0, max: 90, step: 1, value: st.qb, fmt: function(v){ return n(v, 0); }}, function(v){ st.qb = v; draw(); });
  Slider(ctr, {label: 'Marginal cost MC (both)', min: 0, max: 60, step: 1, value: st.mc, fmt: function(v){ return money(v, 0); }}, function(v){ st.mc = v; draw(); });
  function draw(){
    ch.clear();
    var k = (100 - st.mc) / 2, qe = (100 - st.mc) / 3;
    ch.fn(function(qa){ return 2 * (k - qa); }, 0, k, C.D, 3);              // Airbus: QA = k − 0.5QB  <=> QB = 2(k − QA)
    ch.fn(function(qa){ return k - 0.5 * qa; }, 0, 2 * k, C.S, 3);          // Boeing: QB = k − 0.5QA
    var br = Math.max(0, k - 0.5 * st.qb);
    ch.line(0, st.qb, br, st.qb, C.navy, 1.4, '4 4');
    ch.dot(br, st.qb, C.D, 6);
    ch.dot(qe, qe, '#e0b000', 7);
    var Qm = br + st.qb, P = 100 - Qm;
    R.set([['Airbus best response', 'Q_A = ' + n(br, 1)], ['Market Q', n(Qm, 1)], ['Price', money(P, 1)], ['Airbus profit', money((P - st.mc) * br, 1)],
      ['Equilibrium', 'Q_A = Q_B = ' + n(qe, 1) + ', P = ' + money(100 - 2 * qe, 1), 'ok']]);
    eq.innerHTML = 'MR = 100 − Q<sub>B</sub> − 2Q<sub>A</sub> = MC = ' + n(st.mc, 0) + ' → Q<sub>A</sub> = ' + n(k, 1) + ' − 0.5Q<sub>B</sub> = ' + n(k, 1) + ' − 0.5 × ' + n(st.qb, 0) + ' = ' + n(br, 1);
  }
  draw();
};

/* Game theory payoff table with best responses and Nash equilibria */
var GAMES = {
  pd: {name: 'Prisoner’s dilemma', r: 'Prisoner 1', c: 'Prisoner 2', rs: ['Keep quiet', 'Snitch'], cs: ['Keep quiet', 'Snitch'], p: [[[-1, -1], [-3, 0]], [[0, -3], [-2, -2]]]},
  split: {name: 'Split or Steal', r: 'Steven', c: 'Sarah', rs: ['Split', 'Steal'], cs: ['Split', 'Steal'], p: [[[50000, 50000], [0, 100000]], [[100000, 0], [0, 0]]]},
  cournot: {name: 'Cournot game (Airbus, Boeing)', r: 'Airbus', c: 'Boeing', rs: ['Monopolist Q (22.5)', 'Cournot Q (30)'], cs: ['Monopolist Q (22.5)', 'Cournot Q (30)'], p: [[[1012.5, 1012.5], [843.75, 1125]], [[1125, 843.75], [900, 900]]]},
  opera: {name: 'Opera or bowling (sample Q10)', r: 'Wilma', c: 'Fred', rs: ['Opera', 'Bowling'], cs: ['Opera', 'Bowling'], p: [[[5, 3], [0, 0]], [[0, 0], [2, 5]]]},
  rd: {name: 'R&D in diapers (sample Q18)', r: 'P&G', c: 'Kimberly Clark', rs: ['Invest', 'Do not'], cs: ['Invest in R&D', 'Do not invest'], p: [[[40, 20], [80, -20]], [[-20, 60], [60, 40]]]}
};
W.game = function(root, cfg){
  var sh = Shell(root, 'Payoff table: best responses and Nash equilibria', 'Payoffs are (row player, column player). Presets are the tables on the flyer. Edit any number.');
  var sel = h('select', {class: 'wsel', 'aria-label': 'Choose a game'}, sh.body);
  Object.keys(GAMES).forEach(function(k){ var o = h('option', {value: k}, sel, GAMES[k].name); if (k === cfg.preset) o.selected = true; });
  var tbox = h('div', {class: 'tblwrap'}, sh.body), R = Readout(sh.body);
  var g;
  sel.addEventListener('change', function(){ load(sel.value); });
  function load(k){ g = JSON.parse(JSON.stringify(GAMES[k])); render(); }
  function render(){
    tbox.textContent = '';
    var t = h('table', {class: 'wgame'}, tbox), tr = h('tr', null, t);
    h('th', {class: 'corner'}, tr, g.r + ' ↓  ' + g.c + ' →');
    g.cs.forEach(function(c){ h('th', null, tr, c); });
    g.rs.forEach(function(r, i){
      var row = h('tr', null, t); h('th', {class: 'rh'}, row, r);
      g.cs.forEach(function(c, j){
        var td = h('td', {'data-i': i, 'data-j': j}, row);
        [0, 1].forEach(function(w){
          var inp = h('input', {type: 'number', step: 'any', inputmode: 'decimal', value: g.p[i][j][w], 'aria-label': (w ? g.c : g.r) + ' payoff, ' + r + ' / ' + c, class: w ? 'pc' : 'pr'}, td);
          inp.addEventListener('input', function(){ var v = parseFloat(inp.value); if (isFinite(v)) { g.p[i][j][w] = v; analyze(); } });
          if (!w) h('span', {class: 'cm'}, td, ',');
        });
      });
    });
    analyze();
  }
  function analyze(){
    var p = g.p, brR = [[0, 0], [0, 0]], brC = [[0, 0], [0, 0]], i, j;
    for (j = 0; j < 2; j++) { var m = Math.max(p[0][j][0], p[1][j][0]); for (i = 0; i < 2; i++) brR[i][j] = p[i][j][0] === m; }
    for (i = 0; i < 2; i++) { var m2 = Math.max(p[i][0][1], p[i][1][1]); for (j = 0; j < 2; j++) brC[i][j] = p[i][j][1] === m2; }
    var ne = [];
    tbox.querySelectorAll('td').forEach(function(td){
      var a = +td.getAttribute('data-i'), b = +td.getAttribute('data-j');
      if (brR[a][b] && brC[a][b]) ne.push('(' + g.rs[a] + ', ' + g.cs[b] + ')');
    });
    function dom(isRow){
      for (var k = 0; k < 2; k++) {
        var ok = true;
        for (var o = 0; o < 2; o++) {
          var mine = isRow ? p[k][o][0] : p[o][k][1], other = isRow ? p[1 - k][o][0] : p[o][1 - k][1];
          if (!(mine > other)) ok = false;
        }
        if (ok) return (isRow ? g.rs : g.cs)[k];
      }
      return 'none';
    }

  }
  load(cfg.preset || 'pd');
};

/* Taxes: who bears them. D: P = a − bQ, S: P = c + dQ, per-unit tax t */
W.tax = function(root, cfg){
  var sh = Shell(root, 'Per-unit tax: incidence and deadweight loss', cfg.src);
  var a = cfg.a, b = cfg.b, c0 = cfg.c, d = cfg.d, st = {t: cfg.t, on: 'sellers'};
  var q0 = (a - c0) / (b + d), p0 = a - b * q0;
  Seg(sh.body, [['sellers', 'Tax collected from sellers'], ['buyers', 'Tax collected from buyers']], 'sellers', function(v){ st.on = v; draw(); });
  var ch = Chart(sh.body, {xmax: 35, ymax: 75, xt: [0, 16, 20, 35], yt: [0, 26, 30, 38, 70], label: 'Tax incidence'});
  legend(sh.body, [['Government revenue', C.GOV], ['Deadweight loss', C.DWL], ['CS', C.CS], ['PS', C.PS]]);
  var ctr = h('div', {class: 'wctl'}, sh.body), R = Readout(sh.body), eq = sh.eq('');
  Slider(ctr, {label: 'Tax per unit t', min: 0, max: 50, step: 1, value: st.t, fmt: function(v){ return money(v, 0); }}, function(v){ st.t = v; draw(); });
  function draw(){
    ch.clear();
    var t = st.t, Q = Math.max(0, (a - c0 - t) / (b + d)), PB = a - b * Q, PS = PB - t;
    ch.poly([[0, a], [Q, PB], [0, PB]], C.CS);
    ch.poly([[0, PS], [Q, PS], [0, c0]], C.PS);
    ch.poly([[0, PB], [Q, PB], [Q, PS], [0, PS]], C.GOV);
    ch.poly([[Q, PB], [q0, p0], [Q, PS]], C.DWL);
    ch.fn(function(q){ return a - b * q; }, 0, a / b, C.D, 3);
    ch.fn(function(q){ return c0 + d * q; }, 0, 35, C.S, 3);
    if (t > 0) {
      if (st.on === 'sellers') { ch.fn(function(q){ return c0 + t + d * q; }, 0, 35, C.S, 2.4, '6 5'); ch.label(34, Math.min(74, c0 + t + d * 34) - 3, 'S + t', C.S, 'end'); }
      else { ch.fn(function(q){ return a - t - b * q; }, 0, (a - t) / b, C.D, 2.4, '6 5'); ch.label(Math.max(1, (a - t) / b - 1), 6, 'D − t', C.D, 'end'); }
    }
    ch.label(34, c0 + d * 34 - 4, 'S', C.S, 'end'); ch.label(a / b - .5, 4, 'D', C.D, 'end');
    ch.dot(q0, p0, '#8aa0b2', 4);
    ch.line(0, PB, Q, PB, C.navy, 1.2, '3 3'); ch.line(0, PS, Q, PS, C.navy, 1.2, '3 3');
    ch.dot(Q, PB, C.navy, 5); ch.dot(Q, PS, C.navy, 5);
    var bShare = t > 0 ? (PB - p0) / t : 0;
    R.set([['Quantity', n(Q, 2) + ' (was ' + n(q0, 0) + ')'], ['Buyers pay P_B', money(PB, 2)], ['Sellers keep P_S', money(PS, 2)],
      ['Buyers bear', money(PB - p0, 2) + (t ? ' (' + n(bShare * 100, 0) + '%)' : '')], ['Sellers bear', money(p0 - PS, 2) + (t ? ' (' + n((1 - bShare) * 100, 0) + '%)' : '')],
      ['Tax revenue = t × Q', money(t * Q, 2)], ['Deadweight loss', n(0.5 * t * (q0 - Q), 2), 'down']]);
    eq.innerHTML = 'P<sub>B</sub> = P<sub>S</sub> + t: ' + n(a) + ' − ' + n(b) + 'Q = (' + n(c0) + ' + ' + n(d) + 'Q) + ' + n(t, 0) + ' → Q = ' + n(Q, 2) +
      '. Same answer whichever side sends the check (remittance ≠ incidence).';
  }
  draw();
};

/* HHI calculator */
W.hhi = function(root, cfg){
  var sh = Shell(root, 'Herfindahl index calculator', cfg.src);
  var firms = [['Google', 92], ['Bing', 2], ['Yahoo', 1], ['Baidu', 1]];
  var list = h('div', {class: 'whhi'}, sh.body), R = Readout(sh.body);
  var add = h('button', {type: 'button', class: 'wbtn'}, sh.body, '+ Add a firm');
  add.addEventListener('click', function(){ firms.push(['Firm ' + (firms.length + 1), 0]); render(); });
  sh.eq('HHI = s<sub>1</sub>² + s<sub>2</sub>² + … + s<sub>N</sub>² with each share s between 0 and 1. One firm = 1.0; millions of tiny firms ≈ 0.');
  function render(){
    list.textContent = '';
    firms.forEach(function(f, i){
      var row = h('div', {class: 'whr'}, list);
      var nm = h('input', {type: 'text', value: f[0], 'aria-label': 'Firm name', class: 'whn'}, row);
      nm.addEventListener('input', function(){ f[0] = nm.value; });
      var sh2 = h('input', {type: 'number', min: 0, max: 100, step: 'any', inputmode: 'decimal', value: f[1], 'aria-label': 'Market share percent', class: 'whs'}, row);
      h('span', {class: 'whp'}, row, '%');
      var bar = h('span', {class: 'whb'}, row); var fill = h('i', null, bar);
      fill.style.width = Math.min(100, f[1]) + '%';
      var del = h('button', {type: 'button', class: 'whx', 'aria-label': 'Remove firm'}, row, '×');
      del.addEventListener('click', function(){ firms.splice(i, 1); render(); });
      sh2.addEventListener('input', function(){ var v = parseFloat(sh2.value); f[1] = isFinite(v) ? v : 0; fill.style.width = Math.min(100, f[1]) + '%'; calc(); });
    });
    calc();
  }
  function calc(){
    var sum = 0, hh = 0, parts = [];
    firms.forEach(function(f){ var s1 = f[1] / 100; sum += f[1]; hh += s1 * s1; parts.push(n(s1, 2) + '²'); });
    R.set([['HHI', n(hh, 3), 'ok'], ['Shares add up to', n(sum, 1) + '%' + (sum > 100.001 ? ' (over 100%)' : ''), sum > 100.001 ? 'warn' : ''], ['Working', parts.join(' + ') + ' = ' + n(hh, 3)]]);
  }
  render();
};


/* Firm value: V = Σ (R_t − C_t) / (1 + r)^t  (course slide via UCLA Buddy notes) */
W.value = function(root, cfg){
  var sh = Shell(root, 'Firm value = discounted stream of profits', cfg.src);
  var prof = (cfg.profits || [-50, -20, 10, 40, 80, 120]).slice(), r = cfg.r || 0.1;
  var grid = h('div', {class: 'wctl wnum'}, sh.body);
  prof.forEach(function(v, i){
    var l = h('label', {class: 'wnl'}, grid); h('span', null, l, 'Year ' + i + ' profit');
    var inp = h('input', {type: 'number', inputmode: 'decimal', step: 'any', value: v}, l);
    inp.addEventListener('input', function(){ var x = parseFloat(inp.value); prof[i] = isFinite(x) ? x : 0; draw(); });
  });
  var ctr = h('div', {class: 'wctl'}, sh.body);
  Slider(ctr, {label: 'Discount rate r', min: 0, max: 0.4, step: 0.01, value: r, fmt: function(v){ return n(v * 100, 0) + '%'; }}, function(v){ r = v; draw(); });
  var bars = h('div', {class: 'wvbars'}, sh.body), R = Readout(sh.body), eq = sh.eq('');
  function draw(){
    var V = 0, pv = prof.map(function(p, i){ var x = p / Math.pow(1 + r, i); V += x; return x; });
    var m = Math.max.apply(null, pv.map(Math.abs).concat([1]));
    bars.innerHTML = pv.map(function(x, i){
      return '<div class="wvb"><span class="wvb-y">Yr ' + i + '</span><span class="wvb-t"><i style="width:' + (Math.abs(x) / m * 100) + '%;background:' + (x >= 0 ? C.green : C.red) + '"></i></span><span class="wvb-v">' + n(x, 1) + '</span></div>';
    }).join('');
    R.set([['Firm value V', n(V, 1), V >= 0 ? 'up' : 'down'], ['Undiscounted sum', n(prof.reduce(function(a, b){ return a + b; }, 0), 1)]]);
    eq.innerHTML = 'V = (R<sub>0</sub> − C<sub>0</sub>) + ' + frac('R<sub>1</sub> − C<sub>1</sub>', '1 + r') + ' + ' + frac('R<sub>2</sub> − C<sub>2</sub>', '(1 + r)²') + ' + … · Raising r shrinks far-off years the most.';
  }
  draw();
};

/* Two-point elasticity: base-point and arc */
W.twopoint = function(root, cfg){
  var sh = Shell(root, 'Elasticity from two points', cfg.src);
  var st = {P0: 2, Q0: 10, P1: 5, Q1: 2};
  var g = h('div', {class: 'wctl wnum'}, sh.body);
  [['P0', 'P₀'], ['Q0', 'Q₀'], ['P1', 'P₁'], ['Q1', 'Q₁']].forEach(function(k){
    var l = h('label', {class: 'wnl'}, g); h('span', null, l, k[1]);
    var i = h('input', {type: 'number', inputmode: 'decimal', step: 'any', value: st[k[0]]}, l);
    i.addEventListener('input', function(){ var v = parseFloat(i.value); if (isFinite(v)) { st[k[0]] = v; draw(); } });
  });
  var R = Readout(sh.body), eq = sh.eq('');
  function lab(E){ return !isFinite(E) ? '' : Math.abs(E + 1) < 1e-9 ? 'unit elastic' : E < -1 ? 'elastic' : E < 0 ? 'inelastic' : 'positive: check the signs'; }
  function draw(){
    var bp = ((st.Q1 - st.Q0) / st.Q0) / ((st.P1 - st.P0) / st.P0);
    var arc = ((st.Q1 - st.Q0) / ((st.Q0 + st.Q1) / 2)) / ((st.P1 - st.P0) / ((st.P0 + st.P1) / 2));
    R.set([['Base-point E', n(bp, 2) + ' (' + lab(bp) + ')'], ['Arc (midpoint) E', n(arc, 2) + ' (' + lab(arc) + ')'],
      ['Reading it', 'A 1% price rise → about ' + n(Math.abs(arc), 2) + '% ' + (arc < 0 ? 'decrease' : 'increase') + ' in quantity (arc)', 'ok']]);
    eq.innerHTML = 'Base-point: ' + frac(frac('Q₁ − Q₀', 'Q₀'), frac('P₁ − P₀', 'P₀')) + ' · Arc: divide by the averages of Q₀, Q₁ and of P₀, P₁. Any of the formulas is accepted on the exam.';
  }
  draw();
};

/* Price change → revenue, using %ΔQ = E × %ΔP */
W.revchange = function(root, cfg){
  var sh = Shell(root, 'Raise the price: what happens to revenue?', cfg.src);
  var st = {P: 10, Q: 100, pct: 10, E: -1};
  var ctr = h('div', {class: 'wctl'}, sh.body);
  Slider(ctr, {label: 'Price change %ΔP', min: -30, max: 30, step: 1, value: st.pct, fmt: function(v){ return (v > 0 ? '+' : '') + v + '%'; }}, function(v){ st.pct = v; draw(); });
  Slider(ctr, {label: 'Elasticity E', min: -4, max: -0.1, step: 0.1, value: st.E, fmt: function(v){ return n(v, 1); }}, function(v){ st.E = v; draw(); });
  var R = Readout(sh.body), eq = sh.eq('');
  function draw(){
    var P1 = st.P * (1 + st.pct / 100), Q1 = st.Q * (1 + st.E * st.pct / 100), TR0 = st.P * st.Q, TR1 = P1 * Q1;
    R.set([['New price', money(P1)], ['New quantity', n(Q1, 1)], ['New TR', money(TR1, 0), TR1 > TR0 + 1e-9 ? 'up' : TR1 < TR0 - 1e-9 ? 'down' : ''], ['Start TR', money(TR0, 0)],
      [st.E < -1 ? 'Elastic' : st.E > -1 ? 'Inelastic' : 'Unit elastic', st.pct === 0 ? 'No change' : (TR1 > TR0 + 1e-9 ? 'TR rises' : TR1 < TR0 - 1e-9 ? 'TR falls' : 'TR about unchanged'), 'ok']]);
    eq.innerHTML = 'Start: P = $10, Q = 100, TR = $1,000 · %ΔQ = E × %ΔP = ' + n(st.E, 1) + ' × ' + st.pct + '% = ' + n(st.E * st.pct, 1) + '% · Cheat code: %ΔTR ≈ %ΔP + %ΔQ = ' + n(st.pct + st.E * st.pct, 1) + '%';
  }
  draw();
};

/* Two-part tariff vs simple vs flat fee, P = 20 − Q */
W.tariff = function(root, cfg){
  var sh = Shell(root, 'Simple price vs. flat fee vs. two-part tariff', cfg.src);
  var a = 20, mc = 10;
  var ch = Chart(sh.body, {xmax: 20, ymax: 20, xt: [0, 5, 10, 15, 20], yt: [0, 5, 10, 15, 20], label: 'Two-part tariff'});
  legend(sh.body, [['Demand P = 20 − Q', C.D], ['MC', C.MC], ['Fixed fee = CS', C.CS], ['Usage revenue', C.GOV]]);
  var ctr = h('div', {class: 'wctl'}, sh.body), R = Readout(sh.body), eq = sh.eq('');
  Slider(ctr, {label: 'Marginal cost per movie MC', min: 0, max: 18, step: 1, value: mc, fmt: function(v){ return money(v, 0); }}, function(v){ mc = v; draw(); });
  function draw(){
    ch.clear();
    var q2 = a - mc, fee = 0.5 * (a - mc) * q2, p2 = fee + mc * q2 - mc * q2;
    var qs = (a - mc) / 2, ps = (a + mc) / 2, simple = (ps - mc) * qs;
    var flat = 0.5 * a * a - mc * a;
    ch.poly([[0, a], [q2, mc], [0, mc]], C.CS);
    ch.poly([[0, mc], [q2, mc], [q2, 0], [0, 0]], C.GOV);
    ch.fn(function(q){ return a - q; }, 0, 20, C.D, 3);
    ch.line(0, mc, 20, mc, C.MC, 3);
    ch.dot(qs, ps, '#8aa0b2', 5); ch.label(qs + .4, ps + .6, 'simple', '#5c6b76', 'start', 'lb sm');
    ch.dot(q2, mc, C.navy, 6);
    R.set([['Simple (MR = MC)', 'P = ' + money(ps, 1) + ', Q = ' + n(qs, 1) + ', profit ' + money(simple, 1)],
      ['Flat fee (all 20 movies)', 'fee ' + money(0.5 * a * a, 0) + ', cost ' + money(mc * a, 0) + ', profit ' + money(flat, 0), flat < simple ? 'down' : ''],
      ['Two-part tariff', 'fee ' + money(fee, 1) + ' + ' + money(mc, 0) + '/movie, Q = ' + n(q2, 0) + ', profit ' + money(p2, 1), 'ok']]);
    eq.innerHTML = 'Usage fee = MC = ' + money(mc, 0) + ' → Q = 20 − ' + n(mc, 0) + ' = ' + n(q2, 0) + ' · Fixed fee = ½ × (choke price − MC) × Q = ½ × ' + n(a - mc, 0) + ' × ' + n(q2, 0) + ' = ' + money(fee, 1) + '. With MC > 0 a flat fee causes excess use.';
  }
  draw();
};

/* Sunk costs: finish or stop (Waterworld) */
W.sunk = function(root, cfg){
  var sh = Shell(root, 'Finish or stop? Ignore what is already sunk', cfg.src);
  var st = {budget: 175, sunk: 100, rev: 150};
  var ctr = h('div', {class: 'wctl'}, sh.body);
  Slider(ctr, {label: 'Total budget to finish ($M)', min: 50, max: 300, step: 5, value: st.budget, fmt: function(v){ return '$' + v + 'M'; }}, function(v){ st.budget = v; draw(); });
  Slider(ctr, {label: 'Already spent, sunk ($M)', min: 0, max: 300, step: 5, value: st.sunk, fmt: function(v){ return '$' + v + 'M'; }}, function(v){ st.sunk = v; draw(); });
  Slider(ctr, {label: 'Expected revenue ($M)', min: 0, max: 300, step: 5, value: st.rev, fmt: function(v){ return '$' + v + 'M'; }}, function(v){ st.rev = v; draw(); });
  var R = Readout(sh.body), eq = sh.eq('');
  function draw(){
    var sunk = Math.min(st.sunk, st.budget), toGo = st.budget - sunk, fin = st.rev - st.budget, stop = -sunk;
    R.set([['Cost still to pay (relevant)', '$' + toGo + 'M'], ['Profit if you finish', (fin < 0 ? '−$' : '$') + Math.abs(fin) + 'M', fin >= 0 ? 'up' : 'down'],
      ['Profit if you stop', (stop < 0 ? '−$' : '$') + Math.abs(stop) + 'M', stop < 0 ? 'down' : ''],
      ['Decision', toGo < st.rev ? 'Finish: $' + toGo + 'M to go < $' + st.rev + 'M revenue' : toGo > st.rev ? 'Stop: finishing costs more than it brings in' : 'Indifferent', 'ok']]);
    eq.innerHTML = 'Compare only the cost still to pay with the revenue. The sunk $' + sunk + 'M is lost either way.';
  }
  draw();
};

window.GuideWidgets = {
  mount: function(el){
    var t = el.getAttribute('data-w'), cfg = {};
    try { cfg = JSON.parse(el.getAttribute('data-cfg') || '{}'); } catch (e) {}
    if (!W[t]) return;
    try { W[t](el, cfg); el.classList.add('ready'); }
    catch (e) { el.innerHTML = '<div class="wfallback">This chart could not load.</div>'; if (window.console) console.warn('widget ' + t, e); }
  }
};
})();
