// Playwright checks for calculators.html. Run: node tests/test_calc.js   (from calc/)
// WebKit iPhone 15 + desktop Chrome: console errors, sheet-vs-HTML outputs, every course example (tests/course_examples.js), scenarios, overflow, anchors, no external requests.
const { webkit, chromium, devices } = require('playwright');
const path = require('path'), fs = require('fs');
const ROOT = path.resolve(__dirname, '..');
const URL = 'file://' + path.join(ROOT, 'calculators.html');
const QA = path.join(ROOT, 'qa') + '/';
fs.mkdirSync(QA, { recursive: true });
const EXP = JSON.parse(fs.readFileSync(path.join(__dirname, 'expected_from_sheet.json'), 'utf8'));
const COURSE_EX = require('./course_examples.js');
const { runAll } = require('./course_runner.js');
const { execFileSync } = require('child_process');
const ANCH = JSON.parse(fs.readFileSync(path.join(ROOT, 'anchors.json'), 'utf8'));
const results = [];
const check = (eng, name, cond, info) => { results.push({ eng, name, pass: !!cond, info: cond ? undefined : info }); };
const examTraps = require('./exam_traps.js');
const sleep = ms => new Promise(r => setTimeout(r, ms));
const close = (a, b) => Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(a), Math.abs(b));

async function outRaw(p, card, key) {
  return p.evaluate(([c, k]) => { const e = document.querySelector('#' + c + ' [data-out="' + k + '"]'); return e ? { raw: e.getAttribute('data-raw'), text: e.textContent } : null; }, [card, key]);
}
async function setIn(p, card, key, val) {
  const el = p.locator('#' + card + '__' + key);
  await el.fill(String(val));
}
async function settle(p) { let last = -1, same = 0; for (let i = 0; i < 60 && same < 3; i++) { const y = await p.evaluate(() => Math.round(window.scrollY)); same = (y === last) ? same + 1 : 0; last = y; await sleep(100); } }
const num = s => (s === null ? null : Number(s));

const SHEET_INPUTS = { 'm3-two-part-tariff-groups': { sc1: 10000, sc2: 10000 } };
async function sheetInputs(p) { for (const c of Object.keys(SHEET_INPUTS)) for (const k of Object.keys(SHEET_INPUTS[c])) await p.evaluate(([c, k, v]) => { const el = document.getElementById(c + '__' + k); el.value = String(v); el.dispatchEvent(new Event('input', { bubbles: true })); }, [c, k, SHEET_INPUTS[c][k]]); }
async function run(eng, bt, opts, tag) {
  const b = await bt.launch(opts.channel ? { channel: opts.channel } : {});
  const ctx = await b.newContext(opts);
  const p = await ctx.newPage();
  const errs = [], ext = [];
  p.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') errs.push(m.type() + ': ' + m.text()); });
  p.on('pageerror', e => errs.push('pageerror: ' + e.message));
  p.on('requestfailed', r => errs.push('requestfailed: ' + r.url()));
  p.on('request', r => { if (!r.url().startsWith('file:') && !r.url().startsWith('data:')) ext.push(r.url()); });
  await p.goto(URL, { waitUntil: 'load' });
  await sleep(300);
  const W = await p.evaluate(() => window.innerWidth);
  check(eng, 'page scripts ran (window.__calcReady)', await p.evaluate(() => window.__calcReady === true));
  check(eng, 'fonts embedded and loaded', await p.evaluate(() => document.fonts.check('16px "Source Sans 3"') && document.fonts.check('16px "Fraunces"')));

  // ---------- 1. every sheet output cell vs the HTML output, with the sheet's own example inputs
  await sheetInputs(p);
  let n = 0, bad = [];
  for (const card of Object.keys(EXP)) {
    for (const key of Object.keys(EXP[card])) {
      const ex = EXP[card][key], got = await outRaw(p, card, key);
      n++;
      if (!got) { bad.push(card + '.' + key + ' missing output element'); continue; }
      const sv = ex.sheet;
      let ok;
      if (sv === null || sv === undefined || sv === '') ok = (got.raw === '' || got.raw === null);
      else if (typeof sv === 'number') ok = got.raw !== null && got.raw !== '' && close(Number(got.raw), sv);
      else ok = got.raw === sv;
      if (!ok) bad.push(card + '.' + key + ' [' + ex.tab + '!' + ex.cell + '] sheet=' + JSON.stringify(sv) + ' html=' + JSON.stringify(got.raw));
    }
  }
  check(eng, 'all ' + n + ' sheet output cells match the HTML outputs (example inputs, 1e-9 relative)', bad.length === 0, bad.slice(0, 12));

  // ---------- 2. scenarios taken from the sheet's own class notes (typed into the UI)
  const val = async (c, k) => (await outRaw(p, c, k)).raw;
  await setIn(p, 'm2-markup-price', 'E', -3);
  check(eng, 'markup: E = -3 gives $30,000 (sheet note: Germany)', close(num(await val('m2-markup-price', 'p')), 30000));
  await setIn(p, 'm4-cost-table', 'price', 31);
  let pr = num(await val('m4-cost-table', 'pr9'));
  check(eng, 'cost table @ $31: per-row profit at Q = 9 is about $40 (sheet note)', Math.abs(pr - 39.96) < 1e-6, { pr });
  await setIn(p, 'm4-cost-table', 'price', 13);
  pr = num(await val('m4-cost-table', 'pr6'));
  check(eng, 'cost table @ $13: no verdict and no summary units/profit output; per-row profit at Q = 6 is \u2212$91.98, profit if it produces 0 = \u2212$80 (sheet note)', (await p.locator('#m4-cost-table [data-out="decision"], #m4-cost-table [data-out="units"], #m4-cost-table [data-out="profit"]').count()) === 0 && close(pr, -91.98) && close(num(await val('m4-cost-table', 'shut')), -80), { pr });
  await setIn(p, 'm4-cost-table', 'price', 26);
  check(eng, 'cost table back at $26: per-row profit at Q = 8 is a loss of about $1.04', Math.abs(num(await val('m4-cost-table', 'pr8')) + 1.04) < 1e-9);
  // Sprinkles (practice Q21): intercept 9,099.53, price -1,022.37, P = 6, MC = 2 -> lower the price
  await setIn(p, 'm2-regression', 'int', 9099.53); await setIn(p, 'm2-regression', 'b1', -1022.37); await setIn(p, 'm2-regression', 'x1', 6);
  for (let i = 2; i <= 6; i++) { await setIn(p, 'm2-regression', 'b' + i, ''); await setIn(p, 'm2-regression', 'x' + i, ''); }
  check(eng, 'regression: blank MC leaves MR \u2212 MC blank (no advice)', ['', '\u2014'].includes((await val('m2-regression', 'todo')).trim()), await val('m2-regression', 'todo'));
  await setIn(p, 'm2-regression', 'mc', 2);
  check(eng, 'regression Sprinkles (Q21): MR \u2212 MC \u2248 $1.10, a number, not advice', Math.abs(num(await val('m2-regression', 'todo')) - (3.0995726 - 2)) < 1e-4, await val('m2-regression', 'todo'));
  // Opera vs Bowling gives 2 Nash equilibria
  const g = { r11: 5, c11: 3, r12: 0, c12: 0, r21: 0, c21: 0, r22: 2, c22: 5 };
  for (const k of Object.keys(g)) await setIn(p, 'm4-game-2x2', k, g[k]);
  check(eng, 'game: Opera vs Bowling has 2 Nash equilibria (sheet note)', num(await val('m4-game-2x2', 'count')) === 2);
  check(eng, 'game: no cell is highlighted as a Nash equilibrium', await p.evaluate(() => document.querySelectorAll('#m4-game-2x2 .gcell.nash').length) === 0);
  // WTP: clear the optional flat fee -> dependent outputs go blank
  await setIn(p, 'm3-two-part-tariff-wtp', 'fee', '');
  check(eng, 'WTP: blank flat fee blanks its two outputs', (await val('m3-two-part-tariff-wtp', 'flatProfit')) === '' && (await val('m3-two-part-tariff-wtp', 'extra')) === '');
  // HHI: percents typed as whole numbers; 50/50 market = 0.5, 5000
  await setIn(p, 'm5-hhi', 's1', 50); await setIn(p, 'm5-hhi', 's2', 50); for (let i = 3; i <= 4; i++) await setIn(p, 'm5-hhi', 's' + i, '');
  check(eng, 'HHI: two 50% firms = 0.5 / 5,000', close(num(await val('m5-hhi', 'hhi')), 0.5) && close(num(await val('m5-hhi', 'hhi10k')), 5000) );
  // invalid input is flagged, outputs fall back to a dash, nothing throws
  await setIn(p, 'm2-breakeven', 'p', 'abc');
  const inv = await p.evaluate(() => ({ aria: document.getElementById('m2-breakeven__p').getAttribute('aria-invalid'), txt: document.querySelector('#m2-breakeven [data-out="qbe"]').textContent }));
  check(eng, 'junk input is flagged invalid and outputs show a dash', inv.aria === 'true' && inv.txt === '\u2014', inv);
  // +/- button flips sign
  await p.locator('#m2-elasticity-predict .pm').first().click();
  check(eng, '± button flips the sign (E: -1.5 -> 1.5)', (await p.inputValue('#m2-elasticity-predict__E')) === '1.5', await p.inputValue('#m2-elasticity-predict__E'));
  // add-row button reveals a hidden row
  const before = await p.evaluate(() => document.querySelectorAll('#m4-cost-table tr[data-extra]:not([hidden])').length);
  await p.locator('#m4-cost-table .addrow').click();
  const after = await p.evaluate(() => document.querySelectorAll('#m4-cost-table tr[data-extra]:not([hidden])').length);
  check(eng, 'add-row button reveals another row', after === before + 1, { before, after });
  const dem = () => p.evaluate(() => ({ echo: document.querySelector('#m3-add-demand .decho').textContent, a1: document.getElementById('m3-add-demand__a1').value, b1: document.getElementById('m3-add-demand__b1').value, qj: document.querySelector('#m3-add-demand [data-out="qj"]').textContent }));
  const d0 = await dem();
  await p.locator('#m3-add-demand [data-form="P"]').click();
  const d1 = await dem();
  check(eng, 'demand toggle: P-form converts Q = 100 − 0.5P to P = 200 − 2Q, keeps the answer, and echoes both forms', d0.echo.startsWith('Group 1: Using Q = 100 \u2212 0.5P') && d1.a1 === '200' && d1.b1 === '2' && d1.qj === d0.qj && d1.echo.startsWith('Group 1: Using P = 200 \u2212 2Q  \u21d4  Q = 100 \u2212 0.5P') && /P = 150 \u2212 Q/.test(d1.echo), { d0, d1 });
  await setIn(p, 'm3-add-demand', 'a1', 300); await setIn(p, 'm3-add-demand', 'b1', -3);
  check(eng, 'demand toggle: a typed negative slope reads as the same downward line', /Using P = 300 \u2212 3Q/.test((await dem()).echo), (await dem()).echo);
  await p.locator('#m3-add-demand .reset').click();
  check(eng, 'reset puts the demand toggle back to the card\'s own form', (await p.getAttribute('#m3-add-demand [data-form="Q"]', 'aria-pressed')) === 'true' && (await dem()).a1 === '100');
  const fl = await p.evaluate(() => [...document.querySelectorAll('#m1-flip-line .decho')].map(e => e.textContent));
  check(eng, 'flip-line echoes the signed lines it uses', fl[0] === 'Using P = 400 \u2212 0.25Q (slopes down: a demand line)' && fl[1] === 'Using Q = 300 \u2212 10P (slopes down: a demand line)', fl);
  await setIn(p, 'm2-markup-mr', 'mc', '');
  check(eng, 'markup MR: blank MC leaves MR \u2212 MC blank (no advice)', ['', '\u2014'].includes((await val('m2-markup-mr', 'todo')).trim()) && /18,?000/.test(await val('m2-markup-mr', 'mr')), await val('m2-markup-mr', 'todo'));
  await setIn(p, 'm2-linear-demand-best-price', 'mc', '');
  check(eng, 'best price: blank MC leaves MR \u2212 MC and the price blank (no advice)', ['', '\u2014'].includes((await val('m2-linear-demand-best-price', 'todo')).trim()) && (await val('m2-linear-demand-best-price', 'P')) === '', await val('m2-linear-demand-best-price', 'todo'));
  await p.locator('#m3-two-part-tariff-groups .reset').click();
  check(eng, 'two groups: default Scale 1 gives fees $32 / $18, total $500', close(num(await val('m3-two-part-tariff-groups', 'entry1')), 32) && close(num(await val('m3-two-part-tariff-groups', 'entry2')), 18) && close(num(await val('m3-two-part-tariff-groups', 'total')), 500));
  await setIn(p, 'm3-add-demand', 'mc', 140);
  check(eng, 'adding demand: price step at MC 140 skips the kink, $170 / 15 / $450', close(num(await val('m3-add-demand', 'bP')), 170) && close(num(await val('m3-add-demand', 'bQ')), 15) && close(num(await val('m3-add-demand', 'bProfit')), 450));
  const exv = () => p.evaluate(() => [...document.querySelectorAll('#m4-game-2x2 .ex')].map(e => !!e.getClientRects().length));
  await p.locator('#m4-game-2x2 .reset').click(); const ex0 = await exv();
  await setIn(p, 'm4-game-2x2', 'r11', 41); const ex1 = await exv();
  check(eng, 'example captions show at the example and hide once an input is edited', ex0.length >= 1 && ex0.every(Boolean) && ex1.every(v => !v), { ex0, ex1 });
  await examTraps(p, check, eng);
  // reset puts the sheet example back, outputs match the sheet again
  await p.evaluate(() => document.querySelectorAll('.reset').forEach(b => b.click()));
  await sheetInputs(p);
  await sleep(100);
  bad = [];
  for (const card of Object.keys(EXP)) for (const key of Object.keys(EXP[card])) {
    const sv = EXP[card][key].sheet, got = await outRaw(p, card, key);
    let ok = (sv === null || sv === undefined || sv === '') ? (got.raw === '' || got.raw === null) : (typeof sv === 'number' ? close(Number(got.raw), sv) : got.raw === sv);
    if (!ok) bad.push(card + '.' + key);
  }
  check(eng, 'after "Reset to example" on every card, all sheet outputs match the sheet again', bad.length === 0, bad.slice(0, 10));

  // ---------- 3. text/format checks on the example state
  const fm = await p.evaluate(() => {
    const t = id => document.querySelector(id).textContent;
    return { e: t('#m2-elasticity-percent [data-out="E"]'), usd: t('#m2-linear-demand-best-price [data-out="P"]'), pct: t('#m2-elasticity-predict [data-out="pQ"]'), big: t('#m2-linear-demand-best-price [data-out="cs"]'), todo: t('#m2-markup-mr [data-out="todo"]') };
  });
  check(eng, 'display formats: -18.947 / $52.50 / -15% / $22,562,500', fm.e === '\u221218.947' && fm.usd === '$52.50' && fm.pct === '\u221215%' && fm.big === '$22,562,500', fm);

  // ---------- 3b. every worked example from the course catalog, typed into the UI, then everything is reset
  const cf = await runAll(p, COURSE_EX);
  check(eng, 'all ' + COURSE_EX.length + ' course examples (' + new Set(COURSE_EX.map(e => e.c)).size + ' calculation types) give the course answer', cf.length === 0, cf.slice(0, 12));
  await p.evaluate(() => document.querySelectorAll('.reset').forEach(b => b.click()));
  const cw = await p.evaluate(() => [...document.querySelectorAll('.ccard')].filter(c => !/^Course: C\d+/.test((c.querySelector('.crs') || {}).textContent || '') || !c.querySelector('.reset') || c.querySelector('.reset').textContent !== 'Reset to example').map(c => c.id));
  check(eng, 'every card shows one "Course: C#" line and a "Reset to example" button', cw.length === 0, cw);

  // ---------- 4. formulas: stacked fractions only
  const sl = await p.evaluate(() => {
    const out = [];
    document.querySelectorAll('.fbox .f, .for, .ol, .fhint, .on, .gh, label').forEach(e => { const t = e.textContent; if (/[A-Za-z0-9)|\u0394%]\s*\/\s*[A-Za-z0-9(|\u0394]/.test(t)) out.push(t.slice(0, 80)); });
    return { slash: out, stacked: document.querySelectorAll('.fbox .sf').length };
  });
  // note: a few plain-English hints legitimately name the sheet's own labels (dQ/dP), they are allowed here, formula rows are not
  const slashInFormula = await p.evaluate(() => [...document.querySelectorAll('.fbox .f')].filter(e => /\//.test(e.textContent)).map(e => e.textContent.slice(0, 80)));
  check(eng, 'formula boxes use stacked fractions (' + sl.stacked + ' of them) and contain no slash fractions', sl.stacked >= 40 && slashInFormula.length === 0, slashInFormula);

  // ---------- 5. structure / inputs
  const st = await p.evaluate(() => {
    const ins = [...document.querySelectorAll('input[data-in]')];
    const numeric = ins.filter(i => !i.hasAttribute('data-text'));
    const small = ins.filter(i => parseFloat(getComputedStyle(i).fontSize) < 16).length;
    const short = ins.filter(i => { const r = i.closest('.fi').getBoundingClientRect(); return r.width && r.height < 38; }).length;
    return { cards: document.querySelectorAll('.ccard').length, mods: document.querySelectorAll('section.module').length, numeric: numeric.length,
      badMode: numeric.filter(i => i.getAttribute('inputmode') !== 'decimal').length, small, short, pm: document.querySelectorAll('.pm').length,
      dupIds: (() => { const m = {}; document.querySelectorAll('[id]').forEach(e => m[e.id] = (m[e.id] || 0) + 1); return Object.keys(m).filter(k => m[k] > 1); })(),
      nav: [...document.querySelectorAll('.tn-mods a[data-mod]')].map(a => a.textContent) };
  });
  check(eng, '40 calculator cards in 5 module sections, sticky nav M1-M5', st.cards === 40 && st.mods === 5 && st.nav.join() === 'M1,M2,M3,M4,M5', st);
  check(eng, 'numeric inputs all use the decimal keypad (inputmode)', st.badMode === 0 && st.numeric > 200, st);
  check(eng, 'inputs are at least 16px (no iOS zoom) and about 40px tall (touch targets)', st.small === 0 && st.short === 0, st);
  check(eng, 'no duplicate element ids', st.dupIds.length === 0, st.dupIds);
  check(eng, 'sign buttons exist for negative-able inputs', st.pm > 25, st.pm);
  check(eng, 'no external requests (offline file)', ext.length === 0, ext);

  // ---------- 6. anchors: each anchor scrolls into view, below the sticky nav, and is highlighted
  const guideHtml = fs.existsSync(path.join(ROOT, '..', 'guide_html', 'guide.html')) ? fs.readFileSync(path.join(ROOT, '..', 'guide_html', 'guide.html'), 'utf8') : '';
  let anchBad = [], guideBad = [];
  for (const a of ANCH) {
    await p.goto(URL + '#' + a.anchor); await sleep(150); await settle(p);
    const r = await p.evaluate(id => { const e = document.getElementById(id); if (!e) return null; const b = e.getBoundingClientRect(), nav = document.querySelector('.topnav').getBoundingClientRect();
      return { top: b.top, navBottom: nav.bottom, h: b.height, vis: b.top < window.innerHeight }; }, a.anchor);
    if (!r || r.top < r.navBottom - 2 || !r.vis) anchBad.push(a.anchor + ' ' + JSON.stringify(r));
    if (guideHtml) for (const g of a.guide) if (!guideHtml.includes('id="' + g + '"')) guideBad.push(a.anchor + ' -> ' + g);
  }
  const tabAnchors = await p.evaluate(() => [...document.querySelectorAll('.tabgrp[id]')].map(t => t.id));
  for (const t of tabAnchors) { await p.goto(URL + '#' + t); await sleep(150); await settle(p); if (!(await p.evaluate(id => !!document.getElementById(id), t))) anchBad.push('tab ' + t); }
  check(eng, 'all ' + ANCH.length + ' card anchors (+' + tabAnchors.length + ' group anchors) exist and scroll below the sticky nav', anchBad.length === 0, anchBad);
  check(eng, 'every guide section id the cards link to exists in the current guide.html', guideBad.length === 0, guideBad);
  await p.goto(URL); await sleep(200);

  // ---------- 7. no sideways overflow (collapsed and with every extra row open)
  const overflow = () => p.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth,
    wide: [...document.querySelectorAll('body *')].filter(e => { const r = e.getBoundingClientRect(); return r.width && (r.right > window.innerWidth + 1 || r.left < -1) && !e.closest('.tblwrap'); }).slice(0, 6).map(e => e.tagName + '.' + (typeof e.className === 'string' ? e.className : '') + '#' + e.id + ' ' + Math.round(e.getBoundingClientRect().right)) }));
  let o = await overflow();
  check(eng, 'no sideways overflow at ' + W + 'px (initial)', o.sw <= o.iw && o.wide.length === 0, o);
  await p.evaluate(() => { document.querySelectorAll('tr[data-extra]').forEach(t => t.hidden = false); });
  await p.evaluate(() => { document.querySelectorAll('input[data-in]').forEach(i => { if (!i.hasAttribute('data-text') && i.value === '') { i.value = '1234567.89'; i.dispatchEvent(new Event('input', { bubbles: true })); } }); });
  await sleep(200);
  o = await overflow();
  check(eng, 'no sideways overflow at ' + W + 'px (every row open, big numbers typed everywhere)', o.sw <= o.iw && o.wide.length === 0, o);
  check(eng, 'coverage.py agrees: every course type has a card, an example and an anchor', (() => { try { execFileSync('python3', [path.join(ROOT, 'coverage.py'), '--check'], { stdio: 'pipe' }); return true; } catch (e) { return false; } })());
  const tw = await p.evaluate(() => [...document.querySelectorAll('.tblwrap')].filter(t => t.scrollWidth > t.clientWidth + 1).map(t => t.closest('.ccard').id));
  check(eng, 'tables fit without an inner scrollbar', tw.length === 0, tw);
  await p.goto(URL); await sleep(200);

  // ---------- 8. screenshots
  await p.screenshot({ path: QA + tag + '-top.png' });
  const shots = [['m2-elasticity-percent', 'elasticity'], ['m2-markup-mr', 'markup'], ['m2-linear-demand-best-price', 'linear-demand'], ['m2-regression', 'regression'],
    ['m3-segment-pricing-linear', 'segment'], ['m3-two-part-tariff-wtp', 'wtp-table'], ['m4-cost-table', 'cost-table'], ['m4-tax-incidence', 'tax'], ['m4-cournot', 'cournot'], ['m4-game-2x2', 'game'], ['m5-hhi', 'hhi'], ['m5-adverse-selection', 'adverse'], ['m3-cost-curves', 'cost-curves'], ['m1-consumer-surplus', 'wtp-cs'], ['m4-beauty-contest', 'beauty']];
  for (const [id, nm] of shots) { await p.locator('#' + id).scrollIntoViewIfNeeded(); await sleep(150); await p.locator('#' + id).screenshot({ path: QA + tag + '-' + nm + '.png' }); }
  for (const m of ['m1', 'm2', 'm3', 'm4', 'm5']) { const box = await p.evaluate(id => { const r = document.getElementById(id).getBoundingClientRect(); return { y: r.top + window.scrollY, h: r.height }; }, m); await p.screenshot({ path: QA + tag + '-module-' + m + '.png', fullPage: true, clip: { x: 0, y: box.y, width: W, height: Math.min(box.h, 9000) } }); }
  check(eng, 'no console errors or warnings', errs.length === 0, errs);
  await b.close();
}

(async () => {
  try {
    await run('webkit-iphone15', webkit, { ...devices['iPhone 15'] }, 'iphone');
    await run('chrome-desktop', chromium, { channel: 'chrome', viewport: { width: 1366, height: 900 } }, 'desktop');
    // JS off: formulas still readable, no crash
    const b = await webkit.launch(); const ctx = await b.newContext({ ...devices['iPhone 15'], javaScriptEnabled: false }); const p = await ctx.newPage();
    await p.goto(URL); await sleep(300);
    const t = await p.evaluate(() => ({ f: document.querySelectorAll('.fbox').length, msg: !!document.querySelector('noscript') }));
    check('webkit-no-js', 'JS off: formulas still render (file-preview case)', t.f >= 40, t);
    await p.screenshot({ path: QA + 'iphone-nojs-top.png' });
    await b.close();
  } catch (e) { results.push({ eng: 'harness', name: 'harness crashed', pass: false, info: String(e && e.stack || e) }); }
  let fail = 0;
  const lines = results.map(r => { if (!r.pass) fail++; return (r.pass ? 'PASS' : 'FAIL') + ' [' + r.eng + '] ' + r.name + (r.pass ? '' : '\n      ' + JSON.stringify(r.info)); });
  const summary = '\n' + (results.length - fail) + '/' + results.length + ' checks passed';
  fs.writeFileSync(QA + 'test_output.txt', lines.join('\n') + summary + '\n');
  console.log(lines.join('\n') + summary);
  process.exit(fail ? 1 : 0);
})();
