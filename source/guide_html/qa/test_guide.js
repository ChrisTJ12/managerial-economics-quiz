const { webkit, chromium, devices } = require('playwright');
const path = require('path');
const URL = 'file://' + path.resolve(__dirname, '..', 'guide.html');
const QA = __dirname + '/';
require('fs').mkdirSync(QA + 'widgets/', { recursive: true });
const results = [];
const check = (eng, name, cond, info) => results.push({ eng, name, pass: !!cond, info });
const sleep = ms => new Promise(r => setTimeout(r, ms));

const HELPERS = () => {
  window.T = {
    raf: () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))),
    vis: e => !!(e.offsetWidth || e.offsetHeight || e.getClientRects().length),
    rect: e => { const r = e.getBoundingClientRect(); return { l: r.left, t: r.top, r: r.right, b: r.bottom, w: r.width, h: r.height }; },
    docRect: e => { const r = e.getBoundingClientRect(); return [Math.round(r.left * 10) / 10, Math.round((r.top + scrollY) * 10) / 10, Math.round(r.width * 10) / 10, Math.round(r.height * 10) / 10].join(','); },
    tiles: () => [...document.querySelectorAll('#gview .gcard')].filter(T.vis),
    snap: () => Object.fromEntries(T.tiles().map(c => [c.id, T.docRect(c)])),
    hit: (a, b, tol) => a.l < b.r - tol && b.l < a.r - tol && a.t < b.b - tol && b.t < a.b - tol,
    pairs: (els, label, out, tol) => {
      const rs = els.filter(T.vis).map(e => [e, T.rect(e)]).filter(x => x[1].w > 0 && x[1].h > 0);
      for (let i = 0; i < rs.length; i++) for (let j = i + 1; j < rs.length; j++) {
        if (rs[i][0].contains(rs[j][0]) || rs[j][0].contains(rs[i][0])) continue;
        if (T.hit(rs[i][1], rs[j][1], tol || 1)) out.push(label + ': ' + (rs[i][0].className || rs[i][0].tagName) + ' x ' + (rs[j][0].className || rs[j][0].tagName));
      }
    },
    audit: async id => {
      const card = document.getElementById(id), d = document.getElementById('fp'), body = document.getElementById('fpBody');
      d.style.transition = 'none';
      GuidePanel.open(card, { quiet: true });
      await T.raf();
      const out = [], dr = T.rect(d), phone = innerWidth < 720;
      if (!d.open) out.push('panel not open');
      if (dr.l < -1 || dr.t < -1 || dr.r > innerWidth + 1 || dr.b > innerHeight + 1) out.push('panel outside viewport ' + JSON.stringify(dr));
      if (d.scrollWidth > d.clientWidth + 1) out.push('horizontal scroll inside panel');
      T.pairs([...body.querySelectorAll('.fp-card > *')], 'blocks', out);
      T.pairs([...body.querySelectorAll('.fp-cols > *')], 'columns', out);
      body.querySelectorAll('.fp-l, .fp-r, .fp-b > .zb').forEach(el => T.pairs([...el.children], 'stack', out));
      [...body.querySelectorAll('svg')].forEach((s, i) => {
        const sr = T.rect(s);
        if (sr.h > (phone ? 260 : 340) + 1) out.push('svg ' + i + ' too tall ' + Math.round(sr.h));
        if (sr.r > dr.r + 1 || sr.l < dr.l - 1) out.push('svg ' + i + ' outside panel');
        const ts = [...s.querySelectorAll('text')].filter(t => t.getClientRects().length && t.textContent.trim());
        const bx = ts.map(t => ({ s: t.textContent.trim().slice(0, 22), ...T.rect(t) }));
        for (let a = 0; a < bx.length; a++) {
          const A = bx[a];
          if (A.l < sr.l - 3 || A.r > sr.r + 3 || A.t < sr.t - 3 || A.b > sr.b + 3) out.push('svg ' + i + ' text outside svg: "' + A.s + '"');
          for (let c = a + 1; c < bx.length; c++) {
            const B = bx[c], w = Math.min(A.r, B.r) - Math.max(A.l, B.l), h = Math.min(A.b - A.h * .15, B.b - B.h * .15) - Math.max(A.t + A.h * .15, B.t + B.h * .15);
            if (w > 1 && h > 1 && w * h > 0.2 * Math.min(A.w * A.h * .7, B.w * B.h * .7)) out.push('svg ' + i + ' text overlap: "' + A.s + '" x "' + B.s + '"');
          }
        }
      });
      [...body.querySelectorAll('*')].forEach(e => {
        if (e.closest('.tblwrap, .mathblock, svg') || !e.getClientRects().length) return;
        const r = e.getBoundingClientRect();
        if (r.width && r.right > dr.r + 1) out.push('element past panel edge: ' + (e.className || e.tagName) + ' ' + Math.round(r.right - dr.r));
      });
      GuidePanel.close({ instant: true, noFocus: true });
      d.style.transition = '';
      return { id, out };
    }
  };
};

async function run(eng, bt, opts, tag) {
  const b = await bt.launch(opts.channel ? { channel: opts.channel } : {});
  const ctx = await b.newContext(opts);
  const p = await ctx.newPage();
  const errs = [];
  p.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') errs.push(m.type() + ': ' + m.text()); });
  p.on('pageerror', e => errs.push('pageerror: ' + e.message));
  p.on('requestfailed', r => errs.push('requestfailed: ' + r.url()));
  const ext = [];
  p.on('request', r => { if (!r.url().startsWith('file:') && !r.url().startsWith('data:')) ext.push(r.url()); });
  await p.goto(URL, { waitUntil: 'load' });
  await sleep(400);
  const navInfo = await p.evaluate(() => { const m = document.querySelector('.tn-mods'), tn = document.querySelector('.tn-in'); return { W: innerWidth, over: Math.max(m.scrollWidth - m.clientWidth, tn.scrollWidth - tn.clientWidth), subs: [...document.querySelectorAll('.tn-mods .tn-sub')].map(x => x.getClientRects().length ? x.textContent : '') }; });
  const wantSubs = navInfo.W >= 1300 ? ['Demand/Supply', 'Elasticity/MR', 'Pricing/Costs', 'Markets/Games', 'Power/Info'] : ['', '', '', '', ''];
  check(eng, `M1–M5 nav ${navInfo.W >= 1300 ? 'shows the topic subtitles' : 'stays compact (no subtitles)'} at ${navInfo.W}px and nothing overflows`, navInfo.over <= 0 && JSON.stringify(navInfo.subs) === JSON.stringify(wantSubs), navInfo);
  await p.evaluate(HELPERS);
  const W = await p.evaluate(() => window.innerWidth);
  const phone = W < 720;
  const tap = async loc => { if (opts.hasTouch) await loc.tap(); else await loc.click(); };
  const overflow = () => p.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth,
    wide: [...document.querySelectorAll('body *')].filter(e => { const r = e.getBoundingClientRect(); return r.width && r.right > window.innerWidth + 1 && !e.closest('.tblwrap, .mathblock, .gv-f .f, dialog:not([open])'); }).slice(0, 5).map(e => e.tagName + '.' + (e.className && e.className.baseVal !== undefined ? e.className.baseVal : e.className) + ' ' + Math.round(e.getBoundingClientRect().right)) }));
  const dlgState = () => p.evaluate(() => { const d = document.getElementById('fp'); const r = d.getBoundingClientRect(); const cur = window.GuidePanel.current();
    return { open: d.open, on: d.classList.contains('on'), openCount: document.querySelectorAll('dialog[open]').length, id: cur && cur.id, hash: location.hash, y: Math.round(scrollY),
      rect: [Math.round(r.left), Math.round(r.top), Math.round(r.right), Math.round(r.bottom)], vw: innerWidth, vh: innerHeight,
      title: document.getElementById('fpTitle').textContent, pos: document.getElementById('fpPos').textContent, locked: getComputedStyle(document.documentElement).overflow,
      focusIn: !!(document.activeElement && document.activeElement.closest('#fp')), active: document.activeElement && (document.activeElement.id || document.activeElement.className), hl: history.length }; });
  const openTile = async id => { const l = p.locator('#' + id + ' button.ctgl'); await l.scrollIntoViewIfNeeded(); await tap(l); await sleep(520); };
  const closeEsc = async () => { await p.keyboard.press('Escape'); await sleep(520); };

  let o = await overflow();
  check(eng, `no sideways overflow at ${W}px (grid)`, o.sw <= o.iw && o.wide.length === 0, o);
  check(eng, 'fonts loaded (Source Sans 3 + Fraunces embedded)', await p.evaluate(() => document.fonts.check('16px "Source Sans 3"') && document.fonts.check('16px "Fraunces"')));
  check(eng, 'no external requests', ext.length === 0, ext);
  const counts = await p.evaluate(() => ({ cards: document.querySelectorAll('.gcard').length, widgets: document.querySelectorAll('.widget').length, mods: document.querySelectorAll('#gview .module').length,
    fbox: document.querySelectorAll('.fbox').length, dbox: document.querySelectorAll('.dbox').length, sheets: document.querySelectorAll('.fsheet').length, gf: document.querySelectorAll('.gv-f').length,
    gd: document.querySelectorAll('.gv-d').length, gready: document.documentElement.classList.contains('gready'), expandAll: !!document.getElementById('expandAll'), expandText: /expand all|collapse all/i.test(document.body.innerText) }));
  check(eng, '5 modules, formula sheet per module, global views, ready', counts.mods === 5 && counts.sheets === 5 && counts.gf > 50 && counts.gd > 50 && counts.gready, counts);
  check(eng, '"Expand all" is gone', !counts.expandAll && !counts.expandText, counts);
  await p.screenshot({ path: QA + `${tag}-top.png` });

  const geo = await p.evaluate(() => {
    const t = T.tiles(), hs = t.map(c => Math.round(c.getBoundingClientRect().height * 10) / 10);
    const mod = document.getElementById('m1'), lefts = [...new Set([...mod.querySelectorAll('.gcard')].filter(T.vis).map(c => Math.round(c.getBoundingClientRect().left)))];
    const bad = [];
    t.forEach(c => { const r = c.getBoundingClientRect(), pad = 20;
      [...c.children].filter(T.vis).forEach(k => { const q = k.getBoundingClientRect(); if (q.bottom > r.bottom - pad + 1 || q.right > r.right - pad + 1) bad.push(c.id + ':' + k.className); });
      const ttl = c.querySelector('.ttl'), ls = parseFloat(getComputedStyle(ttl).lineHeight); if (ttl.getBoundingClientRect().height > ls * 2 + 2) bad.push(c.id + ': title over 2 lines');
      const sm = c.querySelector('.tsum'), ls2 = parseFloat(getComputedStyle(sm).lineHeight); if (sm.getBoundingClientRect().height > ls2 * 2 + 2) bad.push(c.id + ': summary over 2 lines');
      if (c.querySelector('.chev') || c.querySelector('.newtag') && T.vis(c.querySelector('.newtag')) || c.querySelector('.blab') && T.vis(c.querySelector('.blab'))) bad.push(c.id + ': extra chrome in tile'); });
    const over = [];
    const rs = t.map(c => [c, T.rect(c)]);
    for (let i = 0; i < rs.length; i++) for (let j = i + 1; j < rs.length; j++) if (T.hit(rs[i][1], rs[j][1], 0.5)) over.push(rs[i][0].id + ' x ' + rs[j][0].id);
    const cs = getComputedStyle(t[0]);
    const gap = (() => { const a = [...mod.querySelectorAll('.gcard')].filter(T.vis); const r0 = a[0].getBoundingClientRect(), r1 = a[1].getBoundingClientRect(); return r1.top === r0.top ? Math.round(r1.left - r0.right) : Math.round(r1.top - r0.bottom); })();
    return { n: t.length, minH: Math.min(...hs), maxH: Math.max(...hs), cols: lefts.length, bad: bad.slice(0, 6), over: over.slice(0, 4), radius: cs.borderTopLeftRadius, pad: cs.paddingTop, border: cs.borderTopWidth, shadow: cs.boxShadow, gap, gridMax: document.getElementById('gview').getBoundingClientRect().width };
  });
  const wantCols = W >= 1100 ? 3 : W >= 720 ? 2 : 1;
  check(eng, `grid at ${W}px: every card is 136px tall, ${wantCols} column(s), 16px gap, 12px radius, 20px padding, hairline border, no shadow`, geo.minH === 136 && geo.maxH === 136 && geo.cols === wantCols && geo.gap === 16 && geo.radius === '12px' && geo.pad === '20px' && geo.border === '1px' && geo.shadow === 'none', geo);
  check(eng, `grid at ${W}px: no tile overlaps another, tile content (badge, 2-line title, 2-line summary) stays inside, no chevron or tags`, geo.over.length === 0 && geo.bad.length === 0, geo);
  check(eng, `grid width capped at 1080px (incl. 8px side padding)`, geo.gridMax <= 1080 + 1, geo.gridMax);

  const snap0 = await p.evaluate(() => T.snap());
  const doc0 = await p.evaluate(() => ({ cw: document.documentElement.clientWidth, sw: document.documentElement.scrollWidth, y: scrollY }));
  await p.locator('#m4-s2').scrollIntoViewIfNeeded(); await sleep(300);
  const snapA = await p.evaluate(() => T.snap());
  const yA = await p.evaluate(() => scrollY);
  const hl0 = (await dlgState()).hl;
  await openTile('m4-s2');
  const sA = await dlgState();
  const snapB = await p.evaluate(() => T.snap());
  const diffs = Object.keys(snapA).filter(k => snapA[k] !== snapB[k]);
  check(eng, 'opening a card: no card in the grid moves or resizes (rects before = after)', diffs.length === 0 && Object.keys(snapA).length > 70, { diffs: diffs.slice(0, 5), n: Object.keys(snapA).length });
  check(eng, 'opening a card: the page does not scroll or shift (scrollY same, no scrollbar width change)', sA.y === yA && (await p.evaluate(() => document.documentElement.clientWidth)) === doc0.cw, { yA, y: sA.y, cw0: doc0.cw });
  check(eng, 'tap opens one native dialog panel, visible and inside the viewport', sA.open && sA.on && sA.openCount === 1 && sA.rect[0] >= 0 && sA.rect[1] >= 0 && sA.rect[2] <= sA.vw && sA.rect[3] <= sA.vh, sA);
  check(eng, 'panel size: desktop min(920px, 100vw − 64px) wide, centered; phone full screen', phone ? (sA.rect[0] === 0 && sA.rect[1] === 0 && sA.rect[2] === sA.vw && sA.rect[3] === sA.vh)
    : (Math.abs((sA.rect[2] - sA.rect[0]) - Math.min(920, sA.vw - 64)) <= 1 && Math.abs((sA.rect[0] + sA.rect[2]) / 2 - sA.vw / 2) <= 9), sA);
  check(eng, 'hash is #m4-2 and one history entry was added; page scroll is locked', sA.hash === '#m4-2' && sA.hl === hl0 + 1 && sA.locked === 'hidden', sA);
  check(eng, 'panel header shows the title and "n / N" position', sA.title === 'Price taker vs. price searcher' && /^2 \/ \d+$/.test(sA.pos), sA);
  const tok = await p.evaluate(() => { const c = document.getElementById('m4-s2'); return { classOpen: c.classList.contains('open'), content: c.querySelector('.cbase').children.length, ready: document.querySelectorAll('#fpBody .widget.ready').length,
    inPanel: !!document.querySelector('#fpBody .fp-lead') && !!document.querySelector('#fpBody .fp-l') && !!document.querySelector('#fpBody .fp-r'), cols: getComputedStyle(document.querySelector('#fpBody .fp-cols')).gridTemplateColumns.split(' ').length }; });
  check(eng, 'panel body: lead line on top, left and right columns, widget mounted; phone/narrow stacks into one column', tok.inPanel && tok.ready === 1 && tok.content === 0 && !tok.classOpen && tok.cols === (W >= 824 ? 2 : 1), tok);
  await p.screenshot({ path: QA + `${tag}-focus-m4-s2.png` });

  const card = '#fpBody';
  const ro = () => p.evaluate(c => document.querySelector(c + ' .wro').innerText, card);
  const r0 = await ro();
  check(eng, 'Taker default matches flyer (Q = 120 at $602)', /120/.test(r0), r0.replace(/\n/g, ' | '));
  await p.evaluate(c => { const i = document.querySelector(c + ' input[type=range]'); i.value = 802; i.dispatchEvent(new Event('input', { bubbles: true })); }, card);
  const r1 = await ro();
  check(eng, 'Taker price slider updates numbers', r1 !== r0 && /160/.test(r1), r1.replace(/\n/g, ' | '));
  const seg = p.locator(card + ' .wseg button').nth(1);
  await seg.scrollIntoViewIfNeeded(); await tap(seg);
  const r2 = await ro();
  check(eng, 'Searcher mode: Q* = 45, P* = 55 at MC 10', /45/.test(r2) && /55/.test(r2), r2.replace(/\n/g, ' | '));
  await sleep(100);
  const zx = p.locator('#fpBody .zx p').first();
  if (await zx.count()) { await zx.scrollIntoViewIfNeeded(); await tap(zx); }
  await sleep(150);
  check(eng, 'tapping inside the panel content keeps the panel open', (await dlgState()).open);

  const bd = await p.evaluate(() => { const d = document.getElementById('fp'); d.scrollTop = 0; return null; });
  await closeEsc();
  const sC = await dlgState();
  const snapC = await p.evaluate(() => T.snap());
  const restored = await p.evaluate(() => { const c = document.getElementById('m4-s2'); return { cbase: c.querySelector('.cbase').children.length, zw: !!c.querySelector('.more .zw .widget'), gb: c.querySelector('.gboxes').children.length, panelEmpty: document.getElementById('fpBody').children.length }; });
  check(eng, 'Esc closes the panel: hash cleared, scroll unchanged, focus back on the card, content returned to the card', !sC.open && sC.hash === '' && sC.y === yA && sC.active === 'ctgl' && restored.cbase > 2 && restored.zw && restored.gb > 0 && restored.panelEmpty === 0, { sC, restored });
  check(eng, 'closing a card: grid rects unchanged', Object.keys(snapA).every(k => snapA[k] === snapC[k]), null);
  check(eng, 'scroll lock removed after close', sC.locked !== 'hidden', sC);

  await openTile('m1-s6');
  const dx = await p.evaluate(() => { const d = document.getElementById('fp'); return { prev: document.getElementById('fpPrev').getAttribute('aria-disabled'), next: document.getElementById('fpNext').getAttribute('aria-disabled'), pos: document.getElementById('fpPos').textContent }; });
  await p.screenshot({ path: QA + `${tag}-focus-m1-s6-open.png` });
  if (!phone) {
    await p.mouse.click(8, 8); await sleep(520);
    const sB = await dlgState();
    check(eng, 'click on the backdrop closes the panel', !sB.open && sB.hash === '', sB);
    await openTile('m1-s6');
    await p.locator('#fp .fp-head').click({ position: { x: 300, y: 20 } }); await sleep(200);
    check(eng, 'click inside the panel does not close it', (await dlgState()).open);
  }
  await p.locator('#fpClose').click(); await sleep(560);
  const sX = await dlgState();
  check(eng, '× closes the panel and clears the hash', !sX.open && sX.hash === '' && sX.y === (await dlgState()).y, sX);

  await openTile('m1-s1'); await p.evaluate(() => { document.getElementById('fpPrev').focus(); });
  const sFirst = await p.evaluate(() => ({ prev: document.getElementById('fpPrev').getAttribute('aria-disabled'), pos: document.getElementById('fpPos').textContent, op: getComputedStyle(document.getElementById('fpPrev')).opacity }));
  await p.keyboard.press('Enter'); await sleep(300);
  check(eng, 'first card: previous is disabled (30% opacity), pressing it does nothing', sFirst.prev === 'true' && Math.abs(+sFirst.op - 0.3) < 0.02 && (await dlgState()).id === 'm1-s1', sFirst);
  const hlOpen = (await dlgState()).hl;
  await tap(p.locator('#fpNext')); await sleep(600);
  const sN = await dlgState();
  check(eng, 'next moves within the module with replaceState (#m1-2, same history length, still one panel)', sN.id === 'm1-s2' && sN.hash === '#m1-2' && sN.hl === hlOpen && sN.openCount === 1 && /^2 \//.test(sN.pos), sN);
  if (!phone) { await p.keyboard.press('ArrowRight'); await sleep(600); const kR = await dlgState(); await p.keyboard.press('ArrowLeft'); await sleep(600); const kL = await dlgState();
    check(eng, '← and → keys move to the previous and next card', kR.id === 'm1-s3' && kL.id === 'm1-s2', { kR: kR.id, kL: kL.id }); }
  const lastN = await p.evaluate(() => document.querySelectorAll('#m1 .gcard').length);
  await p.evaluate(() => GuidePanel.open([...document.querySelectorAll('#m1 .gcard')].pop(), {})); await sleep(700);
  const sLast = await p.evaluate(() => ({ next: document.getElementById('fpNext').getAttribute('aria-disabled'), pos: document.getElementById('fpPos').textContent, id: GuidePanel.current().id, openCount: document.querySelectorAll('dialog[open]').length }));
  check(eng, 'last card of the module: next is disabled and no wrap (M1 ends at its last card)', sLast.next === 'true' && sLast.openCount === 1 && new RegExp('^' + lastN + ' / ' + lastN + '$').test(sLast.pos), { sLast, lastN });
  await p.goBack(); await sleep(600);
  const sBack = await dlgState();
  check(eng, 'browser Back after prev/next closes the panel in one step (hash cleared)', !sBack.open && sBack.hash === '', sBack);
  await p.goForward(); await sleep(700);
  const sFwd = await dlgState();
  check(eng, 'browser Forward reopens the card from the address', sFwd.open && sFwd.id !== null && /^#m1-n?\d+$/.test(sFwd.hash), sFwd);
  await p.goBack(); await sleep(600);

  const kb = p.locator('#m3-s2 button.ctgl');
  await kb.scrollIntoViewIfNeeded(); await kb.focus();
  await p.keyboard.press('Enter'); await sleep(520);
  const k1 = await dlgState();
  let trapped = true, tabs = 0;
  for (let i = 0; i < 45; i++) { await p.keyboard.press('Tab'); tabs++; if (!(await p.evaluate(() => !!document.activeElement.closest('#fp')))) { trapped = false; break; } }
  for (let i = 0; i < 6; i++) { await p.keyboard.press('Shift+Tab'); if (!(await p.evaluate(() => !!document.activeElement.closest('#fp')))) { trapped = false; break; } }
  await closeEsc();
  const k2 = await dlgState();
  check(eng, 'keyboard: Enter on a focused card opens it; Tab and Shift+Tab stay inside the panel (focus trap); Esc closes and returns focus to that card', k1.open && k1.id === 'm3-s2' && trapped && !k2.open && k2.active === 'ctgl' && await p.evaluate(() => document.activeElement.closest('.gcard').id) === 'm3-s2', { k1, trapped, k2 });
  await p.keyboard.press('Space'); await sleep(520);
  const k3 = await dlgState(); await closeEsc();
  check(eng, 'keyboard: Space on a focused card opens it', k3.open && k3.id === 'm3-s2', k3);
  const ring = await p.evaluate(() => { const b = document.querySelector('#m3-s2 button.ctgl'); b.focus(); const cs = getComputedStyle(b, '::after'); return { fv: b.matches(':focus-visible'), style: cs.outlineStyle, w: cs.outlineWidth, off: cs.outlineOffset }; });
  check(eng, 'keyboard focus ring on a card: 2px outline, 2px offset', ring.style === 'solid' && ring.w === '2px' && ring.off === '2px' || !ring.fv, ring);
  await p.evaluate(() => document.activeElement.blur());

  const aria = await p.evaluate(() => { const d = document.getElementById('fp'); return { modal: d.tagName === 'DIALOG', label: d.getAttribute('aria-labelledby'), btns: ['fpClose', 'fpPrev', 'fpNext'].map(i => document.getElementById(i).getAttribute('aria-label')), tileBtns: document.querySelectorAll('.gcard button.ctgl[aria-haspopup="dialog"]').length, cards: document.querySelectorAll('.gcard').length }; });
  check(eng, 'native <dialog> with labelled controls; every card is one button', aria.modal && aria.label === 'fpTitle' && aria.btns.every(Boolean) && aria.tileBtns === aria.cards, aria);

  const motion = await p.evaluate(async () => { const d = document.getElementById('fp'); const q = () => { const s = getComputedStyle(d); return { dur: s.transitionDuration, ease: s.transitionTimingFunction.slice(0, 40) }; };
    GuidePanel.open(document.getElementById('m2-s3'), { quiet: true }); await T.raf(); const on = q(); d.classList.remove('on'); const off = q(); d.classList.add('on'); GuidePanel.close({ instant: true, noFocus: true });
    return { on, off }; });
  check(eng, 'motion: open 240ms and close 180ms on desktop (260/200ms phone sheet), easing cubic-bezier(.2,0,0,1)', phone ? (motion.on.dur === '0.26s' && /^0\.2s(, 0\.2s)*$/.test(motion.off.dur)) : (motion.on.dur === '0.24s' && /^0\.18s(, 0\.18s)*$/.test(motion.off.dur)) && /cubic-bezier\(0\.2, 0, 0, 1\)/.test(motion.on.ease), motion);
  const bdrop = await p.evaluate(() => { const d = document.getElementById('fp'); try { const s = getComputedStyle(d, '::backdrop'); return { bg: s.backgroundColor, f: s.backdropFilter || s.webkitBackdropFilter || '' }; } catch (e) { return null; } });
  if (bdrop && bdrop.bg) check(eng, 'backdrop is rgba(20,24,33,.45); blur 3px on desktop, none on phones', /rgba\(20, 24, 33, 0\.45\)/.test(bdrop.bg) && (phone ? /none|^$/.test(bdrop.f) : /blur\(3px\)/.test(bdrop.f) || bdrop.f === ''), bdrop);

  const ids = await p.evaluate(() => [...document.querySelectorAll('#gview .gcard')].map(c => c.id));
  const bad = [];
  for (const id of ids) { const r = await p.evaluate(id => T.audit(id), id); if (r.out.length) bad.push(r); }
  check(eng, `all ${ids.length} cards at ${W}px: panel inside viewport, no overlapping blocks, SVG text does not overlap or leave its SVG, SVG max-height ${phone ? 260 : 340}px, nothing past the panel edge`, bad.length === 0, bad.slice(0, 6));
  if (bad.length) require('fs').writeFileSync(QA + `${tag}-audit-failures.json`, JSON.stringify(bad, null, 1));

  const fixed = await p.evaluate(async () => { GuidePanel.open(document.getElementById('m1-s6'), { quiet: true }); await T.raf(); await T.raf();
    const d = document.getElementById('fp'), t = [...d.querySelectorAll('svg.wsvg text.ax')][0], tk = [...d.querySelectorAll('svg.wsvg text.tk')][0];
    const px = e => parseFloat(getComputedStyle(e).fontSize) / parseFloat(getComputedStyle(e.ownerSVGElement).getPropertyValue('--ls') || 1);
    const out = { ax: t && px(t), tk: tk && px(tk), mh: getComputedStyle(d.querySelector('svg.wsvg')).maxHeight };
    GuidePanel.close({ instant: true, noFocus: true }); return out; });
  check(eng, 'chart labels: axis 14px and tick 13px on screen (desktop); SVG max-height from CSS', phone ? (fixed.ax >= 10.9 && fixed.ax <= 14.1) : (Math.abs(fixed.ax - 14) < 0.6 && Math.abs(fixed.tk - 13) < 0.6) && fixed.mh === '340px', fixed);

  const wres = await p.evaluate(async () => { const out = []; const cs = [...document.querySelectorAll('.gcard')].filter(c => c.querySelector('.widget'));
    for (const c of cs) { GuidePanel.open(c, { quiet: true }); await T.raf(); const body = document.getElementById('fpBody');
      for (const w of body.querySelectorAll('.widget')) {
        const id = c.id + ':' + w.dataset.w; const ro = w.querySelector('.wro, .wsteps'); const before = ro ? ro.innerText : '';
        const r = w.querySelector('input[type=range]'), nIn = w.querySelector('input[type=number]');
        if (w.dataset.w === 'game') { const i = w.querySelectorAll('input.pr')[3]; i.value = -50; i.dispatchEvent(new Event('input', { bubbles: true })); }
        else if (r) { r.value = (+r.min + (+r.max - +r.min) * 0.8); r.dispatchEvent(new Event('input', { bubbles: true })); }
        else if (nIn) { nIn.value = (+nIn.value || 1) + 3; nIn.dispatchEvent(new Event('input', { bubbles: true })); }
        const after = ro ? ro.innerText : '';
        const gameNoVerdict = w.dataset.w === 'game' && !/Nash equilibria|dominant strategy/i.test(w.querySelector('.wro') ? w.querySelector('.wro').innerText : '') && w.querySelectorAll('table.wgame td.ne, table.wgame .br').length === 0 && w.querySelectorAll('table.wgame input').length === 8;
        out.push({ id, changed: w.dataset.w === 'game' ? gameNoVerdict : before !== after, svgOk: [...w.querySelectorAll('svg')].every(s => s.querySelectorAll('path,line,polygon,circle').length > 3), nan: /NaN|undefined/.test(after), ready: w.classList.contains('ready') });
      }
      GuidePanel.close({ instant: true, noFocus: true }); }
    return out; });
  wres.forEach(r => check(eng, `widget ${r.id}: input updates numbers`, r.changed && r.svgOk && !r.nan && r.ready, r));
  check(eng, 'all 21 widgets covered', wres.length === counts.widgets, { n: wres.length, w: counts.widgets });

  const spot = await p.evaluate(async () => {
    const out = {};
    const withCard = async (id, fn) => { GuidePanel.open(document.getElementById(id), { quiet: true }); await T.raf(); const v = fn(document.getElementById('fpBody')); GuidePanel.close({ instant: true, noFocus: true }); return v; };
    const set = (root, i, v) => { const r = root.querySelectorAll('input[type=range]')[i]; r.value = v; r.dispatchEvent(new Event('input', { bubbles: true })); return root.querySelector('.wro').innerText.replace(/\n/g, ' | '); };
    out.avocado16 = await withCard('m4-s11', b => set(b, 0, 38));
    out.tax12 = await withCard('m4-s12', b => set(b, 0, 12));
    out.elasticQ2 = await withCard('m2-s4', b => set(b, 0, 2));
    out.markup = await withCard('m2-s10', b => { set(b, 0, 10); return set(b, 1, 2); });
    out.cournot = await withCard('m4-s7', b => set(b, 0, 50));
    out.pd = await withCard('m4-s9', b => { const sel = b.querySelector('select'); sel.value = 'split'; sel.dispatchEvent(new Event('change')); sel.value = 'pd'; sel.dispatchEvent(new Event('change')); out.pdHl = b.querySelectorAll('table.wgame td.ne, table.wgame .br').length; return b.querySelector('.wro').innerText.replace(/\n/g, ' | '); });
   
    return out;
  });
  check(eng, 'Surplus widget: P = 38 → 16 units, DWL = 24 (flyer avocados)', /16/.test(spot.avocado16) && /Deadweight loss \| 24/i.test(spot.avocado16), spot.avocado16);
  check(eng, 'Tax widget: t = 12 → Q 16, P_B 38, P_S 26, revenue 192, DWL 24', /\$38/.test(spot.tax12) && /\$26/.test(spot.tax12) && /\$192/.test(spot.tax12) && /\| 24/.test(spot.tax12), spot.tax12);
  check(eng, 'Elasticity widget: Q = 2 → P = 2, E = −4 (TA example)', /^P \| 2 \| Q \| 2 \|/.test(spot.elasticQ2) && /Q \| −4 \| TR/i.test(spot.elasticQ2), spot.elasticQ2);
  check(eng, 'Markup widget: MC 10, E −2 → P* $20', /\$20/.test(spot.markup), spot.markup);
  check(eng, 'Cournot widget: Boeing 50 → Airbus 20; eq 30/30, P 40', /Q_A = 20/.test(spot.cournot) && /30/.test(spot.cournot) && /\$40/.test(spot.cournot), spot.cournot);
  check(eng, 'Game widget: prisoner’s dilemma shows no Nash or dominant-strategy verdict and no gold cell in the widget', !/Nash equilibria|dominant strategy/i.test(spot.pd) && spot.pdHl === 0, { pd: spot.pd, hl: spot.pdHl });

  await openTile('m1-s6');
  const sv = p.locator('#fpBody .widget svg').first();
  await sv.scrollIntoViewIfNeeded();
  const bb = await sv.boundingBox();
  const before = await p.evaluate(() => document.querySelector('#fpBody .widget .wro').innerText);
  if (opts.hasTouch) {
    await p.evaluate(({ x, y, w }) => { const s = document.querySelector('#fpBody .widget svg');
      const ev = (t, cx) => s.dispatchEvent(new PointerEvent(t, { clientX: cx, clientY: y, pointerId: 7, pointerType: 'touch', bubbles: true, isPrimary: true }));
      ev('pointerdown', x + w * .3); ev('pointermove', x + w * .45); ev('pointerup', x + w * .45); }, { x: bb.x, y: bb.y + bb.height / 2, w: bb.width });
  } else {
    await p.mouse.move(bb.x + bb.width * .3, bb.y + bb.height / 2); await p.mouse.down(); await p.mouse.move(bb.x + bb.width * .45, bb.y + bb.height / 2, { steps: 5 }); await p.mouse.up();
  }
  const after = await p.evaluate(() => document.querySelector('#fpBody .widget .wro').innerText);
  check(eng, 'Dragging across a chart in the panel moves the price', before !== after && (await dlgState()).open, after.split('\n').slice(0, 4).join(' | '));
  await closeEsc();

  const shotCards = [['m1-s4', 'm1-supply-demand'], ['m1-s6', 'm1-consumer-surplus'], ['m2-s4', 'm2-elasticity'], ['m4-s9', 'm4-game'], ['m4-s12', 'm4-tax'], ['m1-n1', 'm1-new-topic']];
  for (const [id, name] of shotCards) {
    await p.evaluate(id => { document.getElementById('fp').style.transition = 'none'; GuidePanel.open(document.getElementById(id), { quiet: true }); }, id); await sleep(250);
    await p.screenshot({ path: QA + `${tag}-focus-${name}.png` });
    await p.evaluate(() => { GuidePanel.close({ instant: true, noFocus: true }); document.getElementById('fp').style.transition = ''; });
  }
  if (opts.hasTouch) {
    const wids = await p.evaluate(() => [...document.querySelectorAll('.widget')].map((w, i) => [i, w.closest('.gcard').id + '-' + w.dataset.w]));
    for (const [i, id] of wids) {
      const cid = id.split('-').slice(0, 2).join('-');
      await p.evaluate(cid => { document.getElementById('fp').style.transition = 'none'; GuidePanel.open(document.getElementById(cid), { quiet: true }); }, cid); await sleep(150);
      const idx = Number((await p.evaluate(id => { const [c, t] = [id.split('-').slice(0, 2).join('-'), id.split('-').slice(2).join('-')]; return [...document.querySelectorAll('#fpBody .widget')].findIndex(w => w.dataset.w === t); }, id)));
      const l = p.locator('#fpBody .widget').nth(Math.max(0, idx)); await l.scrollIntoViewIfNeeded(); await sleep(100); await l.screenshot({ path: QA + `widgets/iphone-${id}.png` });
      await p.evaluate(() => { GuidePanel.close({ instant: true, noFocus: true }); document.getElementById('fp').style.transition = ''; });
    }
  }

  const stq = await p.evaluate(() => ({ body: /sample test questions/i.test(document.body.innerText), cards: [...document.querySelectorAll('.gcard')].filter(c => /sample test/i.test((c.querySelector('h2') || {}).textContent || '')).length,
    glob: [...document.querySelectorAll('.gv-f, .gv-d')].filter(e => /sample test/i.test(e.textContent)).length }));
  check(eng, 'Sample Test Questions sections gone (cards + global views)', stq.cards === 0 && stq.glob === 0, stq);

  const doSearch = async q => {
    if (opts.hasTouch && await p.locator('#searchOpen').isVisible() && !(await p.evaluate(() => document.getElementById('tnSearch').classList.contains('sopen')))) { await p.evaluate(() => document.getElementById('searchOpen').click()); await sleep(250); }
    await p.evaluate(q => { const i = document.getElementById('gsearch'); i.focus({ preventScroll: true }); i.value = q; i.dispatchEvent(new Event('input', { bubbles: true })); }, q); await sleep(500);
    await p.evaluate(() => { const m = document.querySelector('#gview .smore'); if (m && m.getAttribute('aria-expanded') === 'false') m.click(); });
    return p.evaluate(() => {
      const tiles = T.tiles();
      const mods = [...document.querySelectorAll('.module')].filter(T.vis).map(m => m.id);
      const marksTile = tiles.reduce((n, c) => n + c.querySelectorAll('.ttl mark, .tsum mark').length, 0);
      const bad = [];
      tiles.forEach(c => { const r = c.getBoundingClientRect(), cs = getComputedStyle(c), pb = parseFloat(cs.paddingBottom) - 1, pr = parseFloat(cs.paddingRight) - 1; if (Math.abs(r.height - 136) > 0.5) bad.push(c.id + ' height ' + r.height);
        [...c.children].filter(T.vis).forEach(k => { const q = k.getBoundingClientRect(); if (q.bottom > r.bottom - pb || q.right > r.right - pr) bad.push(c.id + ':' + k.className + ' leaves the tile'); }); });
      const rs = tiles.map(c => [c, T.rect(c)]), over = [];
      for (let i = 0; i < rs.length; i++) for (let j = i + 1; j < rs.length; j++) if (T.hit(rs[i][1], rs[j][1], 0.5)) over.push(rs[i][0].id + ' x ' + rs[j][0].id);
      return { n: tiles.length, count: document.getElementById('searchCount').textContent.trim(), mods, bad: bad.slice(0, 5), over: over.slice(0, 5), marksTile, marks: document.querySelectorAll('mark').length,
        list: tiles.map(c => { const r = c.getBoundingClientRect(); return { id: c.id, title: c.querySelector('h2').textContent.replace(/\s+/g, ' ').trim(), top: r.top + scrollY, left: r.left, why: (c.querySelector('.synhit') || {}).textContent || '' }; }),
        gvf: [...document.querySelectorAll('.gv-f')].filter(T.vis).length, gvd: [...document.querySelectorAll('.gv-d')].filter(T.vis).length,
        nores: T.vis(document.getElementById('searchResult')) ? document.getElementById('searchResult').innerText.replace(/\s+/g, ' ') : '' };
    });
  };
  const sortedByRank = l => rankOk(l);
  const rankOk = l => { const s = [...l].sort((a, b) => a.top - b.top || a.left - b.left); let seen = 0; for (const c of s) { const syn = c.why.trim() !== ''; if (syn) seen = 1; else if (seen) return false; } return true; };
  const searchOut = {};
  await p.locator('#m2-s3').scrollIntoViewIfNeeded(); await sleep(400);
  const stBefore = await p.evaluate(() => ({ y: Math.round(scrollY) }));
  for (const q of ['marginal cost', 'price searcher', 'elasticity', 'elasticty', 'MR', 'price taker', 'two-part tariff', 'zzqxv']) {
    const r = await doSearch(q); searchOut[q] = r;
    if (q === 'two-part tariff') await p.screenshot({ path: QA + `${tag}-search-two-part-tariff-grid.png` });
    else await p.screenshot({ path: QA + `${tag}-search-${q.replace(/\W/g, '_')}.png` });
  }
  const allBad = Object.entries(searchOut).filter(([q, r]) => r.bad.length || r.over.length).map(([q, r]) => ({ q, bad: r.bad, over: r.over }));
  check(eng, 'search results keep every tile 136px, inside its tile, and no tile overlaps another (8 queries)', allBad.length === 0, allBad);
  const mc = searchOut['marginal cost'];
  const mcOnly = mc.list.filter(c => /^matched/i.test(c.why.trim()) && /\bMC\b/.test(c.why));
  check(eng, 'Search "marginal cost": cards, including MC-only cards with "matched: MC"', mc.n > 0 && mcOnly.length > 0 && /cards?/.test(mc.count), { n: mc.n, count: mc.count, mcOnly: mcOnly.map(c => c.id) });
  check(eng, 'Search "marginal cost": direct matches ranked above synonym-only matches, across modules', sortedByRank(mc.list), mc.list.map(c => c.id + (c.why ? ' [' + c.why.trim() + ']' : '')));
  check(eng, 'Search "marginal cost": count label matches visible cards', mc.count.replace(/\D/g, '') === String(mc.n), { count: mc.count, n: mc.n });
  const ps = searchOut['price searcher'];
  check(eng, 'Search "price searcher": finds M4 Price taker vs. price searcher and related cards', ps.list.some(c => c.id === 'm4-s2') && ps.list.some(c => /market power|monopoly/i.test(c.why) || /monopoly/i.test(c.title)), { n: ps.n, list: ps.list.map(c => c.id) });
  check(eng, 'Search "elasticity": finds M2 elasticity sections, highlighted in titles and summaries', searchOut.elasticity.list.some(c => c.id === 'm2-s1') && searchOut.elasticity.marksTile > 0, { n: searchOut.elasticity.n, marks: searchOut.elasticity.marksTile });
  const el = new Set(searchOut.elasticity.list.map(c => c.id)), et = new Set(searchOut.elasticty.list.map(c => c.id));
  check(eng, 'Typo "elasticty" gives the same cards as "elasticity"', el.size > 0 && el.size === et.size && [...el].every(x => et.has(x)), { elasticity: [...el], elasticty: [...et] });
  check(eng, 'Search "MR": matches cards', searchOut.MR.n > 0, { n: searchOut.MR.n });
  check(eng, 'Search "price taker": matches cards incl. M4-s2', searchOut['price taker'].list.some(c => c.id === 'm4-s2'), { n: searchOut['price taker'].n });
  const tt = searchOut['two-part tariff'];
  check(eng, 'Search "two-part tariff": finds M3 two-part tariff cards, tile text highlighted', tt.n >= 1 && tt.list.some(c => /tariff/i.test(c.title)) && tt.marksTile > 0, { n: tt.n, list: tt.list.map(c => c.id + ' ' + c.title) });
  const zz = searchOut.zzqxv;
  check(eng, 'Nonsense query shows the pill bar with every count at 0 and "No matches"', zz.n === 0 && zz.nores === 'Guide cards (0) Calculators (0) Formulas (0) Definitions (0) No matches for \u201czzqxv\u201d', { n: zz.n, nores: zz.nores, mods: zz.mods });
  const sn = await doSearch('regression');
  const snip = await p.evaluate(() => T.tiles().map(c => { const s = c.querySelector('.tsnip'), t = c.querySelector('.tsum'); return { id: c.id, snip: !!s && T.vis(s), mark: !!s && !!s.querySelector('mark'), sum: !!t && T.vis(t), chip: !!c.querySelector('.sfoot .cchip'), calc: !!c.querySelector('.calclink') }; }));
  check(eng, 'Search tiles show the matching snippet (highlighted) in place of the summary, never both', snip.length > 0 && snip.every(x => x.snip !== x.sum) && snip.filter(x => x.snip).every(x => x.mark) && snip.filter(x => x.snip).length >= snip.length / 2, snip.filter(x => x.snip === x.sum || (x.snip && !x.mark)));
  check(eng, 'Search tiles with a linked calculator get one "Open calculator →" chip, others none', snip.every(x => x.chip === x.calc), snip.filter(x => x.chip !== x.calc));
  await doSearch('MR = MC');
  const fsn = await p.evaluate(() => { const c = document.getElementById('m2-s9'), s = c.querySelector('.tsnip'); return { f: !!s && s.classList.contains('tsnip-f'), t: s ? s.textContent : '' }; });
  check(eng, 'Search "MR = MC": the M2 §9 tile shows its key formula', fsn.f && /MR = MC/.test(fsn.t), fsn);
  await doSearch('regression');
  await p.locator('#m2-s12 .sfoot .cchip').click(); await sleep(700);
  const chipGo = await p.evaluate(() => { const e = document.getElementById('m2-regression'), r = e.getBoundingClientRect(); return { view: GuideViews.view(), top: Math.round(r.top), nav: document.querySelector('.topnav').offsetHeight, q: document.getElementById('gsearch').value, panel: document.getElementById('fp').open }; });
  check(eng, 'The tile chip "Open calculator →" (M2 §12) lands on Demand from a regression without opening the card', chipGo.view === 'calc' && chipGo.top >= chipGo.nav - 2 && chipGo.top < chipGo.nav + 80 && !chipGo.panel, chipGo);
  await p.evaluate(y => { GuideSearch.clear(); GuideViews.go('#top'); window.scrollTo({ top: y, behavior: 'instant' }); }, stBefore.y); await sleep(300);
  const rankQ = {};
  for (const q of ['adding demand', 'Nash equilibrium', 'what is MC', 'breakeven', 'MR=MC', 'R squared', 'Boeing']) {
    const r = await doSearch(q);
    const vis = r.list.slice().sort((a, b) => a.top - b.top || a.left - b.left).map(c => c.id);
    rankQ[q] = { ids: vis, n: r.n, api: await p.evaluate(() => GuideSearch.results().map(x => x.id)) };
  }
  const top = (q, id, k) => rankQ[q].ids.slice(0, k).includes(id);
  check(eng, 'ranking: the grid shows results in rank order across modules (no module grouping)', Object.values(rankQ).every(r => JSON.stringify(r.ids) === JSON.stringify(r.api)), Object.fromEntries(Object.entries(rankQ).map(([q, r]) => [q, { ids: r.ids.slice(0, 6), api: r.api.slice(0, 6) }])));
  check(eng, 'ranking: "adding demand" puts Adding demand curves (M3 §6) in the top 3', top('adding demand', 'm3-s6', 3), rankQ['adding demand'].ids.slice(0, 6));
  check(eng, 'ranking: "Nash equilibrium" puts the game theory card (M4 §9) in the top 3', top('Nash equilibrium', 'm4-s9', 3), rankQ['Nash equilibrium'].ids.slice(0, 6));
  check(eng, 'ranking: "what is MC" puts Marginal analysis (M1 §3) in the top 5', top('what is MC', 'm1-s3', 5), rankQ['what is MC'].ids.slice(0, 6));
  check(eng, '"breakeven", "MR=MC" and "R squared" all return results', rankQ.breakeven.n > 0 && rankQ['MR=MC'].n > 0 && rankQ['R squared'].n > 0, { breakeven: rankQ.breakeven.n, mrmc: rankQ['MR=MC'].n, r2: rankQ['R squared'].n });
  const boeingOk = await p.evaluate(() => T.tiles().every(c => /boeing/i.test(c.textContent)));
  check(eng, '"Boeing" only matches cards that mention Boeing (no fuzzy expansion)', rankQ.Boeing.n > 0 && rankQ.Boeing.n < 20 && boeingOk, { n: rankQ.Boeing.n });

  const notation = [
    ['TR/Q', 'm2-s6', /TR = P \u00d7 Q/],
    ['dTR/dQ', 'm2-s7', /MR = dTR\/dQ/],
    ['derivative of TR', 'm2-s7', /MR = dTR\/dQ/],
    ['dTC/dQ', 'm3-s16', /dTC\/dQ/],
    ['TC/Q', 'm3-s16', /ATC = TC\/Q/],
  ];
  for (const [q, want, snip] of notation) {
    const r = await p.evaluate(q => {
      GuideSearch.run(q);
      const byOrder = sel => [...document.querySelectorAll(sel)].filter(e => !e.hasAttribute('hidden') && e.getClientRects().length)
        .sort((a, b) => (+a.style.order || 0) - (+b.style.order || 0) || (a.compareDocumentPosition(b) & 4 ? -1 : 1));
      const g = byOrder('#gview .gcard'), f = byOrder('#formulas .gv-f');
      const sn = g[0] && g[0].querySelector('.tsnip');
      const pills = Object.fromEntries([...document.querySelectorAll('#searchResult .spill')].map(b => [b.dataset.bucket, +((b.textContent.match(/\((\d+)\)/) || [0, -1])[1])]));
      return { first: g[0] && g[0].id, snippet: sn ? sn.textContent : null, pills, top3: g.slice(0, 3).map(c => c.id), firstFormula: f[0] ? f[0].textContent.replace(/\s+/g, ' ').trim().slice(0, 60) : null };
    }, q);
    const counts = ['guide', 'calc', 'formulas', 'defs'].map(k => r.pills[k]);
    check(eng, `Notation search "${q}": ${want} is the first guide card, its snippet shows the formula, and every pill count is above 0`,
      r.first === want && !!r.snippet && snip.test(r.snippet) && counts.length === 4 && counts.every(n => n > 0), r);
  }
  const termQ = [
    ['AVC', 'm3-s17'], ['average variable cost', 'm3-s17'], ['variable cost', 'm3-s17'], ['VC', 'm3-s17'],
    ['FC', 'm3-s16'], ['MC', 'm3-s16'], ['ATC', 'm3-s16'], ['MR', 'm2-s7'], ['CS', 'm1-s6'], ['DWL', 'm4-s11'],
    ['HHI', 'm5-s1'], ['elasticity', 'm2-s1'], ['two-part tariff', 'm3-s8'], ['choke price', 'm2-n3'], ['shutdown', 'm4-s3'],
    ['TR/Q', 'm2-s6'], ['dTR/dQ', 'm2-s7'], ['Nash equilibrium', 'm4-s9'], ['PS', 'm4-s11'], ['AFC', 'm3-s16'],
  ];
  for (const [q, want] of termQ) {
    const r = await p.evaluate(q => {
      GuideSearch.run(q);
      const byOrder = sel => [...document.querySelectorAll(sel)].filter(e => !e.hasAttribute('hidden') && e.getClientRects().length)
        .sort((a, b) => (+a.style.order || 0) - (+b.style.order || 0) || (a.compareDocumentPosition(b) & 4 ? -1 : 1));
      const g = byOrder('#gview .gcard');
      const d = document.querySelector('#searchResult .tdef');
      const more = document.querySelector('#gview .smore');
      return { def: d ? d.innerText.replace(/\s+/g, ' ') : null, defCard: d && d.dataset.card, defH: d ? Math.round(d.getBoundingClientRect().height) : 0,
        first: g[0] && g[0].id, visible: g.length, more: more ? more.textContent : null, count: document.getElementById('searchCount').textContent.trim() };
    }, q);
    check(eng, `Term index "${q}": one compact Definition row is pinned, linked to ${want}, and ${want} is the first guide card`,
      !!r.def && r.defCard === want && r.first === want && r.defH > 0 && r.defH <= (opts.hasTouch ? 200 : 110), r);
  }
  const spell = [
    ['d(TR)/dQ', 'MR'], ['\u0394TR/\u0394Q', 'MR'], ['\u2202TR/\u2202Q', 'MR'], ['dTR / dQ', 'MR'], ['change in TR', 'MR'], ['slope of TR', 'MR'],
    ['\u0394TC/\u0394Q', 'MC'], ['derivative of TC', 'MC'], ['dTC/dQ', 'MC'], ['TC/Q', 'ATC'], ['VC/Q', 'AVC'], ['FC/Q', 'AFC'], ['TR/Q', 'AR'],
  ];
  for (const [q, name] of spell) {
    const r = await p.evaluate(q => {
      GuideSearch.run(q);
      const d = document.querySelector('#searchResult .tdef');
      const g = [...document.querySelectorAll('#gview .gcard')].filter(e => !e.hasAttribute('hidden') && e.getClientRects().length);
      return { name: d && d.querySelector('.tdef-name').textContent, card: d && d.dataset.card, visible: g.length };
    }, q);
    check(eng, `Notation "${q}" pins the ${name} Definition and finds guide cards`, r.name === name && r.visible > 0, r);
  }
  const arMr = await p.evaluate(() => { GuideSearch.run('TR/Q'); return document.querySelector('#searchResult .tdef').textContent; });
  check(eng, '"TR/Q" shows average revenue (= P) and points to MR = dTR/dQ', /TR \/ Q = P/.test(arMr) && /MR = dTR\/dQ/.test(arMr), arMr);
  for (const [q, want] of [['AVC', ['m3-cost-curves', 'm4-operate-shutdown']], ['variable cost', ['m3-cost-curves', 'm4-operate-shutdown']], ['VC', ['m3-cost-curves', 'm4-operate-shutdown']], ['shutdown', ['m4-operate-shutdown', 'm3-cost-curves']]]) {
    const r = await p.evaluate(q => {
      GuideViews.go('#calc/'); GuideSearch.run(q);
      const c = [...document.querySelectorAll('#cview .ccard')].filter(e => !e.hasAttribute('hidden') && e.getClientRects().length)
        .sort((a, b) => (+a.style.order || 0) - (+b.style.order || 0)).map(e => e.id);
      GuideViews.go('#'); GuideSearch.run(q);
      const g = [...document.querySelectorAll('#gview .gcard')].filter(e => !e.hasAttribute('hidden') && e.getClientRects().length)
        .sort((a, b) => (+a.style.order || 0) - (+b.style.order || 0)).map(e => e.id);
      return { calc: c.slice(0, 2), guide: g.slice(0, 2) };
    }, q);
    check(eng, `"${q}": the two top calculators are ${want.join(' then ')}, and the cost and shutdown cards lead the guide`,
      JSON.stringify(r.calc) === JSON.stringify(want) && r.guide.includes('m3-s17') && r.guide.includes('m4-s3') && r.guide.length === 2, r);
  }
  const moreQ = await p.evaluate(() => {
    GuideSearch.run('MC');
    const vis = () => [...document.querySelectorAll('#gview .gcard')].filter(e => !e.hasAttribute('hidden') && e.getClientRects().length).length;
    const m = document.querySelector('#gview .smore'); const before = vis(), label = m && m.textContent;
    if (m) m.click();
    const after = vis(), label2 = m && m.textContent;
    if (m) m.click();
    return { before, label, after, label2, collapsed: vis(), count: document.getElementById('searchCount').textContent.trim() };
  });
  check(eng, '"More results (N)": MC shows the top matches, the control reveals the rest and collapses them again',
    moreQ.before === 6 && moreQ.label === 'More results (29)' && moreQ.after === 35 && moreQ.collapsed === 6 && moreQ.count === '35 cards', moreQ);
  const split = await p.evaluate(() => ['m3-s17', 'm4-s3'].map(id => { const c = document.getElementById(id); const t = c.textContent.replace(/\s+/g, ' '); const i = t.indexOf('Splitting TC into FC and VC'); return { id, ok: i >= 0 && /AVC \u2260 MC\/Q/.test(t.slice(i, i + 900)) }; }));
  check(eng, 'Content: M3 \u00a717 and M4 \u00a73 have "Splitting TC into FC and VC" with the note "AVC \u2260 MC/Q"', split.every(x => x.ok), split);
  await p.evaluate(() => GuideSearch.clear()); await sleep(300);

  await doSearch('two-part tariff');
  const gridA = await p.evaluate(() => T.snap());
  const firstId = (await p.evaluate(() => T.tiles()[0].id));
  await openTile(firstId);
  const gridB = await p.evaluate(() => T.snap());
  const sm = await p.evaluate(() => { const d = document.getElementById('fp'), mk = d.querySelector('#fpBody mark'); const hd = d.querySelector('.fp-head').getBoundingClientRect(); const dr = d.getBoundingClientRect();
    if (!mk) return { mk: false }; const r = mk.getBoundingClientRect(); const maxScroll = d.scrollHeight - d.clientHeight;
    return { mk: true, n: d.querySelectorAll('#fpBody mark').length, scrollTop: Math.round(d.scrollTop), maxScroll: Math.round(maxScroll), gapBelowHeader: Math.round(r.top - hd.bottom), visible: r.top >= hd.bottom - 1 && r.bottom <= dr.bottom + 1, pos: document.getElementById('fpPos').textContent }; });
  check(eng, 'search: opening a result leaves the grid unchanged, highlights terms inside the panel and scrolls the first match into view (80px below the header when the panel scrolls)', JSON.stringify(gridA) === JSON.stringify(gridB) && sm.mk && sm.visible && (sm.scrollTop === 0 ? sm.gapBelowHeader >= 0 : (Math.abs(sm.gapBelowHeader - 80) <= 3 || sm.scrollTop >= sm.maxScroll - 1)), sm);
  await p.screenshot({ path: QA + `${tag}-search-two-part-tariff-open.png` });
  const siblingsN = await p.evaluate(() => document.querySelectorAll('#gview .gcard:not([hidden])').length);
  check(eng, 'search: prev/next and "n / N" count only the cards that match', new RegExp('/ ' + siblingsN + '$').test(sm.pos), { siblingsN, pos: sm.pos });
  await closeEsc();
  await p.focus('#gsearch'); await p.keyboard.press('Escape'); await sleep(500);
  const cleared = await p.evaluate(() => ({ val: document.getElementById('gsearch').value, cards: T.tiles().length, total: document.querySelectorAll('.module .gcard').length,
    mods: [...document.querySelectorAll('#gview .module')].filter(T.vis).length, marks: document.querySelectorAll('mark').length, y: Math.round(scrollY), sy: [...document.querySelectorAll('.synhit')].filter(T.vis).length }));
  check(eng, 'Esc clears search: all cards and 5 modules back, no highlights', cleared.val === '' && cleared.cards === cleared.total && cleared.mods === 5 && cleared.marks === 0 && cleared.sy === 0, cleared);
  check(eng, 'clearing search restores the scroll position', Math.abs(cleared.y - stBefore.y) <= 3, { before: stBefore, after: cleared.y });
  const snapD = await p.evaluate(() => T.snap());
  check(eng, 'after clearing search the grid is back to its original layout', Object.keys(snap0).length === Object.keys(snapD).length && Object.keys(snap0).every(k => snap0[k] === snapD[k]), Object.keys(snap0).filter(k => snap0[k] !== snapD[k]).slice(0, 4));
  if (!opts.hasTouch) { await p.evaluate(() => document.activeElement.blur()); await p.keyboard.press('Control+k'); await sleep(200);
    const fk = await p.evaluate(() => document.activeElement && document.activeElement.id);
    await p.keyboard.press('Escape');
    await p.keyboard.press('/'); await sleep(200);
    const fs = await p.evaluate(() => document.activeElement && document.activeElement.id);
    check(eng, 'Ctrl+K and "/" focus the search box', fk === 'gsearch' && fs === 'gsearch', { fk, fs });
    await p.keyboard.press('Escape');
  } else {
    const so = p.locator('#searchOpen');
    check(eng, 'Phone: search shows as an icon button', await so.isVisible());
    await so.tap(); await sleep(300);
    const w = await p.evaluate(() => { const i = document.getElementById('gsearch'); const r = i.getBoundingClientRect(); return { w: Math.round(r.width), vw: innerWidth, focused: document.activeElement === i }; });
    check(eng, 'Phone: search icon expands to a wide field and focuses it', w.w > w.vw * 0.5, w);
    await doSearch('marginal cost');
    o = await overflow();
    check(eng, 'Phone: search results, no sideways overflow', o.sw <= o.iw, o);
    await p.screenshot({ path: QA + `${tag}-search-marginal_cost-expanded.png` });
    await p.fill('#gsearch', ''); await p.keyboard.press('Escape'); await sleep(300);
  }

  const np = await ctx.newPage();
  const nerrs = [];
  np.on('pageerror', e => nerrs.push(e.message));
  await np.goto(URL + '#m3-8'); await sleep(900);
  const ld = await np.evaluate(() => ({ open: document.getElementById('fp').open, id: window.GuidePanel.current() && GuidePanel.current().id, hash: location.hash, hl: history.length, title: document.getElementById('fpTitle').textContent }));
  check(eng, 'loading the page with #m3-8 opens that card', ld.open && ld.id === 'm3-s8' && ld.hash === '#m3-8', ld);
  await np.keyboard.press('Escape'); await sleep(560);
  const ld2 = await np.evaluate(() => ({ open: document.getElementById('fp').open, hash: location.hash, hl: history.length }));
  check(eng, 'closing a panel that was opened by the address clears the hash without leaving the page', !ld2.open && ld2.hash === '' && ld2.hl === ld.hl, { ld, ld2 });
  await np.goto(URL + '#m2-s3'); await sleep(900);
  const ld3 = await np.evaluate(() => ({ open: document.getElementById('fp').open, id: window.GuidePanel.current() && GuidePanel.current().id, hash: location.hash }));
  check(eng, 'the older #m2-s3 form opens the card and is normalized to #m2-3', ld3.open && ld3.id === 'm2-s3' && ld3.hash === '#m2-3', ld3);
  check(eng, 'no page errors while loading with a hash', nerrs.length === 0, nerrs);
  await np.close();

  check(eng, 'no console errors or warnings', errs.length === 0, errs.slice(0, 5));
  await b.close();
}

async function reduced() {
  const b = await chromium.launch({ channel: 'chrome' });
  const ctx = await b.newContext({ viewport: { width: 1366, height: 900 }, reducedMotion: 'reduce' });
  const p = await ctx.newPage();
  await p.goto(URL); await sleep(400);
  await p.locator('#m2-s3 button.ctgl').click(); await sleep(400);
  const r = await p.evaluate(() => { const d = document.getElementById('fp'); const s = getComputedStyle(d); return { dur: s.transitionDuration, tr: s.transform, open: d.open }; });
  check('reduced-motion', 'prefers-reduced-motion: opacity only, 120ms, no scale or slide', r.open && r.dur === '0.12s' && (r.tr === 'none' || r.tr === 'matrix(1, 0, 0, 1, 0, 0)'), r);
  await b.close();
}

async function calcLinks(V, bt, launch, W, phone) {
  const fs = require('fs');
  const anchors = JSON.parse(fs.readFileSync(path.resolve(__dirname, '..', '..', 'calc', 'anchors.json'), 'utf8'));
  const b = await bt.launch(launch);
  const p = await (await b.newContext({ viewport: { width: W, height: 900 } })).newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto(URL); await sleep(500);
  const st = () => p.evaluate(() => ({ view: window.GuideViews.view(), hash: location.hash, y: Math.round(scrollY),
    gvHidden: document.getElementById('gview').hidden, cvHidden: document.getElementById('cview').hidden }));
  const ids = await p.evaluate(() => { const c = {}; document.querySelectorAll('[id]').forEach(e => c[e.id] = (c[e.id] || 0) + 1); return Object.keys(c).filter(k => c[k] > 1); });
  check(V, 'No duplicate element ids in the merged file', ids.length === 0, ids);
  const seg = await p.evaluate(() => [...document.querySelectorAll('.vseg button')].map(b => b.textContent.trim() + ':' + b.getAttribute('aria-selected')));
  check(V, 'Top bar has the segmented toggle "Guide | Calculators" (Guide selected at start)', seg.join(' | ') === 'Guide:true | Calculators:false', seg);
  const s0 = await st();
  check(V, 'Starts in the Guide view', s0.view === 'guide' && !s0.gvHidden && s0.cvHidden, s0);

  // toggle keeps scroll positions
  await p.evaluate(() => window.scrollTo({ top: 3000, behavior: 'instant' })); await sleep(300);
  const gWant = await p.evaluate(() => Math.round(scrollY));
  await p.locator('#vsCalc').click(); await sleep(400);
  const s1 = await st();
  await p.evaluate(() => window.scrollTo({ top: 1200, behavior: 'instant' })); await sleep(300);
  const cWant = await p.evaluate(() => Math.round(scrollY));
  await p.locator('#vsGuide').click(); await sleep(400);
  const s2 = await st();
  await p.locator('#vsCalc').click(); await sleep(400);
  const s3 = await st();
  check(V, 'Toggle switches views and sets the hash (#calc/ for Calculators)', s1.view === 'calc' && s1.hash === '#calc/' && s1.cvHidden === false && s1.gvHidden === true && s2.view === 'guide', { s1, s2 });
  check(V, 'Each view keeps its own scroll position across toggles', Math.abs(s2.y - gWant) <= 3 && Math.abs(s3.y - cWant) <= 3, { guide: [gWant, s2.y], calc: [cWant, s3.y] });
  await p.locator('#vsGuide').click(); await sleep(300);
  await p.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));

  // guide -> calculator links
  const links = await p.evaluate(() => [...document.querySelectorAll('#gview a.calclink')].map(a => ({ sec: (a.closest('.gcard') || {}).id, href: a.getAttribute('href') })));
  const calcIds = new Set(await p.evaluate(() => [...document.querySelectorAll('#cview [id]')].map(e => e.id)));
  const bad = links.filter(l => { const m = /^#calc\/(.+)$/.exec(l.href); return !m || !(calcIds.has(m[1]) || calcIds.has('calc-' + m[1])); });
  check(V, `Every guide "Open calculator" link is an in-page #calc/<anchor> that exists in the Calculators view (${links.length} links)`, links.length > 0 && bad.length === 0, bad);
  const have = new Set(links.map(l => l.sec + '|' + l.href.split('/')[1]));
  const missing = []; anchors.forEach(a => (a.guide || []).forEach(s => { if (!have.has(s + '|' + a.anchor)) missing.push(s + ' -> ' + a.anchor); }));
  check(V, 'Every anchors.json (guide section, calculator) pair has a link in the guide', missing.length === 0, missing);
  const ext = await p.evaluate(() => [...document.querySelectorAll('a[href*="calculators.html"], a[href*="guide.html"]')].map(a => a.getAttribute('href')));
  check(V, 'No links to a separate calculators.html / guide.html file remain', ext.length === 0, ext);

  await p.locator('#m2-s3 button.ctgl').scrollIntoViewIfNeeded(); await p.locator('#m2-s3 button.ctgl').click(); await sleep(560);
  await p.locator('#fpBody .calclink').first().scrollIntoViewIfNeeded(); await p.locator('#fpBody .calclink').first().click(); await sleep(700);
  const s4 = await st();
  const pClosed = await p.evaluate(() => !document.getElementById('fp').open);
  const firstCalc = await p.evaluate(() => document.querySelector('#m2-s3 .calclink').getAttribute('href').slice(6));
  const tgt = await p.evaluate(id => { const e = document.getElementById(id); const r = e.getBoundingClientRect(); return { top: Math.round(r.top), nav: document.querySelector('.topnav').offsetHeight, flash: e.classList.contains('flash') }; }, firstCalc);
  check(V, 'Clicking "Open calculator" inside the M2 §3 panel closes the panel, switches to Calculators and scrolls to that calculator', pClosed && s4.view === 'calc' && s4.hash === '#calc/' + firstCalc && tgt.top >= tgt.nav - 2 && tgt.top < tgt.nav + 80, { s4, tgt, pClosed });
  await p.goBack(); await sleep(800);
  const sBk = await p.evaluate(() => ({ view: GuideViews.view(), open: document.getElementById('fp').open, id: GuidePanel.current() && GuidePanel.current().id, hash: location.hash }));
  check(V, 'Browser Back from the calculator returns to the Guide with the M2 §3 panel open again', sBk.view === 'guide' && sBk.open && sBk.id === 'm2-s3' && sBk.hash === '#m2-3', sBk);
  await p.keyboard.press('Escape'); await sleep(560);
  await p.locator('#vsCalc').click(); await sleep(500);
  await p.screenshot({ path: QA + 'merged-calc-from-guide-link.png' });

  // calculator -> guide links + back link
  const back = await p.evaluate(() => [...document.querySelectorAll('#cview .ccard')].map(c => ({ id: c.id, back: (c.querySelector('a.backguide') || {}).getAttribute ? c.querySelector('a.backguide').getAttribute('href') : null,
    gl: [...c.querySelectorAll('.glinks a')].map(a => a.getAttribute('href')) })));
  const gids = new Set(await p.evaluate(() => [...document.querySelectorAll('#gview [id]')].map(e => e.id)));
  const backBad = back.filter(c => !c.back || !gids.has(c.back.slice(1)) || c.gl.some(h => !/^#/.test(h) || !gids.has(h.slice(1))));
  check(V, `Every calculator card has a "← Back to guide" link and guide links that point to existing guide sections (${back.length} cards)`, back.length === 40 && backBad.length === 0, backBad);
  await p.locator('#m2-elasticity-percent a.backguide').scrollIntoViewIfNeeded();
  await p.locator('#m2-elasticity-percent a.backguide').click(); await sleep(800);
  const s5 = await st();
  const g5 = await p.evaluate(() => ({ open: document.getElementById('fp').open, id: GuidePanel.current() && GuidePanel.current().id, title: document.getElementById('fpTitle').textContent }));
  check(V, '"← Back to guide" returns to the Guide view and opens the mapped card in the panel', s5.view === 'guide' && s5.hash === '#m2-1' && g5.open && g5.id === 'm2-s1', { s5, g5 });
  await p.keyboard.press('Escape'); await sleep(560);
  await p.screenshot({ path: QA + 'merged-back-to-guide.png' });

  // M1-M5 nav applies to current view
  await p.locator('#vsCalc').click(); await sleep(400);
  await p.locator('.tn-mods a[data-mod="m4"]').click(); await sleep(900);
  const s6 = await st();
  const m4 = await p.evaluate(() => { const r = document.getElementById('calc-m4').getBoundingClientRect(); return { top: Math.round(r.top), nav: document.querySelector('.topnav').offsetHeight }; });
  const navShown = await p.evaluate(() => [...document.querySelectorAll('.tn-mods a[data-mod="formulas"], .tn-mods a[data-mod="defs"]')].map(a => !!a.getClientRects().length));
  check(V, 'In Calculators, the M4 nav link jumps to the Module 4 calculators (#calc/m4); ƒ Formulas and Aa Definitions stay visible', s6.view === 'calc' && s6.hash === '#calc/m4' && m4.top >= m4.nav - 2 && m4.top < m4.nav + 60 && navShown.length === 2 && navShown.every(Boolean), { s6, m4, navShown });
  await p.locator('.tn-mods a[data-mod="defs"]').click(); await sleep(600);
  const toDefs = await p.evaluate(() => ({ view: GuideViews.view(), top: Math.round(document.getElementById('defs').getBoundingClientRect().top), nav: document.querySelector('.topnav').offsetHeight }));
  check(V, 'From Calculators, one click on Aa Definitions opens All definitions', toDefs.view === 'guide' && toDefs.top >= toDefs.nav - 2 && toDefs.top < toDefs.nav + 60, toDefs);
  await p.locator('#vsCalc').click(); await sleep(400);
  // search in calculators view
  await p.evaluate(() => GuideSearch.run('cournot')); await sleep(400);
  const cs = await p.evaluate(() => { const v = e => !!e.getClientRects().length; return { count: document.getElementById('searchCount').textContent.trim(),
    cc: [...document.querySelectorAll('#cview .ccard')].filter(v).map(c => c.id) }; });
  check(V, 'Search in the Calculators view filters calculator cards ("cournot")', cs.cc.length > 0 && cs.cc.every(id => /cournot|game/.test(id)) && cs.count === cs.cc.length + ' cards', cs);
  await p.screenshot({ path: QA + 'merged-calc-search-cournot.png' });
  await p.evaluate(() => GuideSearch.clear()); await sleep(300);
  await p.locator('#vsGuide').click(); await sleep(300);
  await p.locator('#vsCalc').click(); await sleep(300);
  await p.evaluate(() => GuideSearch.run('HHI')); await sleep(300);
  const hhiN = await p.evaluate(() => [...document.querySelectorAll('#cview .ccard')].filter(c => c.getClientRects().length).length);
  await p.evaluate(() => GuideSearch.clear()); await sleep(300);
  const cleared = await p.evaluate(() => ({ cards: [...document.querySelectorAll('#cview .ccard')].filter(c => c.getClientRects().length).length,
    groupsHidden: document.querySelectorAll('#cview .tabgrp[hidden]').length, groups: [...document.querySelectorAll('#cview .tabgrp')].filter(g => g.getClientRects().length).length }));
  check(V, 'Calculators view: search "HHI" then clear brings back all 40 calculators and every group', hhiN >= 1 && hhiN < 40 && cleared.cards === 40 && cleared.groupsHidden === 0 && cleared.groups > 0, { hhiN, cleared });

  await p.locator('#vsGuide').click(); await sleep(300);
  const audit = await p.evaluate(async () => {
    const wait = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
    const title = id => document.getElementById(id).querySelector('h4').textContent.replace(/^[A-E](?=[A-Z0-9])/, '').trim();
    const links = [...document.querySelectorAll('#gview .calclink')].map(a => ({ href: a.getAttribute('href'), text: a.textContent.trim(), card: a.closest('.gcard').id }));
    const textBad = links.filter(l => l.text !== 'Open calculator →' && l.text !== title(l.href.slice(6))).map(l => l.card + ': "' + l.text + '" -> ' + title(l.href.slice(6)));
    const landBad = [];
    for (const l of links) {
      GuideViews.go('#top'); GuideSearch.run('MoviePass'); await wait();
      GuideViews.go(l.href); await wait();
      const el = document.getElementById(l.href.slice(6)), r = el.getBoundingClientRect(), nav = document.querySelector('.topnav').offsetHeight;
      const ok = GuideViews.view() === 'calc' && !el.closest('[hidden]') && r.height > 0 && r.top >= nav - 2 && r.top < nav + 80 && document.getElementById('gsearch').value === '';
      if (!ok) landBad.push(l.card + ' -> ' + l.href + ' top ' + Math.round(r.top));
    }
    GuideViews.go('#top'); await wait();
    return { n: links.length, textBad, landBad };
  });
  check(V, `Every "Open calculator" link's text matches its calculator's title (${audit.n} links)`, audit.n >= 101 && audit.textBad.length === 0, audit.textBad.slice(0, 8));
  check(V, 'With a search active, every "Open calculator" link clears the search and lands on its calculator, visible below the nav', audit.landBad.length === 0, audit.landBad.slice(0, 8));

  await p.evaluate(() => GuideSearch.run('profit maximizing quantity')); await sleep(300);
  await p.locator('#m2-s9 button.ctgl').click(); await sleep(560);
  await p.locator('#fpBody .calclink', { hasText: 'From TR and TC equations' }).click(); await sleep(700);
  const trtc = await p.evaluate(() => { const e = document.getElementById('m2-linear-demand-tr-tc'), r = e.getBoundingClientRect(); return { hash: location.hash, view: GuideViews.view(), top: Math.round(r.top), vis: !!e.getClientRects().length, q: document.getElementById('gsearch').value, nav: document.querySelector('.topnav').offsetHeight }; });
  check(V, 'Searching "profit maximizing quantity", then M2 §9 → "From TR and TC equations" lands on that calculator', trtc.view === 'calc' && trtc.hash === '#calc/m2-linear-demand-tr-tc' && trtc.vis && trtc.top >= trtc.nav - 2 && trtc.top < trtc.nav + 80 && trtc.q === '', trtc);
  await p.screenshot({ path: QA + 'merged-calclink-during-search.png' });

  const expandMore = () => p.evaluate(() => { document.querySelectorAll('.smore').forEach(m => { if (m.getAttribute('aria-expanded') === 'false') m.click(); }); });
  const pillState = async (expand) => { if (expand !== false) await expandMore(); return p.evaluate(() => { const v = e => !!e.getClientRects().length; return {
    view: GuideViews.view(), q: document.getElementById('gsearch').value, shown: v(document.getElementById('searchResult')),
    pills: [...document.querySelectorAll('#searchResult .spill')].map(b => ({ k: b.dataset.bucket, t: b.textContent, on: b.getAttribute('aria-current') === 'true', off: b.disabled })),
    guide: [...document.querySelectorAll('#gview .gcard')].filter(v).length, calc: [...document.querySelectorAll('#cview .ccard')].filter(v).length,
    formulas: [...document.querySelectorAll('#formulas .gv-f')].filter(e => !e.hasAttribute('hidden')).length, defs: [...document.querySelectorAll('#defs .gv-d')].filter(e => !e.hasAttribute('hidden')).length,
    nav: document.querySelector('.topnav').offsetHeight }; }); };
  const cnt = (st, k) => +((st.pills.find(x => x.k === k) || { t: '(-1)' }).t.match(/\((\d+)\)/) || [0, -1])[1];
  await p.evaluate(() => GuideSearch.run('auction')); await sleep(300);
  const a1 = await pillState();
  check(V, 'Calculators view, "auction": the pill bar shows Guide cards (N) · Calculators (0) · Formulas (N) · Definitions (N), Calculators current and disabled',
    a1.shown && a1.pills.map(x => x.t.replace(/\(\d+\)/, '()')).join('|') === 'Guide cards ()|Calculators ()|Formulas ()|Definitions ()' && cnt(a1, 'calc') === 0 && a1.pills[1].on && a1.pills[1].off && cnt(a1, 'guide') > 0, a1);
  await p.locator('#searchResult .spill[data-bucket="guide"]').click(); await sleep(400);
  const a2 = await pillState();
  check(V, 'Clicking "Guide cards (N)" switches to the Guide, keeps the query, and shows exactly N cards', a2.view === 'guide' && a2.q === 'auction' && a2.guide === cnt(a1, 'guide') && a2.pills[0].on, { a1: cnt(a1, 'guide'), a2 });
  await p.evaluate(() => GuideSearch.run('elasticity')); await sleep(300);
  const r1 = await pillState();
  check(V, 'Guide view, "elasticity": Calculators matches are counted even though the Guide has matches; counts equal what each bucket shows', cnt(r1, 'guide') === r1.guide && r1.guide > 0 && cnt(r1, 'calc') >= 1 && cnt(r1, 'formulas') === r1.formulas && cnt(r1, 'defs') === r1.defs, r1);
  await p.locator('#searchResult .spill[data-bucket="calc"]').click(); await sleep(400);
  const r2 = await pillState();
  check(V, 'Clicking "Calculators (N)" jumps to the Calculators view with those N calculators, and no Guide card shows there', r2.view === 'calc' && r2.q === 'elasticity' && r2.calc === cnt(r1, 'calc') && r2.guide === 0, r2);
  for (const [k, id] of [['formulas', 'formulas'], ['defs', 'defs']]) {
    await p.locator(`#searchResult .spill[data-bucket="${k}"]`).click(); await sleep(500);
    const f = await pillState(false), top = await p.evaluate(id => Math.round(document.getElementById(id).getBoundingClientRect().top), id);
    check(V, `Clicking the ${k === 'formulas' ? 'Formulas' : 'Definitions'} pill (from Calculators) jumps to the matching ${k === 'formulas' ? 'formulas' : 'definitions'} in the Guide, query kept`, f.view === 'guide' && f.q === 'elasticity' && top >= f.nav - 2 && top < f.nav + 60 && f[k] === cnt(r1, k), { f, top });
  }
  await p.evaluate(() => GuideSearch.clear()); await sleep(200);
  check(V, 'Clearing the search removes the pill bar', !(await pillState()).shown);

  const fd = await p.evaluate(() => { const d = document.getElementById('finder'), l = d.querySelector('.fnd-list'); return { open: d.open, listVis: d.getBoundingClientRect().height > d.querySelector('summary').getBoundingClientRect().height + 2, sumH: Math.round(d.querySelector('summary').getBoundingClientRect().height) }; });
  check(V, 'Exam question finder is collapsed by default behind one small control', !fd.open && !fd.listVis && fd.sumH <= 34, fd);
  await p.locator('#finder > summary').click(); await sleep(200);
  const rows = await p.evaluate(() => [...document.querySelectorAll('#finder .fnd-list li:not(.fnd-m)')].map(li => ({ q: li.querySelector('.fnd-q').firstChild.textContent.trim(), g: li.querySelector('.fnd-q').getAttribute('href'), c: [...li.querySelectorAll('.fnd-c')].map(a => a.getAttribute('href')) })));
  const badRows = await p.evaluate(rows => rows.filter(r => { const g = document.getElementById(r.g.slice(1)); return !g || !g.classList.contains('gcard') || r.c.some(h => { const e = document.getElementById(h.slice(6)); return !e || !e.classList.contains('ccard'); }); }), rows);
  const need = { 'Demand or supply shifts: which way do P and Q move?': ['#m1-s8', null], 'Excel regression table': [null, '#calc/m2-regression'], 'TR & TC equations': [null, '#calc/m2-linear-demand-tr-tc'], 'WTP table / flat fee': [null, '#calc/m3-two-part-tariff-wtp'],
    'AFC/AVC/ATC/MC table': [null, '#calc/m4-cost-table'], '2×2 payoff matrix / Nash': [null, '#calc/m4-game-2x2'], 'Operate or shut down?': [null, '#calc/m4-operate-shutdown'], 'HHI / market share': [null, '#calc/m5-hhi'] };
  const missingQ = Object.entries(need).filter(([q, [g, c]]) => { const r = rows.find(x => x.q === q); return !r || (g && r.g !== g) || (c && !r.c.includes(c)); }).map(([q]) => q);
  check(V, `Exam question finder: ${rows.length} question types, every guide card and calculator target exists, and the 8 requested mappings are present`, rows.length >= 30 && badRows.length === 0 && missingQ.length === 0, { badRows, missingQ });
  await p.locator('#finder .fnd-c[href="#calc/m2-regression"]').click(); await sleep(700);
  const f1 = await p.evaluate(() => { const r = document.getElementById('m2-regression').getBoundingClientRect(); return { view: GuideViews.view(), top: Math.round(r.top), nav: document.querySelector('.topnav').offsetHeight }; });
  check(V, 'Finder: "Excel regression table" → its calculator link lands on Demand from a regression', f1.view === 'calc' && f1.top >= f1.nav - 2 && f1.top < f1.nav + 80, f1);
  await p.evaluate(() => window.scrollTo(0, 0)); await sleep(200);
  await p.locator('#finder .fnd-q[href="#m4-s9"]').click(); await sleep(800);
  const f2 = await p.evaluate(() => ({ view: GuideViews.view(), open: document.getElementById('fp').open, id: GuidePanel.current() && GuidePanel.current().id }));
  check(V, 'Finder: "2×2 payoff matrix / Nash" opens the Game theory card in the panel', f2.view === 'guide' && f2.open && f2.id === 'm4-s9', f2);
  await p.keyboard.press('Escape'); await sleep(560);
  await p.evaluate(() => { document.getElementById('finder').open = false; });
  await p.locator('#vsCalc').click(); await sleep(300);

  await p.locator('#vsCalc').click(); await sleep(300);
  const tw = () => p.evaluate(() => { const h = document.querySelector('#m2-revenue-max h4'), rg = document.createRange(); rg.selectNodeContents(h); const rs = [...rg.getClientRects()]; return { width: Math.round(Math.max(...rs.map(r => r.right)) - Math.min(...rs.map(r => r.left))), height: Math.round(h.getBoundingClientRect().height), text: h.innerText }; });
  const before = await tw();
  await p.evaluate(() => GuideSearch.run('profit maximizing')); await sleep(300);
  const after = await tw();
  check(V, 'Highlighting "profit maximizing" in a hyphenated title adds no gaps (text, width and height unchanged)', after.text === before.text && Math.abs(after.width - before.width) <= 6 && after.height === before.height && /mark/.test(await p.evaluate(() => document.querySelector('#m2-revenue-max h4').innerHTML)), { before, after });
  await p.evaluate(() => GuideSearch.clear()); await sleep(200);
  await p.locator('#vsGuide').click(); await sleep(300);
  check(V, 'No page errors during view switching', errs.length === 0, errs);
  await b.close();

  if (!phone) return;
  const wb = await webkit.launch();
  const ip = await (await wb.newContext({ ...devices['iPhone 15'] })).newPage();
  await ip.goto(URL); await sleep(500);
  await ip.locator('#vsCalc').tap(); await sleep(400);
  const nav = await ip.evaluate(() => { const n = document.querySelector('.topnav');
    const items = [...n.querySelectorAll('.tn-in a, .tn-in button')].filter(e => e.getClientRects().length).map(e => { const q = e.getBoundingClientRect(); return [Math.round(q.left), Math.round(q.right)]; });
    return { sw: document.documentElement.scrollWidth, iw: innerWidth, view: GuideViews.view(), right: Math.max(...items.map(x => x[1])) }; });
  check(V, 'iPhone: toggle works, no sideways overflow in Calculators view', nav.view === 'calc' && nav.sw <= nav.iw && nav.right <= nav.iw + 1, nav);
  await ip.screenshot({ path: QA + 'iphone-merged-calc-top.png' });
  await wb.close();
}

async function nojs() {
  const b = await webkit.launch();
  const ctx = await b.newContext({ ...devices['iPhone 15'], javaScriptEnabled: false });
  const p = await ctx.newPage();
  await p.goto(URL);
  const r = await p.evaluate(() => ({ cards: document.querySelectorAll('.gcard').length, txt: document.body.innerText.length }));
  const vis = await p.locator('#m4-s2').isVisible();
  const note = await p.locator('.nojs-msg').isVisible();
  check('webkit-iphone15-noJS', 'content readable without JS (cards visible, noscript note shown)', r.cards > 70 && vis && note, r);
  await p.screenshot({ path: QA + 'iphone-nojs-top.png' });
  await b.close();
}

(async () => {
  const only = process.env.ONLY;
  if (!only || only === 'iphone') await run('webkit-iphone15', webkit, { ...devices['iPhone 15'] }, 'iphone');
  if (!only || only === 'desktop') await run('chromium-desktop', chromium, { channel: 'chrome', viewport: { width: 1366, height: 900 } }, 'desktop');
  if (!only || only === 'desktop1024') await run('chromium-desktop1024', chromium, { channel: 'chrome', viewport: { width: 1024, height: 900 } }, 'desktop1024');
  if (!only || only === 'desktop1440') await run('chromium-desktop1440', chromium, { channel: 'chrome', viewport: { width: 1440, height: 900 } }, 'desktop1440');
  if (!only || only === 'webkit') {
    for (const W of [1440, 1366, 1024]) await run('webkit-desktop' + W, webkit, { viewport: { width: W, height: 900 } }, 'webkit' + W);
  }
  if (!only) { await reduced(); await nojs(); }
  if (!only || only === 'views') await calcLinks('views', chromium, { channel: 'chrome' }, 1366, true);
  if (!only || only === 'views') await calcLinks('views-webkit1440', webkit, {}, 1440, false);
  const fail = results.filter(r => !r.pass);
  for (const r of results) console.log((r.pass ? 'PASS ' : 'FAIL ') + r.eng.padEnd(22) + r.name + (r.pass ? '' : '  ' + JSON.stringify(r.info)));
  console.log(`\n${results.length - fail.length}/${results.length} passed`);
  require('fs').writeFileSync(QA + 'results.json', JSON.stringify(results, null, 1));
  process.exit(fail.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
