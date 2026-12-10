(function(){
'use strict';
var doc = document;
var gv = doc.getElementById('gview'), cv = doc.getElementById('cview');
if (!gv || !cv) return;
var nav = doc.querySelector('.topnav');
var btns = {guide: doc.getElementById('vsGuide'), calc: doc.getElementById('vsCalc')};
var view = 'guide';
var scrollPos = {guide: 0, calc: 0};
var lastHash = {guide: '', calc: '#calc/'};
var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

function calcEl(anchor){
  if (!anchor) return cv;
  if (/^(m[1-5]|top)$/.test(anchor)) return doc.getElementById('calc-' + anchor);
  return doc.getElementById(anchor) || doc.getElementById('calc-' + anchor);
}
function isCalcId(id){ var e = doc.getElementById(id); return !!(e && cv.contains(e)); }
function parse(hash){
  var h = decodeURIComponent((hash || '').replace(/^#/, ''));
  if (h === 'calc' || h.indexOf('calc/') === 0) {
    var a = h === 'calc' ? '' : h.slice(5);
    return {view: 'calc', el: a ? calcEl(a) : cv, anchor: a};
  }
  if (h && h !== 'top' && !/^(m[1-5]|formulas|defs)$/.test(h) && isCalcId(h)) return {view: 'calc', el: doc.getElementById(h), anchor: h};
  return {view: 'guide', el: h && h !== 'top' ? doc.getElementById(h) : null, anchor: h};
}
function hashFor(v, el){
  if (v === 'calc') {
    if (!el || el === cv) return '#calc/';
    var id = el.id.replace(/^calc-/, '');
    return '#calc/' + id;
  }
  return el && el !== gv ? '#' + el.id : '';
}
function setHash(h, push){
  if ((location.hash || '') === h) return;
  var url = h || location.pathname + location.search;
  if (push) history.pushState(null, '', url);
  else history.replaceState(null, '', url);
}

function panelHash(h){ return !!(window.GuidePanel && GuidePanel.cardFor(h)); }

function show(v){
  if (v === view) return;
  if (v !== 'guide' && window.GuidePanel) GuidePanel.close({instant: true, noFocus: true});
  scrollPos[view] = window.scrollY;
  lastHash[view] = panelHash(location.hash) ? '' : (location.hash || '');
  view = v;
  gv.hidden = v !== 'guide';
  cv.hidden = v !== 'calc';
  doc.body.classList.toggle('view-calc', v === 'calc');
  doc.body.classList.toggle('view-guide', v === 'guide');
  Object.keys(btns).forEach(function(k){ btns[k].setAttribute('aria-selected', k === v ? 'true' : 'false'); btns[k].tabIndex = k === v ? 0 : -1; });
  window.scrollTo({top: scrollPos[v], behavior: 'instant'});
  var inp = doc.getElementById('gsearch');
  if (inp && inp.value.trim() && window.GuideSearch) window.GuideSearch.run(inp.value);
  spy();
}

function navOffset(){ return (nav ? nav.offsetHeight : 52) + 14; }
function scrollToEl(el){
  if (!el || el === cv || el === gv) { window.scrollTo({top: 0, behavior: 'instant'}); return; }
  var y = window.scrollY + el.getBoundingClientRect().top - navOffset();
  window.scrollTo({top: Math.max(0, y), behavior: 'instant'});
}
function flash(el){
  if (!el) return;
  var c = el.classList.contains('ccard') ? el : (el.classList.contains('gcard') ? el : el.querySelector('.ccard'));
  if (!c) return;
  c.classList.remove('flash'); void c.offsetWidth; c.classList.add('flash');
}
function inViewport(el){
  var r = el.getBoundingClientRect();
  return r.top >= navOffset() - 14 && r.bottom <= window.innerHeight;
}
function hiddenBySearch(el){ return !!el.closest('[hidden]'); }
function go(hash, updateHash){
  var P = window.GuidePanel, wasOpen = P && P.isOpen();
  var p = parse(hash);
  var card = P ? P.cardFor(hash) : null;
  var target = card || (p.el !== cv && p.el !== gv ? p.el : null);
  if (window.GuideSearch && doc.body.classList.contains('searching') && target && (p.view !== view || hiddenBySearch(target))) GuideSearch.reset();
  show(p.view);
  if (p.view === 'guide' && card) {
    if (!card.hasAttribute('hidden') && !wasOpen && !inViewport(card)) scrollToEl(card);
    P.open(card, {push: updateHash !== false && !wasOpen});
    lastHash.guide = location.hash || '';
    spy();
    return;
  }
  if (wasOpen && p.view === 'guide') P.close({instant: true, noFocus: true});
  if (p.el) { scrollToEl(p.el); flash(p.el); }
  else if (!p.anchor || p.anchor === 'top') window.scrollTo({top: 0, behavior: 'instant'});
  if (updateHash !== false) {
    var h = p.view === 'calc' ? '#calc/' + (p.anchor || '') : (p.el ? '#' + p.el.id : '');
    if (p.view === 'calc' && p.anchor && !p.el) h = '#calc/';
    setHash(h, wasOpen);
  }
  lastHash[p.view] = location.hash || '';
  spy();
}

Object.keys(btns).forEach(function(k){
  btns[k].addEventListener('click', function(){
    if (k === view) return;
    show(k);
    setHash(lastHash[k] || (k === 'calc' ? '#calc/' : ''));
    spy();
  });
});
doc.addEventListener('click', function(e){
  var a = e.target.closest && e.target.closest('a[href]');
  if (!a) return;
  var href = a.getAttribute('href');
  if (!href || href.charAt(0) !== '#') return;
  e.preventDefault();
  e.stopPropagation();
  if (a.classList.contains('tn-brand')) { go(view === 'calc' ? '#calc/' : '#top'); return; }
  var mod = a.getAttribute('data-mod');
  if (mod && /^m[1-5]$/.test(mod) && a.closest('.tn-mods')) {
    go(view === 'calc' ? '#calc/' + mod : '#' + mod); return;
  }
  go(href);
}, true);

window.addEventListener('hashchange', function(){
  var h = location.hash, P = window.GuidePanel;
  if (P && P.isOpen() && !P.cardFor(h)) {
    P.close();
    if (parse(h).view === view) return;
  }
  go(h, false);
});
var modLinks = [].slice.call(doc.querySelectorAll('.tn-mods a[data-mod]'));
function spy(){
  var y = navOffset() + 24, cur = null;
  modLinks.forEach(function(a){
    var m = a.getAttribute('data-mod'), el = null;
    if (/^m[1-5]$/.test(m)) el = view === 'calc' ? doc.getElementById('calc-' + m) : doc.getElementById(m);
    else if (view === 'guide') el = doc.getElementById(m);
    if (el && !el.hidden && el.getClientRects().length && el.getBoundingClientRect().top <= y) cur = a;
  });
  var defs = doc.getElementById('defs');
  if (cur && view === 'guide' && defs.getClientRects().length && window.innerHeight + window.scrollY >= doc.body.scrollHeight - 4) cur = modLinks[modLinks.length - 1];
  modLinks.forEach(function(a){ a.classList.toggle('on', a === cur); if (a === cur) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
}
window.addEventListener('scroll', spy, {passive: true});
var init = parse(location.hash);
if (init.view === 'calc') { gv.hidden = true; cv.hidden = false; view = 'calc'; doc.body.classList.add('view-calc');
  btns.guide.setAttribute('aria-selected', 'false'); btns.calc.setAttribute('aria-selected', 'true');
}
else doc.body.classList.add('view-guide');
var initCard = window.GuidePanel ? GuidePanel.cardFor(location.hash) : null;
if (initCard) {
  setTimeout(function(){
    if (!initCard.hasAttribute('hidden')) scrollToEl(initCard);
    GuidePanel.open(initCard, {push: false});
    spy();
  }, 0);
} else if (init.el && init.anchor && init.anchor !== 'top') {
  setTimeout(function(){ scrollToEl(init.el); flash(init.el); spy(); }, 0);
}
spy();
function reveal(v, id){ show(v); setHash(v === 'calc' ? '#calc/' : ''); scrollToEl(id ? doc.getElementById(id) : null); spy(); }
window.GuideViews = {go: go, reveal: reveal, view: function(){ return view; }};
})();
