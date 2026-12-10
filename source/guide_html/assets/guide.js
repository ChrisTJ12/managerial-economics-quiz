(function(){
'use strict';
var doc = document, html = doc.documentElement;
var nav = doc.querySelector('.topnav');
var dlg = doc.getElementById('fp'), body = doc.getElementById('fpBody');
var elBadge = doc.getElementById('fpBadge'), elTitle = doc.getElementById('fpTitle'), elPos = doc.getElementById('fpPos');
var btnPrev = doc.getElementById('fpPrev'), btnNext = doc.getElementById('fpNext'), btnClose = doc.getElementById('fpClose');
var reduceMq = window.matchMedia('(prefers-reduced-motion: reduce)');
var cur = null, moved = [], openingFrame = 0, closing = null, swapFade = null, scrollY0 = 0;

function mount(card){
  var more = card.querySelector('.more');
  if (!more || more.getAttribute('data-mounted')) return;
  more.setAttribute('data-mounted', '1');
  more.querySelectorAll('.widget').forEach(function(w){ window.GuideWidgets && GuideWidgets.mount(w); });
}

function hashOf(card){ return card.id.replace(/^(m\d)-s(\d+)$/, '$1-$2'); }
function cardFor(h){
  h = (h || '').replace(/^#/, '');
  var m = /^(m[1-5])-(\d+)$/.exec(h);
  var el = h ? doc.getElementById(m ? m[1] + '-s' + m[2] : h) : null;
  return el && el.classList.contains('gcard') ? el : null;
}

function put(el, parent){
  if (!el) return;
  moved.push({el: el, parent: el.parentNode, next: el.nextSibling});
  parent.appendChild(el);
}
function release(){
  if (ro) {
    ro.disconnect();
    body.querySelectorAll('svg[data-fit]').forEach(function(s){ s.removeAttribute('data-fit'); });
  }
  for (var i = moved.length - 1; i >= 0; i--) {
    var m = moved[i];
    m.parent.insertBefore(m.el, m.next && m.next.parentNode === m.parent ? m.next : null);
  }
  moved = [];
}
function div(cls){ var d = doc.createElement('div'); d.className = cls; return d; }
function kids(el){ return el ? [].slice.call(el.children) : []; }

function fill(card){
  release();
  body.textContent = '';
  var base = card.querySelector(':scope > .cbase'), boxes = card.querySelector(':scope > .gboxes');
  var lead = base && (base.querySelector(':scope > p:first-child') || base.querySelector(':scope > .newx > p:first-child'));
  var wrap = div('fp-card'), cols = div('fp-cols'), L = div('fp-l'), R = div('fp-r');
  if (lead) { var ld = div('fp-lead'); wrap.appendChild(ld); put(lead, ld); }
  kids(base).forEach(function(k){ put(k, L); });
  put(card.querySelector('.more .zw'), L);
  put(card.querySelector('.more .zx'), L);
  kids(boxes).forEach(function(k){ put(k, R); });
  put(card.querySelector('.more .zm'), R);
  if (L.children.length) cols.appendChild(L);
  if (R.children.length) cols.appendChild(R);
  if (cols.children.length < 2) cols.classList.add('one');
  if (cols.children.length) wrap.appendChild(cols);
  var zb = card.querySelector('.more .zb');
  if (zb) { var B = div('fp-b'); wrap.appendChild(B); put(zb, B); }
  body.appendChild(wrap);
}

function modClass(card){
  var m = card.closest('.module');
  return m ? ([].slice.call(m.classList).filter(function(c){ return /^mod-\d$/.test(c); })[0] || '') : '';
}
function head(card){
  var num = card.querySelector('h2 .num');
  elBadge.textContent = '';
  if (num) elBadge.appendChild(num.cloneNode(true));
  var t = card.querySelector('h2 .ttl');
  elTitle.textContent = t ? t.textContent.trim() : '';
  elTitle.title = elTitle.textContent;
  dlg.className = dlg.className.replace(/\bmod-\d\b/g, '').trim();
  if (modClass(card)) dlg.classList.add(modClass(card));
}
function siblings(card){
  if (doc.body.classList.contains('searching') && !card.hasAttribute('hidden')) {
    return [].slice.call(doc.querySelectorAll('#gview .gcard:not([hidden])')).sort(function(a, b){ return (+a.style.order || 0) - (+b.style.order || 0); });
  }
  return [].slice.call(card.closest('.module').querySelectorAll('.gcard'));
}
function pos(card){
  var l = siblings(card), i = l.indexOf(card);
  btnPrev.setAttribute('aria-disabled', i <= 0 ? 'true' : 'false');
  btnNext.setAttribute('aria-disabled', i >= l.length - 1 ? 'true' : 'false');
  elPos.textContent = (i + 1) + ' / ' + l.length;
}

function mark(card, o){
  var want = '#' + hashOf(card), pushed = !!(history.state && history.state.fp);
  if (o.push && !(pushed && location.hash === want)) history.pushState({fp: card.id}, '', want);
  else if (location.hash !== want) history.replaceState(pushed ? {fp: card.id} : null, '', want);
}

function jump(){
  dlg.scrollTop = 0;
  var mk = body.querySelector('mark');
  if (!mk) return;
  var y = 0, e = mk;
  while (e && e !== dlg) { y += e.offsetTop; e = e.offsetParent; }
  dlg.scrollTop = Math.max(0, y - dlg.querySelector('.fp-head').offsetHeight - 80);
}

var ro = window.ResizeObserver ? new ResizeObserver(function(es){
  es.forEach(function(en){ fit(en.target, en.contentRect.width, en.contentRect.height); });
}) : null;
function fit(svg, w, h){
  var vb = svg.viewBox && svg.viewBox.baseVal;
  if (!vb || !vb.width || !w || !h) return;
  svg.style.setProperty('--ls', (1 / Math.min(w / vb.width, h / vb.height)).toFixed(4));
}
function watch(){
  if (!ro) return;
  [].slice.call(body.querySelectorAll('svg')).forEach(function(s){
    if (s.getAttribute('data-fit')) return;
    s.setAttribute('data-fit', '1');
    ro.observe(s);
  });
}
if (window.MutationObserver) new MutationObserver(watch).observe(body, {childList: true, subtree: true});

function open(card, o){
  o = o || {};
  if (closing) closing();
  if (dlg.open) {
    if (cur !== card) swap(card, o);
    return;
  }
  mount(card);
  scrollY0 = window.scrollY;
  cur = card;
  fill(card); head(card); pos(card);
  if (!o.quiet) mark(card, o);
  html.classList.add('fp-open');
  dlg.showModal();
  dlg.focus({preventScroll: true});
  watch();
  jump();
  if (reduceMq.matches) {
    dlg.classList.add('on');
    return;
  }
  // Give the browser a frame to lay out and paint the card at its starting opacity.
  openingFrame = requestAnimationFrame(function(){
    openingFrame = requestAnimationFrame(function(){
      openingFrame = 0;
      dlg.classList.add('on');
    });
  });
}

function stopSwapFade(){
  if (swapFade) swapFade.cancel();
  swapFade = null;
}
function swap(card, o){
  stopSwapFade();
  mount(card);
  cur = card;
  fill(card); head(card); pos(card);
  if (!o.quiet) mark(card, o);
  watch();
  jump();
  if (!reduceMq.matches && body.animate) {
    swapFade = body.animate([{opacity: 0.45}, {opacity: 1}], {duration: 170, easing: 'ease'});
  }
}

function step(d){
  if (!cur || closing) return;
  var l = siblings(cur), i = l.indexOf(cur) + d;
  if (i < 0 || i >= l.length) return;
  swap(l[i], {});
}

function shut(o){
  o = o || {};
  if (!dlg.open) return;
  if (closing) { if (o.instant) closing(); return; }
  stopSwapFade();
  var wasOpening = openingFrame !== 0;
  if (wasOpening) {
    cancelAnimationFrame(openingFrame);
    openingFrame = 0;
  }
  dlg.classList.remove('on');
  var done = false, t = 0;
  function onEnd(e){ if (e.target === dlg && e.propertyName === 'opacity') finish(); }
  function finish(){
    if (done) return;
    done = true; closing = null;
    clearTimeout(t);
    dlg.removeEventListener('transitionend', onEnd);
    dlg.close();
    release();
    body.textContent = '';
    html.classList.remove('fp-open');
    var c = cur; cur = null;
    if (Math.abs(window.scrollY - scrollY0) > 1) window.scrollTo({top: scrollY0, behavior: 'instant'});
    var b = c && c.querySelector('button.ctgl');
    if (b && !o.noFocus) b.focus();
  }
  closing = finish;
  if (o.instant || wasOpening || reduceMq.matches) { finish(); return; }
  dlg.addEventListener('transitionend', onEnd);
  t = setTimeout(finish, 200);
}

function requestClose(){
  if (!dlg.open) return;
  if (history.state && history.state.fp) history.back();
  else {
    shut();
    if (cardFor(location.hash)) history.replaceState(null, '', location.pathname + location.search);
  }
}

doc.addEventListener('click', function(e){
  var b = e.target.closest && e.target.closest('.gcard button.ctgl');
  if (!b || dlg.open) return;
  open(b.closest('.gcard'), {push: true});
});
btnClose.addEventListener('click', requestClose);
btnPrev.addEventListener('click', function(){ if (btnPrev.getAttribute('aria-disabled') !== 'true') step(-1); });
btnNext.addEventListener('click', function(){ if (btnNext.getAttribute('aria-disabled') !== 'true') step(1); });
dlg.addEventListener('cancel', function(e){ e.preventDefault(); requestClose(); });
dlg.addEventListener('click', function(e){
  if (e.target !== dlg) return;
  var r = dlg.getBoundingClientRect();
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) requestClose();
});
var FOCUSABLE = 'a[href], button:not([disabled]):not([aria-disabled="true"]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), summary, [tabindex]:not([tabindex="-1"])';
function trap(e){
  var f = [].slice.call(dlg.querySelectorAll(FOCUSABLE)).filter(function(x){
    return x.getClientRects().length && !x.closest('[inert], [tabindex="-1"]:not(#fp)');
  });
  if (!f.length) return;
  var i = f.indexOf(doc.activeElement);
  var next = e.shiftKey ? (i <= 0 ? f.length - 1 : i - 1) : (i + 1) % f.length;
  e.preventDefault();
  f[next].focus();
}
dlg.addEventListener('keydown', function(e){
  if (e.key === 'Tab') { trap(e); return; }
  if ((e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
  var t = e.target;
  if (t && (t.tagName === 'INPUT' || t.tagName === 'SELECT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
  e.preventDefault();
  step(e.key === 'ArrowLeft' ? -1 : 1);
});

window.GuidePanel = {
  open: open,
  close: shut,
  isOpen: function(){ return dlg.open; },
  current: function(){ return cur; },
  cardFor: cardFor,
  hashOf: hashOf
};

var links = [].slice.call(doc.querySelectorAll('.tn-mods a'));
var targets = links.map(function(a){ return doc.getElementById(a.getAttribute('href').slice(1)); });
var where = doc.getElementById('where');
var ticking = false, last = null;
function spy(){
  ticking = false;
  var navH = nav.offsetHeight + 24, cur2 = null;
  var vis = function(t){ return t && t.getClientRects().length; };
  targets.forEach(function(t, i){ if (vis(t) && t.getBoundingClientRect().top <= navH) cur2 = i; });
  if (cur2 != null && vis(targets[targets.length - 1]) && (window.innerHeight + window.scrollY) >= doc.body.scrollHeight - 4) cur2 = targets.length - 1;
  if (cur2 === last) return;
  last = cur2;
  var key = cur2 == null ? null : links[cur2].getAttribute('data-mod');
  where.textContent = key && MOD_LABELS[key] ? 'Module ' + key.slice(1) + ' · ' + MOD_LABELS[key] : key === 'formulas' ? 'All formulas' : key === 'defs' ? 'All definitions' : '';
  html.setAttribute('data-mod', key || '');
}
window.addEventListener('scroll', function(){ if (!ticking) { ticking = true; requestAnimationFrame(spy); } }, {passive: true});
window.addEventListener('resize', spy);
spy();

var ds = doc.getElementById('defsearch');
if (ds) ds.addEventListener('input', function(){
  var q = ds.value.trim().toLowerCase(), shown = 0;
  doc.querySelectorAll('.gv-d').forEach(function(d){ var ok = !q || d.getAttribute('data-q').indexOf(q) >= 0; d.hidden = !ok; if (ok) shown++; });
  doc.querySelectorAll('#defs .gv-dl').forEach(function(dl){ var any = dl.querySelector('.gv-d:not([hidden])'); dl.hidden = !any; dl.previousElementSibling.hidden = !any; });
  doc.getElementById('defempty').hidden = shown > 0;
});

if (window.matchMedia && matchMedia('(max-width: 700px)').matches) doc.querySelectorAll('details.fsheet').forEach(function(d){ d.open = false; });

[].slice.call(doc.querySelectorAll('.gcard .cbase svg')).forEach(function(svg){
  [].slice.call(svg.querySelectorAll('text')).forEach(function(t){
    var fs = parseFloat(t.getAttribute('font-size'));
    if (!fs) return;
    t.style.setProperty('--o', fs);
    if (fs <= 13.5) t.classList.add('fb');
  });
});

html.classList.add('gready');
})();
