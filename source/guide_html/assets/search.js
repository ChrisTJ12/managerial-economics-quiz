(function(){
'use strict';
var doc = document;
var input = doc.getElementById('gsearch');
if (!input) return;
var box = doc.getElementById('tnSearch'), openBtn = doc.getElementById('searchOpen'), clearBtn = doc.getElementById('searchClear');
var countEl = doc.getElementById('searchCount'), resultEl = doc.getElementById('searchResult');
var cards = [].slice.call(doc.querySelectorAll('.gcard'));
function normText(s){
  return s.replace(/[\u2018\u2019\u02BC]/g, "'").replace(/[\u2010-\u2015\u2212]/g, '-').replace(/\u00a0/g, ' ');
}
function isAcr(term){ return /^[A-Z]{1,4}[a-z]?$/.test(term) || term === 'ε'; }
function esc(s){ return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
var SUFFIX = "(?:s|es|ies|ing|ed)?";
function stem(w){
  if (w.length <= 3 || /\d/.test(w)) return w;
  if (/ies$/.test(w) && w.length > 4) return w.slice(0, -3) + 'y';
  if (/(ches|shes|sses|xes|zes)$/.test(w)) return w.slice(0, -2);
  if (/[^s]s$/.test(w) && !/(us|ss|is)$/.test(w)) return w.slice(0, -1);
  if (/ing$/.test(w) && w.length > 5) { var b = w.slice(0, -3); if (/([b-df-hj-np-tv-z])\1$/.test(b)) b = b.slice(0, -1); return b; }
  if (/ed$/.test(w) && w.length > 4) { var c = w.slice(0, -2); if (/([b-df-hj-np-tv-z])\1$/.test(c)) c = c.slice(0, -1); return c; }
  return w;
}
var WORD = /[A-Za-z\u00c0-\u024f\u0370-\u03ff0-9%'\u00b2]+/g;
var STOP = {};
('what whats is are was were how do does did i to find a an the of for in on with when why which calculate compute get me my you your use using can should it its at by from be and or explain mean means give given')
  .split(' ').forEach(function(w){ STOP[w] = true; });
var GROUPS = (typeof SYNONYMS !== 'undefined' ? SYNONYMS : []).map(function(g){
  return g.map(function(t){ return {t: t, acr: isAcr(t), key: stemPhrase(t)}; });
});
function stemPhrase(t){
  return normText(t).toLowerCase().replace(/-/g, ' ').split(/\s+/).map(stem).join(' ').trim();
}
function groupsFor(phrase){
  var k = stemPhrase(phrase), out = [];
  GROUPS.forEach(function(g, i){ if (g.some(function(x){ return x.key === k; })) out.push(i); });
  return out;
}
function partBody(p, acr, proper){
  if (acr) return esc(p);
  var w = p.toLowerCase();
  if (proper) return esc(w) + "(?:'s)?";
  var st = stem(w), base = w.replace(/(ing|ed)$/, ''), alts = [esc(w), esc(st) + SUFFIX];
  if (base !== st && base !== w) alts.push(esc(base) + SUFFIX);
  return '(?:' + alts.join('|') + ')';
}
function termBody(term, acr, proper){
  return normText(term).split(/[\s-]+/).filter(Boolean).map(function(p){ return partBody(p, acr, proper); }).join('[\\s-]*');
}
function wrap(body, cs){
  return new RegExp((cs ? '(^|[^A-Za-z0-9&])(' : '(^|[^A-Za-z0-9])(') + body + ')(?![A-Za-z0-9' + (cs ? '\\[' : '') + '])', cs ? 'g' : 'gi');
}
function termRegex(term, acr, proper){ return wrap(termBody(term, acr, proper), acr); }
var PHRASE_SEP = '(?:[\\s=\\-]+(?:(?:of|the|a|an|and|to|in|for|vs)\\.?[\\s]+)?)';
function phraseRegex(concepts){
  return wrap(concepts.map(function(c){ return termBody(c.t, c.acr, c.proper); }).join(PHRASE_SEP), false);
}
var SKIP = 'script,style,.wfallback,.tn-search,svg';
function textNodes(root){
  var out = [], w = doc.createTreeWalker(root, NodeFilter.SHOW_TEXT, {acceptNode: function(n){
    if (!n.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
    if (n.parentElement && n.parentElement.closest(SKIP)) return NodeFilter.FILTER_REJECT;
    return NodeFilter.FILTER_ACCEPT;
  }});
  var n; while ((n = w.nextNode())) out.push(n);
  return out;
}
function flat(nodes){
  var s = '';
  nodes.forEach(function(n){
    var pre = (n.parentElement && n.parentElement.classList.contains('sd') && n.parentElement.parentElement.classList.contains('sf')) ? '/' : ' ';
    s += pre + n.nodeValue;
  });
  return normText(s);
}
var RATIO = /[^\s\/()=]*\/[^\s\/()=]*/g;
function canon(s){
  return s.replace(/\s*\/\s*/g, '/')
    .replace(/(^|[^A-Za-z%])[Δ∂]\s*(?=\(?[A-Za-z])/g, '$1d')
    .replace(/(^|[^A-Za-z])d\s*\(\s*([A-Za-z]+)\s*\)/g, '$1d$2');
}
function joined(nodes){
  var raw = flat(nodes), s = raw;
  (raw.match(RATIO) || []).forEach(function(m){
    var c = canon(m).replace(/\s+/g, '');
    if (c.toLowerCase() !== m.toLowerCase() && !new RegExp('(^|\\s)' + esc(c) + '(\\s|$)', 'i').test(s)) s += ' ' + c;
  });
  if (/TR\s*=\s*P\s*\u00d7\s*Q/.test(s)) s += ' TR/Q ';
  return s;
}
function regionText(c, sel){
  var out = [];
  [].slice.call(c.querySelectorAll(sel)).forEach(function(el){
    if (el.parentElement && el.parentElement.closest(sel) && c.contains(el.parentElement.closest(sel)) && el.parentElement.closest(sel) !== el) return;
    out.push(joined(textNodes(el)));
  });
  return out.join(' ');
}
var ccards = [].slice.call(doc.querySelectorAll('#cview .ccard'));
function mkItem(c, i, view){
  var h = view === 'calc' ? c.querySelector('h4') : c.querySelector('h2');
  var title = h ? normText(h.textContent) : '';
  var text = joined(textNodes(c));
  if (view === 'calc') {
    [].slice.call(c.querySelectorAll('input')).forEach(function(inp){ if (inp.value) text = text.split(inp.value).join(' '); });
  }
  var ex = view === 'guide' ? regionText(c, '.note-example') : '';
  var fm = view === 'guide' ? regionText(c, '.f, .formula, .eqbox, .mathblock, .mathd, .fv') : regionText(c, '.formula, .mathblock, .mathd');
  return {el: c, order: i, title: title, text: text, ex: ex, fm: fm, nodes: null, mod: c.closest('.module'), view: view};
}
var items = cards.map(function(c, i){ return mkItem(c, i, 'guide'); })
  .concat(ccards.map(function(c, i){ return mkItem(c, i, 'calc'); }));
var NOSNIP = '.nlab, .nsrc, .cite, .calclinks, .newtag, .widget, .legend';
function plain(el){ return normText(flat(textNodes(el).filter(function(n){ return !n.parentElement.closest(NOSNIP); }))).replace(/\s+/g, ' ').replace(/\s*\/\s*/g, '/').replace(/\s+([.,;:)!?])/g, '$1').replace(/\(\s+/g, '(').trim(); }
var units = {};
cards.forEach(function(c){
  var u = [].map.call(c.querySelectorAll('.gboxes .frow .f'), function(f){ return {t: plain(f), f: true}; });
  c.querySelectorAll('.cbase p, .cbase li, .more p, .more li, .callout, .mini').forEach(function(b){
    if (b.closest(NOSNIP)) return;
    (plain(b).match(/[^.!?]+(?:[.!?]+(?=\s|$)|$)/g) || []).forEach(function(x){ x = x.trim(); if (x.length > 12) u.push({t: x, f: false}); });
  });
  units[c.id] = u;
});
function snippetFor(id, concepts){
  var best = null, alias = concepts.length === 1 && SNIPPET_ALIAS[concepts[0].t.toLowerCase()];
  (units[id] || []).forEach(function(u){
    var n = concepts.filter(function(c){ return countHits(c.re, u.t) || (alias && alias.test(u.t)); }).length;
    var sn = n ? 0 : concepts.filter(function(c){ return synRegexes(c).some(function(x){ return countHits(x.re, u.t); }); }).length;
    var score = n * 10 + sn + (u.f && n ? 5 : 0);
    if (score && (!best || score > best.score)) best = {score: score, u: u};
  });
  if (!best) return null;
  var t = best.u.t, at = -1;
  concepts.forEach(function(c){ c.re.lastIndex = 0; var m = c.re.exec(t); if (m && (at < 0 || m.index < at)) at = m.index; c.re.lastIndex = 0; });
  if (at > 70) { var cut = t.lastIndexOf(' ', at - 30); t = '\u2026' + t.slice(cut > 0 ? cut : at - 30); }
  return {t: t, f: best.u.f};
}
function calcFor(c){ var a = c.querySelector('.calclinks a.calclink, a.calclink'); return a ? {href: a.getAttribute('href'), title: a.textContent} : null; }
var PROPER = (function(){
  var cap = {}, low = {};
  items.forEach(function(it){
    (it.text.match(WORD) || []).forEach(function(w){
      if (/^[A-Z][a-z]{2,}$/.test(w)) cap[w.toLowerCase()] = true;
      else if (/^[a-z]{3,}$/.test(w)) low[w] = true;
    });
  });
  var out = {};
  Object.keys(cap).forEach(function(w){ if (!low[w] && !low[stem(w)]) out[w] = true; });
  return out;
})();
function levenshtein1(a, b){
  if (a === b) return true;
  var la = a.length, lb = b.length;
  if (Math.abs(la - lb) > 1) return false;
  var i = 0, j = 0, edits = 0;
  while (i < la && j < lb) {
    if (a[i] === b[j]) { i++; j++; continue; }
    if (++edits > 1) return false;
    if (la > lb) i++; else if (lb > la) j++; else { i++; j++; }
  }
  return edits + (la - i) + (lb - j) <= 1;
}
function wordsOf(text){ return (text.match(WORD) || []); }
function countHits(re, text){ re.lastIndex = 0; var n = 0; while (re.exec(text)) { n++; if (n > 50) break; } re.lastIndex = 0; return n; }
function fuzzyHit(concept, text){
  if (concept.acr || concept.proper || concept.t.indexOf(' ') >= 0) return false;
  var st = stem(concept.t.toLowerCase());
  if (st.length < 5) return false;
  var ws = wordsOf(text.toLowerCase());
  for (var k = 0; k < ws.length; k++) { if (levenshtein1(st, stem(ws[k]))) return true; }
  return false;
}
function synRegexes(concept){
  if (concept.syn) return concept.syn;
  var own = stemPhrase(concept.t), out = [];
  concept.groups.forEach(function(gi){
    GROUPS[gi].forEach(function(syn){
      if (syn.key === own || out.some(function(o){ return o.t === syn.t; })) return;
      out.push({t: syn.t, acr: syn.acr, re: termRegex(syn.t, syn.acr)});
    });
  });
  concept.syn = out;
  (NOTATION_SYN[concept.t.toLowerCase()] || []).forEach(function(t){
    if (concept.syn.some(function(o){ return o.t === t; })) return;
    concept.syn.push({t: t, acr: isAcr(t), re: termRegex(t, isAcr(t))});
  });
  return out;
}
var NOTATION = [
  [/\b(?:the\s+)?(?:derivative|slope|change)\s+(?:of|in)\s+(?:the\s+)?(total revenue|TR)\b(?:\s+(?:with respect to|over)\s+(?:the\s+)?(?:derivative\s+(?:of|in)\s+)?(?:quantity|Q)\b)?/gi, 'dTR/dQ'],
  [/\baverage revenue\b/gi, 'TR/Q'],
  [/\b(?:the\s+)?(?:derivative|slope|change)\s+(?:of|in)\s+(?:the\s+)?(total cost|TC)\b(?:\s+(?:with respect to|over)\s+(?:the\s+)?(?:derivative\s+(?:of|in)\s+)?(?:quantity|Q)\b)?/gi, 'dTC/dQ']
];
var SNIPPET_ALIAS = {'tr/q': /TR\s*=\s*P\s*\u00d7\s*Q/};
var NOTATION_SYN = {'dtr/dq': ['MR', 'marginal revenue'], 'dtc/dq': ['MC', 'marginal cost'],
  'tr/q': ['average revenue', 'MR', 'marginal revenue'], 'tc/q': ['ATC', 'average total cost'],
  'vc/q': ['AVC', 'average variable cost'], 'fc/q': ['AFC', 'average fixed cost']};
function normQuery(q){
  q = canon(q);
  NOTATION.forEach(function(r){ q = q.replace(r[0], r[1]); });
  return normText(q).replace(/\s*=\s*/g, ' = ').replace(/\bbreak[\s-]?even\b/gi, 'break even')
    .replace(/\br[\s-]?(?:squared|\^?2|\u00b2)(?=\s|$)/gi, 'R\u00b2').replace(/[?!,;]+/g, ' ').trim();
}
function parseQuery(q){
  var raw = normQuery(q).split(/\s+/).filter(Boolean), concepts = [], i = 0;
  while (i < raw.length) {
    var best = null;
    for (var len = Math.min(4, raw.length - i); len >= 1; len--) {
      var clean = raw.slice(i, i + len).join(' ').replace(/^[^\w%ε\u00b2]+|[^\w%ε\u00b2]+$/g, '');
      var gs = clean ? groupsFor(clean) : [];
      if (gs.length && !(len === 1 && STOP[clean.toLowerCase()])) { best = {t: clean, len: len, groups: gs}; break; }
    }
    if (best) { concepts.push({t: best.t, acr: isAcr(best.t), proper: false, groups: best.groups}); i += best.len; continue; }
    var w = raw[i].replace(/^[^\w%ε\u00b2]+|[^\w%ε\u00b2]+$/g, '');
    if (w) concepts.push({t: w, acr: isAcr(w), proper: !isAcr(w) && !!PROPER[w.toLowerCase()], groups: [], stop: !!STOP[w.toLowerCase()]});
    i += 1;
  }
  var kept = concepts.filter(function(c){ return !c.stop; });
  concepts = kept.length ? kept : concepts;
  concepts.forEach(function(c){ c.re = termRegex(c.t, c.acr, c.proper); });
  concepts.phrase = concepts.length > 1 ? phraseRegex(concepts) : null;
  return concepts;
}
var marks = [];
function clearMarks(){
  marks.forEach(function(m){ var p = m.parentNode; if (!p) return; p.replaceChild(doc.createTextNode(m.textContent), m); p.normalize(); });
  marks = [];
}
function highlightIn(nodes, regexes){
  nodes.forEach(function(node){
    var txt = node.nodeValue, ranges = [];
    regexes.forEach(function(re){
      re.lastIndex = 0;
      var m;
      while ((m = re.exec(txt))) {
        var start = m.index + m[1].length, end = start + m[2].length;
        if (end > start) ranges.push([start, end, re.syn]);
        if (re.lastIndex === m.index) re.lastIndex++;
      }
    });
    if (!ranges.length) return;
    ranges.sort(function(a, b){ return a[0] - b[0]; });
    var merged = [];
    ranges.forEach(function(r){ var last = merged[merged.length - 1]; if (last && r[0] <= last[1]) { last[1] = Math.max(last[1], r[1]); last[2] = last[2] && r[2]; } else merged.push(r.slice()); });
    var wrapEl = doc.createElement('span'), pos = 0;
    wrapEl.className = 'hlw';
    merged.forEach(function(r){
      if (r[0] > pos) wrapEl.appendChild(doc.createTextNode(txt.slice(pos, r[0])));
      var mk = doc.createElement('mark'); mk.className = 'hl' + (r[2] ? ' hl-syn' : ''); mk.textContent = txt.slice(r[0], r[1]);
      wrapEl.appendChild(mk);
      pos = r[1];
    });
    if (pos < txt.length) wrapEl.appendChild(doc.createTextNode(txt.slice(pos)));
    node.parentNode.replaceChild(wrapEl, node);
    marks.push(wrapEl);
  });
}
var lists = [
  {sec: doc.getElementById('formulas'), items: [].slice.call(doc.querySelectorAll('#formulas .gv-f'))},
  {sec: doc.getElementById('defs'), items: [].slice.call(doc.querySelectorAll('#defs .gv-d'))}
];
lists.forEach(function(L){ L.data = L.items.map(function(el){ return {el: el, text: joined(textNodes(el))}; }); });
var active = false, timer = null;
function setHidden(el, h){ if (h) el.setAttribute('hidden', ''); else el.removeAttribute('hidden'); }

function inFormula(c, fm){
  if (!fm) return false;
  return countHits(c.re, fm) > 0 || synRegexes(c).some(function(x){ return countHits(x.re, fm) > 0; });
}
function onlyExample(c, text, ex){
  if (!ex) return false;
  var all = countHits(c.re, text), inEx = countHits(c.re, ex);
  return all > 0 && inEx >= all;
}
function evaluate(concepts, text, title, id, it){
  var worst = 0, hits = 0, syn = [], reg = 0;
  var fm = it && it.fm, ex = it && it.ex;
  for (var i = 0; i < concepts.length; i++) {
    var c = concepts[i], s = 0, found = [];
    c.re.lastIndex = 0;
    var inTitle = c.re.test(title), n = countHits(c.re, text);
    synRegexes(c).forEach(function(x){ var m = countHits(x.re, title + ' ' + text); if (m) { s += m; found.push(x.t); } });
    var lvl = inTitle ? 0 : n ? 2 : s ? 3 : (fuzzyHit(c, title) || fuzzyHit(c, text)) ? 4 : null;
    if (lvl === null) return null;
    reg = Math.max(reg, lvl === 0 ? 0 : n && inFormula(c, fm) ? 1 : n && onlyExample(c, text, ex) ? 3 : 2);
    hits += n + s;
    if (lvl === 3) found.forEach(function(t){ if (syn.indexOf(t) < 0) syn.push(t); });
    worst = Math.max(worst, lvl);
  }
  var tier = worst * 4 + reg;
  if (concepts.phrase) {
    concepts.phrase.lastIndex = 0;
    if (concepts.phrase.test(title)) tier = -2;
    else if (countHits(concepts.phrase, text)) tier = -1;
  }
  return {tier: tier, hits: hits, syn: syn};
}
var TERMS = (typeof TERM_INDEX !== 'undefined' && TERM_INDEX.terms) || [];
var TERM_NOTATION = (typeof TERM_INDEX !== 'undefined' && TERM_INDEX.notation) || {};
function termKey(t){ return normText(t).toLowerCase().replace(/[\s-]+/g, ' ').trim(); }
var TERM_BY_KEY = {};
TERMS.forEach(function(t){ [t.name].concat(t.aka || []).forEach(function(k){ TERM_BY_KEY[termKey(k)] = t; }); });
Object.keys(TERM_NOTATION).forEach(function(k){
  var t = TERMS.filter(function(x){ return x.name === TERM_NOTATION[k]; })[0];
  if (t) TERM_BY_KEY[termKey(k)] = t;
});
function definedTerm(concepts){
  if (concepts.length !== 1) return null;
  return TERM_BY_KEY[termKey(concepts[0].t)] || null;
}
function cardLabel(id){
  var c = doc.getElementById(id); if (!c) return id;
  var h2 = c.querySelector('.ttl') || c.querySelector('h2'), t = h2.cloneNode(true);
  [].slice.call(t.children).forEach(function(x){ if (/^\S{1,3}$/.test(x.textContent.trim()) && !/\w{2,}/.test(x.textContent)) x.remove(); });
  var n = c.querySelector('.num'); if (n && t.contains(n)) n = null;
  var num = n ? n.textContent.trim() : (h2.querySelector('.num') ? h2.querySelector('.num').textContent.trim() : '');
  var title = t.textContent.replace(/\s+/g, ' ').trim().replace(/^\d+\s+/, '');
  return 'M' + id.charAt(1) + ' ' + (/^\d+$/.test(num) ? '\u00a7' + num + ' ' : '') + title;
}
function calcTitle(id){ var c = doc.getElementById(id); var h = c && c.querySelector('h4'); if (!h) return id; h = h.cloneNode(true); h.querySelectorAll('.letter').forEach(function(x){ x.remove(); }); return h.textContent.replace(/\s+/g, ' ').trim(); }
function definitionRow(term){
  var row = doc.createElement('div'); row.className = 'tdef'; row.setAttribute('data-card', term.card);
  var name = doc.createElement('span'); name.className = 'tdef-name'; name.textContent = term.name;
  var body = doc.createElement('div'); body.className = 'tdef-body';
  var l1 = doc.createElement('div'); l1.className = 'tdef-mean'; l1.textContent = term.means;
  var l2 = doc.createElement('div'); l2.className = 'tdef-f';
  var f = doc.createElement('b'); f.textContent = term.formula; l2.appendChild(f);
  if (term.inputs) { var i = doc.createElement('span'); i.className = 'tdef-in'; i.textContent = ' \u00b7 ' + term.inputs; l2.appendChild(i); }
  body.appendChild(l1); body.appendChild(l2);
  var links = doc.createElement('div'); links.className = 'tdef-links';
  if (term.card && doc.getElementById(term.card)) {
    var a = doc.createElement('a'); a.href = '#' + term.card; a.className = 'tdef-card'; a.textContent = cardLabel(term.card); links.appendChild(a);
  }
  if (term.calc && doc.getElementById(term.calc)) {
    var k = doc.createElement('a'); k.href = '#calc/' + term.calc; k.className = 'tdef-calc'; k.textContent = calcTitle(term.calc) + ' \u2192'; links.appendChild(k);
  }
  row.appendChild(name); row.appendChild(body); row.appendChild(links);
  return row;
}

function regexesFor(concepts){
  var out = [];
  concepts.forEach(function(c){
    var r = termRegex(c.t, c.acr, c.proper); r.syn = false; out.push(r);
    synRegexes(c).forEach(function(x){ var rr = termRegex(x.t, x.acr); rr.syn = true; out.push(rr); });
  });
  return out;
}

function curView(){ return doc.body.classList.contains('view-calc') ? 'calc' : 'guide'; }
function inView(it){ return it.view === curView(); }

function clearSearch(restore){
  clearMarks();
  var om = doc.querySelector('.smore'); if (om) om.remove();
  var od = doc.querySelector('.tdef'); if (od) od.remove();
  doc.querySelectorAll('.sweaker').forEach(function(el){ el.classList.remove('sweaker'); });
  items.forEach(function(it){
    setHidden(it.el, false);
    var tag = it.el.querySelector('.synhit'); if (tag) tag.remove();
    it.el.style.order = '';
  });
  doc.querySelectorAll('.module, .newrow, .fsheet, .intro, #cview .tabgrp').forEach(function(el){ setHidden(el, false); });
  doc.querySelectorAll('#gview .gcard > .sfoot, #gview .gcard > .tsnip').forEach(function(el){ el.remove(); });
  lists.forEach(function(L){ L.data.forEach(function(d){ setHidden(d.el, false); }); setHidden(L.sec, false);
    L.sec.querySelectorAll('.gv-mod, .gv-dl, .gv-grid').forEach(function(x){ setHidden(x, false); }); });
  var de = doc.getElementById('defempty'); if (de) de.hidden = true;
  doc.body.classList.remove('searching');
  countEl.textContent = ''; clearBtn.hidden = true; resultEl.hidden = true; resultEl.textContent = '';
  if (active && restore !== false) {
    if (savedAnchor) {
      var now = savedAnchor.el.getBoundingClientRect().top;
      window.scrollTo({ top: window.scrollY + now - savedAnchor.top, behavior: 'instant' });
    } else if (savedScroll != null) window.scrollTo({ top: savedScroll, behavior: 'instant' });
  }
  active = false;
}
var savedScroll = null, savedAnchor = null;

function rank(concepts, view){
  var res = [];
  items.forEach(function(it){
    if (it.view !== view) return;
    var r = concepts.length ? evaluate(concepts, it.text, it.title, it.el.id, it) : null;
    if (r) res.push({it: it, r: r});
  });
  var term = definedTerm(concepts);
  if (term) {
    var pins = [view === 'calc' ? term.calc : term.card].concat(term.also || []).filter(Boolean);
    pins.forEach(function(pin, k){
      var hit = res.filter(function(x){ return x.it.el.id === pin; })[0];
      if (!hit) items.forEach(function(it){ if (it.view === view && it.el.id === pin) res.push(hit = {it: it, r: {tier: 0, hits: 0, syn: []}}); });
      if (hit) hit.r.tier = -9 + k;
    });
  }
  res.sort(function(a, b){ return a.r.tier - b.r.tier || b.r.hits - a.r.hits || a.it.order - b.it.order; });
  return res;
}

function runSearch(){
  var q = input.value;
  if (!q.trim()) { clearSearch(true); return; }
  if (!active) {
    savedScroll = window.scrollY;
    savedAnchor = null;
    var navBottom = doc.querySelector('.topnav').getBoundingClientRect().bottom, bestA = Infinity;
    cards.forEach(function(c){
      if (!c.getClientRects().length) return;
      var r = c.getBoundingClientRect();
      if (r.bottom <= navBottom) return;
      var d = Math.abs(r.top - navBottom);
      if (d < bestA) { bestA = d; savedAnchor = {el: c, top: r.top}; }
    });
  }
  active = true;
  clearMarks();
  var concepts = parseQuery(q), view = curView();
  var res = rank(concepts, view), shown = {};
  res.forEach(function(x){ shown[x.it.el.id] = true; });
  items.forEach(function(it){
    var tag = it.el.querySelector('.synhit'); if (tag) tag.remove();
    it.el.querySelectorAll(':scope > .sfoot, :scope > .tsnip').forEach(function(el){ el.remove(); });
    it.el.style.order = '';
    setHidden(it.el, inView(it) && !shown[it.el.id]);
  });
  res.forEach(function(x, i){
    var el = x.it.el;
    el.style.order = String(i + 1);
    var syn = null;
    if (x.r.syn.length) { syn = doc.createElement('span'); syn.className = 'synhit'; syn.textContent = 'matched: ' + x.r.syn.slice(0, 3).join(', '); }
    if (x.it.view === 'calc') { if (syn) { var d = doc.createElement('div'); d.className = 'synhit'; d.textContent = syn.textContent; el.appendChild(d); } return; }
    var sn = snippetFor(el.id, concepts);
    if (sn) {
      var p = doc.createElement('p'); p.className = 'tsnip' + (sn.f ? ' tsnip-f' : ''); p.textContent = sn.t;
      el.insertBefore(p, el.querySelector('.tsum'));
    }
    var foot = doc.createElement('div'), mod = doc.createElement('span'), cf = calcFor(el);
    foot.className = 'sfoot'; mod.className = 'sm'; mod.textContent = 'M' + (x.it.mod ? x.it.mod.getAttribute('data-mod') : '');
    foot.appendChild(mod);
    if (syn) foot.appendChild(syn);
    if (cf) { var a = doc.createElement('a'); a.className = 'cchip'; a.href = cf.href; a.title = cf.title; a.textContent = 'Open calculator \u2192'; foot.appendChild(a); }
    el.insertBefore(foot, el.querySelector('.cbase'));
  });
  doc.querySelectorAll('.newrow').forEach(function(nr){
    setHidden(nr, !nr.querySelector('.gcard:not([hidden])'));
  });
  doc.querySelectorAll('.module').forEach(function(m){
    if ((view === 'calc') !== !!m.closest('#cview')) return;
    setHidden(m, !m.querySelector((view === 'calc' ? '.ccard' : '.gcard') + ':not([hidden])'));
  });
  if (view === 'calc') {
    doc.querySelectorAll('#cview .tabgrp').forEach(function(g){ setHidden(g, !g.querySelector('.ccard:not([hidden])')); });
  }
  doc.querySelectorAll('.fsheet, .intro').forEach(function(el){ setHidden(el, true); });

  var rx = regexesFor(concepts);
  lists.forEach(function(L){
    var n = 0;
    L.data.forEach(function(d){ var ok = !!evaluate(concepts, d.text, ''); setHidden(d.el, !ok); if (ok) n++; });
    L.n = n;
    setHidden(L.sec, n === 0);
    L.sec.querySelectorAll('.gv-grid, .gv-dl').forEach(function(g){
      var any = [].slice.call(g.children).some(function(ch){ return !ch.hasAttribute('hidden') && (ch.classList.contains('gv-f') || ch.classList.contains('gv-d')); });
      setHidden(g, !any);
      var h = g.previousElementSibling; if (h && h.classList.contains('gv-mod')) setHidden(h, !any);
    });
    if (n) L.data.forEach(function(d){ if (!d.el.hasAttribute('hidden')) highlightIn(textNodes(d.el), rx); });
  });

  res.forEach(function(x){ highlightIn(textNodes(x.it.el).filter(function(n){ return !(n.parentElement && n.parentElement.closest('.synhit, .sfoot')); }), rx); });
  moreControl(res, view);
  doc.body.classList.add('searching');
  countEl.textContent = res.length + (res.length === 1 ? ' card' : ' cards');
  clearBtn.hidden = false;
  var counts = {guide: view === 'guide' ? res.length : rank(concepts, 'guide').length, calc: view === 'calc' ? res.length : rank(concepts, 'calc').length, formulas: lists[0].n, defs: lists[1].n};
  pills(counts, view);
  var old = doc.querySelector('.tdef'); if (old) old.remove();
  var term = definedTerm(concepts);
  if (term) resultEl.appendChild(definitionRow(term));
}
var TOP_MIN = 6;
function topCount(res){
  if (res.length <= TOP_MIN + 2) return res.length;
  var k = 0;
  while (k < res.length && res[k].r.tier === res[0].r.tier) k++;
  return Math.min(res.length, Math.max(k, TOP_MIN));
}
function moreControl(res, view){
  var old = doc.querySelector('.smore'); if (old) old.remove();
  doc.querySelectorAll('.sweaker').forEach(function(el){ el.classList.remove('sweaker'); });
  var k = topCount(res);
  if (k >= res.length) return;
  var host = res[0].it.el.parentElement;
  var btn = doc.createElement('button'); btn.type = 'button'; btn.className = 'smore';
  var n = res.length - k;
  btn.textContent = 'More results (' + n + ')';
  btn.setAttribute('aria-expanded', 'false');
  btn.style.order = String(res.length + 2);
  var weak = res.slice(k).map(function(x){ return x.it.el; });
  weak.forEach(function(el){ setHidden(el, true); el.classList.add('sweaker'); });
  btn.addEventListener('click', function(){
    var open = btn.getAttribute('aria-expanded') === 'true';
    weak.forEach(function(el){ setHidden(el, open); });
    btn.setAttribute('aria-expanded', String(!open));
    btn.textContent = open ? 'More results (' + n + ')' : 'Fewer results';
  });
  host.appendChild(btn);
}

var BUCKETS = [['guide', 'Guide cards', 'guide', null], ['calc', 'Calculators', 'calc', null], ['formulas', 'Formulas', 'guide', 'formulas'], ['defs', 'Definitions', 'guide', 'defs']];
function pills(counts, view){
  resultEl.textContent = '';
  var bar = doc.createElement('div'); bar.className = 'spills'; bar.setAttribute('role', 'group'); bar.setAttribute('aria-label', 'Matches by type');
  BUCKETS.forEach(function(b){
    var btn = doc.createElement('button'), n = counts[b[0]];
    btn.type = 'button'; btn.className = 'spill'; btn.setAttribute('data-bucket', b[0]);
    btn.textContent = b[1] + ' (' + n + ')';
    btn.disabled = n === 0;
    if (b[0] === view) btn.setAttribute('aria-current', 'true');
    btn.addEventListener('click', function(){ if (window.GuideViews) GuideViews.reveal(b[2], b[3]); });
    bar.appendChild(btn);
  });
  if (!counts.guide && !counts.calc && !counts.formulas && !counts.defs) {
    var none = doc.createElement('span'); none.className = 'snone'; none.textContent = 'No matches for \u201c' + input.value.trim() + '\u201d'; bar.appendChild(none);
  }
  resultEl.appendChild(bar);
  resultEl.hidden = false;
}

function focusSearch(){
  var y = window.scrollY, done = false;
  function fix(){
    if (done) return;
    done = true; window.removeEventListener('scroll', fix);
    if (!active && Math.abs(window.scrollY - y) > 2) window.scrollTo({ top: y, behavior: 'instant' });
  }
  window.addEventListener('scroll', fix);
  setTimeout(function(){ done = true; window.removeEventListener('scroll', fix); }, 300);
  input.focus({ preventScroll: true });
}
input.addEventListener('input', function(){ clearTimeout(timer); timer = setTimeout(runSearch, 120); });
input.addEventListener('keydown', function(e){
  if (e.key === 'Escape') { e.preventDefault(); input.value = ''; clearSearch(true); input.blur(); box.classList.remove('sopen'); openBtn.setAttribute('aria-expanded', 'false'); }
  if (e.key === 'Enter') { e.preventDefault(); clearTimeout(timer); runSearch(); input.blur(); }
});
clearBtn.addEventListener('click', function(){ input.value = ''; clearSearch(true); input.focus({ preventScroll: true }); });
openBtn.addEventListener('click', function(){
  var open = !box.classList.contains('sopen');
  box.classList.toggle('sopen', open); openBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  if (open) focusSearch();
});
doc.addEventListener('keydown', function(e){
  var t = e.target, typing = t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable);
  if ((e.key === 'k' || e.key === 'K') && (e.metaKey || e.ctrlKey)) { e.preventDefault(); box.classList.add('sopen'); focusSearch(); input.select(); return; }
  if (e.key === '/' && !typing && !e.metaKey && !e.ctrlKey && !e.altKey) { e.preventDefault(); box.classList.add('sopen'); focusSearch(); }
});
window.GuideSearch = {run: function(q){ input.value = q; runSearch(); }, clear: function(){ input.value = ''; clearSearch(true); }, reset: function(){ input.value = ''; clearSearch(false); },
  results: function(){ return items.filter(function(it){ return inView(it) && !it.el.hasAttribute('hidden'); }).sort(function(a, b){ return (+a.el.style.order || 0) - (+b.el.style.order || 0); }).map(function(it){ return {id: it.el.id, title: it.title.replace(/\s+/g, ' ').trim(), syn: (it.el.querySelector('.synhit') || {}).textContent || null}; }); }};
})();
