/* Wires every .ccard to its CalcLogic function: reads [data-in], writes [data-out]. */
(function () {
  'use strict';
  var L = window.CalcLogic;
  var MINUS = '\u2212';

  function parse(s) {                       // '' -> null (blank cell), junk -> NaN
    s = String(s).replace(/[\s,$%]/g, '').replace(/[\u2212\u2013\u2014]/g, '-');
    if (s === '') return null;
    if (!/^-?(\d+\.?\d*|\.\d+)(e-?\d+)?$/i.test(s)) return NaN;
    return parseFloat(s);
  }
  function group(str) { return str.replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function numStr(x, dp) {                  // up to dp decimals, trailing zeros trimmed, thousands separators
    var r = Math.round(x * Math.pow(10, dp)) / Math.pow(10, dp);
    var neg = r < 0 || (r === 0 && x < 0 && false);
    var s = Math.abs(r).toFixed(dp);
    if (dp > 0) s = s.replace(/\.?0+$/, '');
    var p = s.split('.');
    return (neg ? MINUS : '') + group(p[0]) + (p[1] ? '.' + p[1] : '');
  }
  function format(v, f, dp) {
    if (v === '' || v == null) return '\u2014';
    if (typeof v === 'string') return v;
    if (typeof v === 'boolean') return v ? 'Yes' : 'No';
    if (!isFinite(v)) return '\u2014';
    if (f === 'usd') {
      var whole = Math.abs(v - Math.round(v)) < 1e-7;
      var s = numStr(whole ? Math.round(v) : v, whole ? 0 : 2);
      if (!whole) { var q = s.split('.'); s = q[0] + '.' + ((q[1] || '') + '00').slice(0, 2); }
      return (s.charAt(0) === MINUS ? MINUS + '$' + s.slice(1) : '$' + s);
    }
    if (f === 'pct') return numStr(v * 100, dp == null ? 2 : dp) + '%';
    if (f === 'int') return numStr(v, 0);
    return numStr(v, dp == null ? 3 : dp);
  }

  function collect(card) {
    var vals = {}, bad = false;
    card.querySelectorAll('[data-in]').forEach(function (el) {
      var k = el.getAttribute('data-in'), v;
      if (el.hasAttribute('data-text')) { vals[k] = el.value; return; }
      v = parse(el.value);
      var wrap = el.closest('.fi');
      if (typeof v === 'number' && isNaN(v)) { bad = true; el.setAttribute('aria-invalid', 'true'); if (wrap) wrap.classList.add('bad'); }
      else { el.removeAttribute('aria-invalid'); if (wrap) wrap.classList.remove('bad'); }
      if (typeof v === 'number' && el.hasAttribute('data-pct')) v = v / 100;
      vals[k] = v;
    });
    demandPairs(card).forEach(function (d) {
      var s = vals[d.s];
      if (typeof s !== 'number' || isNaN(s)) return;
      vals[d.s] = Math.abs(s);
      var i = vals[d.i];
      if (formOf(card) !== card.dataset.native && typeof i === 'number' && !isNaN(i) && s !== 0) { vals[d.i] = i / Math.abs(s); vals[d.s] = 1 / Math.abs(s); }
    });
    return { vals: vals, bad: bad };
  }

  function demandPairs(card) {
    return [].map.call(card.querySelectorAll('[data-dslope]'), function (el) {
      var g = el.getAttribute('data-dslope'), i = card.querySelector('[data-dint="' + g + '"]');
      return { i: i.getAttribute('data-in'), s: el.getAttribute('data-in'), iel: i, sel: el };
    });
  }
  function formOf(card) { return card.dataset.form || card.dataset.native; }
  function sig(x) { return numStr(x, Math.abs(x) >= 100 ? 2 : 6); }
  function lineText(lhs, rhs, i, s) {
    return lhs + ' = ' + numStr(i, 6) + (s < 0 ? ' ' + MINUS + ' ' : ' + ') + (Math.abs(s) === 1 ? '' : numStr(Math.abs(s), 6)) + rhs;
  }
  function echo(card, vals) {
    card.querySelectorAll('.decho[data-eq]').forEach(function (el) {
      var nat = card.dataset.native, alt = nat === 'Q' ? 'P' : 'Q', typed = formOf(card);
      el.textContent = el.getAttribute('data-eq').split('|').map(function (g) {
        var p = g.split(':'), a = vals[p[1]], b = vals[p[2]];
        if (typeof a !== 'number' || typeof b !== 'number' || !b) return '';
        var natTxt = lineText(nat, alt, a, -b), altTxt = lineText(alt, nat, a / b, -1 / b);
        return (p[0] ? p[0] + ': ' : '') + 'Using ' + (typed === nat ? natTxt + '  \u21d4  ' + altTxt : altTxt + '  \u21d4  ' + natTxt);
      }).filter(Boolean).join('\n');
    });
    card.querySelectorAll('.decho[data-line]').forEach(function (el) {
      var p = el.getAttribute('data-line').split(':'), c = vals[p[0]], d = vals[p[1]];
      el.textContent = (typeof c === 'number' && typeof d === 'number' && !isNaN(c) && !isNaN(d))
        ? 'Using ' + lineText(p[2], p[3], c, d) + (d < 0 ? ' (slopes down: a demand line)' : (d > 0 ? ' (slopes up: a supply line)' : '')) : '';
    });
  }
  function setForm(card, f) {
    if (f === formOf(card)) return;
    demandPairs(card).forEach(function (d) {
      var i = parse(d.iel.value), s = parse(d.sel.value);
      if (typeof i === 'number' && !isNaN(i) && typeof s === 'number' && !isNaN(s) && s !== 0) {
        d.iel.value = sig(i / Math.abs(s)).replace(/,/g, '').replace(MINUS, '-');
        d.sel.value = sig(1 / Math.abs(s)).replace(/,/g, '');
      }
    });
    card.dataset.form = f;
    card.classList.toggle('alt', f !== card.dataset.native);
    card.querySelectorAll('.dform button').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-form') === f ? 'true' : 'false'); });
  }

  function recompute(card) {
    var fn = L[card.id];
    if (!fn) return;
    var c = collect(card), out = c.bad ? null : fn(c.vals);
    var nums = [].filter.call(card.querySelectorAll('[data-in]'), function (el) { return !el.hasAttribute('data-text'); });
    if (nums.length && nums.every(function (el) { return el.value.trim() === ''; })) out = null;
    card.classList.toggle('edited', [].some.call(card.querySelectorAll('[data-in]'), function (el) { return el.value !== el.getAttribute('data-default'); }));
    example(card);
    echo(card, c.vals);
    card.querySelectorAll('[data-out]').forEach(function (el) {
      var k = el.getAttribute('data-out'), v = out ? out[k] : '';
      el.textContent = format(v, el.getAttribute('data-fmt') || 'num', el.hasAttribute('data-dp') ? +el.getAttribute('data-dp') : undefined);
      if (v === undefined || v === null) el.removeAttribute('data-raw'); else el.setAttribute('data-raw', String(v));
    });
    card.querySelectorAll('[data-vis]').forEach(function (el) {
      var v = out ? out[el.getAttribute('data-vis')] : '';
      el.hidden = (v === '' || v == null);
    });
    if (out) post(card, out);
  }

  function atExample(el) {
    var d = el.getAttribute('data-default');
    return d !== '' && el.value === d && !el.hasAttribute('data-text') && !el.hasAttribute('data-keep');
  }
  function example(card) {
    var any = false;
    card.querySelectorAll('[data-in]').forEach(function (el) { var x = atExample(el); el.classList.toggle('exv', x); any = any || x; });
    card.classList.toggle('example', any);
    card.querySelectorAll('[data-stale-edited]').forEach(function (w) {
      var get = function (k) { return card.querySelector('[data-in="' + k + '"]'); };
      var edited = w.getAttribute('data-stale-edited').split(' ').some(function (k) { return !atExample(get(k)); });
      var stale = w.getAttribute('data-stale-example').split(' ').some(function (k) { return atExample(get(k)); });
      w.hidden = !(edited && stale);
    });
  }

  function post(card, o) {
    var el;
    if (card.id === 'm4-game-2x2') {
    }
    if (card.id === 'm4-cost-table') {
      card.querySelectorAll('tr[data-row]').forEach(function (tr) { tr.classList.toggle('pick', +tr.getAttribute('data-row') === o.q && o.q > 0); });
    }
    if (card.id === 'm3-segment-pricing-linear') {
      el = card.querySelector('.caution'); if (el) el.hidden = !o.warn;
    }
  }

  function bind(card) {
    card.addEventListener('input', function (e) { if (e.target.matches('[data-in]')) recompute(card); });
    card.addEventListener('click', function (e) {
      var t = e.target.closest('button');
      if (!t || !card.contains(t)) return;
      if (t.classList.contains('pm')) {
        var inp = t.parentNode.querySelector('input'), s = inp.value.trim();
        inp.value = (s.charAt(0) === '-' || s.charAt(0) === MINUS) ? s.slice(1) : '-' + s;
        recompute(card); inp.focus();
      } else if (t.hasAttribute('data-form')) {
        setForm(card, t.getAttribute('data-form'));
        recompute(card);
      } else if (t.classList.contains('clear')) {
        card.querySelectorAll('[data-in]').forEach(function (i) { if (!i.hasAttribute('data-text') && !i.hasAttribute('data-keep')) i.value = ''; });
        recompute(card);
      } else if (t.classList.contains('reset')) {
        if (card.dataset.native) { card.dataset.form = card.dataset.native; card.classList.remove('alt'); card.querySelectorAll('.dform button').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-form') === card.dataset.native ? 'true' : 'false'); }); }
        card.querySelectorAll('[data-in]').forEach(function (i) { i.value = i.getAttribute('data-default'); });
        card.querySelectorAll('tr[data-extra]').forEach(function (tr) { tr.hidden = true; });
        card.querySelectorAll('.addrow').forEach(function (b) { b.hidden = false; });
        recompute(card);
      } else if (t.classList.contains('addrow')) {
        var rows = card.querySelectorAll('tr[data-extra][hidden]');
        if (rows.length) { rows[0].hidden = false; var f = rows[0].querySelector('input'); if (f) f.focus(); }
        if (rows.length <= 1) t.hidden = true;
      }
    });
    recompute(card);
  }

  function flash() {
    var id = decodeURIComponent((location.hash || '').slice(1)), el = id && document.getElementById(id);
    if (!el) return;
    var c = el.classList.contains('ccard') ? el : el.querySelector('.ccard');
    if (c) { c.classList.remove('flash'); void c.offsetWidth; c.classList.add('flash'); }
  }

  function nav() {                                    // highlight the module that is on screen
    var links = {}, mods = document.querySelectorAll('.module');
    document.querySelectorAll('.tn-mods a[data-mod]').forEach(function (a) { links[a.getAttribute('data-mod')] = a; });
    function setOn() {
      var cur = null, y = (document.querySelector('.topnav') || { offsetHeight: 52 }).offsetHeight + 40;
      mods.forEach(function (m) { if (m.getBoundingClientRect().top <= y) cur = m.id; });
      Object.keys(links).forEach(function (k) { links[k].classList.toggle('on', k === cur); });
    }
    window.addEventListener('scroll', setOn, { passive: true }); setOn();
  }

  document.querySelectorAll('.ccard').forEach(bind);
  document.documentElement.classList.add('gready');
  nav(); flash();
  window.addEventListener('hashchange', flash);
  window.__calcReady = true;
})();
