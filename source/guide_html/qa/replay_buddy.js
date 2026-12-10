const { webkit, chromium, devices } = require('playwright');
const URL = 'file://' + require('path').resolve(__dirname, '..', 'guide.html');
const QA = __dirname + '/final/';
require('fs').mkdirSync(QA, { recursive: true });
const sleep = ms => new Promise(r => setTimeout(r, ms));
let pass = 0, fail = 0;
const check = (eng, name, ok, info) => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'} [${eng}] ${name}${ok ? '' : '  ' + JSON.stringify(info)}`); };

async function search(p, q) {
  if (await p.locator('#searchOpen').isVisible() && !(await p.locator('#gsearch').isVisible())) { await p.locator('#searchOpen').click(); await sleep(250); }
  await p.fill('#gsearch', q); await sleep(450);
}
async function ranked(p) { return p.evaluate(() => GuideSearch.results().map(r => r.id)); }
async function openLinkFromSearch(p, q, target) {
  await search(p, q);
  const ids = await ranked(p);
  const sec = await p.evaluate(t => [...document.querySelectorAll('#gview .gcard')].filter(e => e.getClientRects().length).sort((a, b) => (+a.style.order || 0) - (+b.style.order || 0)).find(e => e.querySelector(`a[href="#calc/${t}"]`))?.id, target);
  await p.locator(`#${sec} button.ctgl`).click(); await sleep(560);
  await p.locator(`#fpBody a[href="#calc/${target}"]`).first().click(); await sleep(700);
  return { sec, rank: ids.indexOf(sec) + 1, card: p.locator('#' + target) };
}
const out = (card, k) => card.locator(`[data-out="${k}"]`).innerText();
async function setIn(card, k, v) { const i = card.locator(`[data-in="${k}"]`); await i.fill(String(v)); await i.dispatchEvent('input'); await sleep(120); }
async function view(p, id) {
  if (await p.evaluate(() => document.getElementById('tnSearch').classList.contains('sopen'))) { await p.locator('#gsearch').press('Escape'); await sleep(300); }
  await p.locator(id).click(); await sleep(300);
}
async function landed(p, id) { return p.evaluate(id => { const e = document.getElementById(id), r = e.getBoundingClientRect(); return GuideViews.view() === 'calc' && r.height > 0 && r.top >= 0 && r.top < innerHeight && document.getElementById('gsearch').value === ''; }, id); }

async function run(eng, launch, ctxOpts) {
  const b = await launch(); const ctx = await b.newContext(ctxOpts); const p = await ctx.newPage();
  const errs = []; p.on('pageerror', e => errs.push(String(e)));
  await p.goto(URL); await sleep(600);

  let r = await openLinkFromSearch(p, 'profit maximizing quantity', 'm2-linear-demand-tr-tc');
  check(eng, `s15 "profit maximizing quantity" → ${r.sec} → From TR and TC lands there, Q = 10`, await landed(p, 'm2-linear-demand-tr-tc') && (await out(r.card, 'Q')).trim() === '10', { sec: r.sec, Q: await out(r.card, 'Q') });
  await p.evaluate(() => GuideViews.go('#top')); await sleep(300);

  r = await openLinkFromSearch(p, 'MoviePass', 'm3-one-customer');
  const oc = [await out(r.card, 'sQ'), await out(r.card, 'sP'), await out(r.card, 'sProfit')].map(s => s.trim());
  check(eng, `t37 "MoviePass" → ${r.sec} → One customer: Q 5, P $15, profit $25`, await landed(p, 'm3-one-customer') && oc[0] === '5' && /15/.test(oc[1]) && /25/.test(oc[2]), oc);
  await p.evaluate(() => GuideViews.go('#top')); await sleep(300);

  await view(p, '#vsCalc');
  await search(p, 'membership fee');
  let ids = await ranked(p);
  const tg = p.locator('#m3-two-part-tariff-groups');
  const fees = [await out(tg, 'entry1'), await out(tg, 'entry2'), await out(tg, 'total')].map(s => s.trim());
  check(eng, `t46 "membership fee" → two-group tariff at #${ids.indexOf('m3-two-part-tariff-groups') + 1}, defaults give fees $32 / $18, total $500`, ids.indexOf('m3-two-part-tariff-groups') >= 0 && ids.indexOf('m3-two-part-tariff-groups') < 3 && /^\$?32(\.00)?$/.test(fees[0]) && /^\$?18(\.00)?$/.test(fees[1]) && /^\$?500(\.00)?$/.test(fees[2]), { fees, ids: ids.slice(0, 5) });

  await search(p, 'adding demand');
  ids = await ranked(p);
  const ad = p.locator('#m3-add-demand');
  await setIn(ad, 'mc', 140);
  const kink = [await out(ad, 'bP'), await out(ad, 'bQ'), await out(ad, 'bProfit')].map(s => s.trim());
  for (const [k, v] of Object.entries({ a1: 10, b1: 1, n1: 10, a2: 8, b2: 1, n2: 10, mc: 2 })) await setIn(ad, k, v);
  const sc = [await out(ad, 'bP'), await out(ad, 'bQ'), await out(ad, 'bProfit')].map(s => s.trim());
  check(eng, `t48 "adding demand" → card #${ids.indexOf('m3-add-demand') + 1}; price step: MC 140 → $170 (kink check), supercomputer MC 2 → $5.50 / 70 / $245`, ids.indexOf('m3-add-demand') >= 0 && ids.indexOf('m3-add-demand') < 3 && /170/.test(kink[0]) && kink[1] === '15' && /450/.test(kink[2]) && /5\.50?/.test(sc[0]) && sc[1] === '70' && /245/.test(sc[2]), { kink, sc });
  await p.screenshot({ path: QA + `replay-${eng}-add-demand.png` });
  await p.locator('#searchClear').click(); await sleep(300);
  await view(p, '#vsGuide');

  await search(p, 'Nash equilibrium');
  ids = await ranked(p);
  const gi = ids.indexOf('m4-s9') + 1;
  r = await openLinkFromSearch(p, 'Nash equilibrium', 'm4-game-2x2');
  const g = r.card;
  const exVis0 = await g.locator('.exb').isVisible();
  for (const [k, v] of Object.entries({ r11: 5, c11: 3, r12: 0, c12: 0, r21: 0, c21: 0, r22: 2, c22: 5 })) await setIn(g, k, v);
  const cnt = (await out(g, 'count')).trim(), exVis1 = await g.locator('.exb').isVisible();
  check(eng, `s10 "Nash equilibrium" → game card #${gi} → 2×2 game: Opera vs Bowling gives 2 equilibria; example badge clears after replacing the inputs`, gi >= 1 && gi <= 3 && /^2\b/.test(cnt) && exVis0 && !exVis1, { gi, cnt, exVis0, exVis1 });
  await p.evaluate(() => GuideViews.go('#top')); await sleep(300);

  r = await openLinkFromSearch(p, 'MR at current price', 'm2-markup-mr');
  const m = r.card; await setIn(m, 'mc', '');
  const todo = (await out(m, 'todo')).trim(), mr = (await out(m, 'mr')).trim();
  check(eng, `t35 "MR at current price" → ${r.sec} → markup MR with MC blank: MR shown, MR \u2212 MC blank, no advice"`, ['', '\u2014'].includes(todo) && /18,?000/.test(mr), { todo, mr });

  check(eng, 'no page errors', errs.length === 0, errs);
  await b.close();
}

(async () => {
  await run('webkit-iphone15', () => webkit.launch(), { ...devices['iPhone 15'] });
  await run('chromium-1366', () => chromium.launch({ channel: 'chrome' }), { viewport: { width: 1366, height: 900 } });
  console.log(`${pass}/${pass + fail} passed`);
  process.exit(fail ? 1 : 0);
})();
