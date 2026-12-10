const { webkit, chromium } = require('playwright');
const URL = 'file://' + require('path').resolve(__dirname, '..', 'guide.html');
const sleep = ms => new Promise(r => setTimeout(r, ms));
let pass = 0, fail = 0;
const check = (eng, name, ok, info) => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'} [${eng}] ${name}${ok ? '' : '  ' + JSON.stringify(info)}`); };
const COSTS = [[80, 20, 100, 20], [40, 18.5, 58, 16], [26.66, 17.37, 44, 16], [20, 16.25, 36.25, 13], [16, 15.4, 31.4, 12], [13.33, 15, 28.33, 13], [11.42, 14.87, 26.29, 14],
  [10, 16.13, 26.13, 25], [8.88, 17.68, 26.56, 30], [8, 19.3, 27.3, 34], [7.27, 21.18, 28.45, 40], [6.66, 23.34, 30, 47], [6.15, 25.77, 31.92, 55]];
const WTP = [25, 48, 69, 88, 105, 120, 133, 144, 153, 160, 165, 168, 169, 169];

async function run(eng, bt, launch, W) {
  const b = await bt.launch(launch), p = await (await b.newContext({ viewport: { width: W, height: 900 } })).newPage();
  const errs = []; p.on('pageerror', e => errs.push(String(e)));
  await p.goto(URL); await sleep(500);
  const viaFinder = async (cue, calc) => {
    await p.evaluate(() => GuideViews.go('#top')); await sleep(200);
    await p.locator('#finder > summary').click(); await sleep(150);
    const row = p.locator('#finder li', { has: p.locator('.fnd-q', { hasText: cue }) });
    await row.locator(`.fnd-c[href="#calc/${calc}"]`).click(); await sleep(600);
    await p.evaluate(() => { document.getElementById('finder').open = false; });
    const card = p.locator('#' + calc);
    await card.locator('.crs .clear').click(); await sleep(100);
    return card;
  };
  const type = async (card, vals) => { for (const [k, v] of Object.entries(vals)) await card.locator(`[data-in="${k}"]`).fill(String(v)); await sleep(80); };
  const out = (card, k) => card.locator(`[data-out="${k}"]`).innerText();

  let c = await viaFinder('WTP table / flat fee', 'm3-two-part-tariff-wtp');
  const wv = { mc: 0, fee: 125 }; WTP.forEach((t, i) => { wv['t' + (i + 1)] = t; });
  await type(c, wv);
  const q4 = await out(c, 'price'), q5 = await out(c, 'extra');
  check(eng, `Q4 Amazon simple price: ${q4} (answer e, $13)`, q4 === '$13', q4);
  check(eng, `Q5 flat fee $125, incremental profit: ${q5} (answer b, $34)`, q5 === '$34', q5);

  c = await viaFinder('TR & TC equations', 'm2-linear-demand-tr-tc');
  await type(c, { c1: 50, c2: -0.5, fc: 100, d1: 0, d2: 2 });
  const q15 = await out(c, 'Q'), note = await c.locator('[data-vis="c2note"]').isVisible();
  check(eng, `Q15 TR = 50Q − 0.5Q², TC = 100 + 2Q², c₂ typed as −0.5: Q = ${q15} (answer b, Q = 10), sign note shown`, q15 === '10' && note, { q15, note });

  c = await viaFinder('Operate or shut down?', 'm4-operate-shutdown');
  await type(c, { price: 10, avc: 5, atc: 11 });
  const q17 = [await out(c, 'op'), await out(c, 'fixed'), await out(c, 'shut')];
  check(eng, `Q17 Pink's: P 10, AVC 5, ATC 11 → P − ATC ${q17[0]}, ATC − AVC ${q17[1]}, −fixed cost per unit ${q17[2]}, and no operate/shut-down verdict`, q17[0] === '\u2212$1' && q17[1] === '$6' && q17[2] === '\u2212$6' && (await c.locator('[data-out="decision"]').count()) === 0, q17);

  c = await viaFinder('AFC/AVC/ATC/MC table', 'm4-cost-table');
  const cv = {}; COSTS.forEach(([afc, avc, atc, mc], i) => { const n = i + 1; cv['afc' + n] = afc; cv['avcin' + n] = avc; cv['atc' + n] = atc; cv['mcin' + n] = mc; });
  await type(c, cv);
  const at = async P => { await type(c, { price: P }); const o = []; for (let n = 1; n <= COSTS.length; n++) o.push(await out(c, 'pr' + n)); return o; };
  const q19 = await at(13), q20 = await at(31), q21 = await at(26);
  const perRow = (got, want) => got.length === want.length && got.every((x, k) => x === want[k]);
  const want13 = ['\u2212$87', '\u2212$90', '\u2212$93', '\u2212$93', '\u2212$92', '\u2212$91.98', '\u2212$93.03', '\u2212$105.04', '\u2212$122.04', '\u2212$143', '\u2212$169.95', '\u2212$204', '\u2212$245.96'];
  const want31 = ['\u2212$69', '\u2212$54', '\u2212$39', '\u2212$21', '\u2212$2', '$16.02', '$32.97', '$38.96', '$39.96', '$37', '$28.05', '$12', '\u2212$11.96'];
  const want26 = ['\u2212$74', '\u2212$64', '\u2212$54', '\u2212$41', '\u2212$27', '\u2212$13.98', '\u2212$2.03', '\u2212$1.04', '\u2212$5.04', '\u2212$13', '\u2212$26.95', '\u2212$48', '\u2212$76.96'];
  const removed = await c.locator('[data-out="units"], [data-out="profit"], [data-out="decision"]').count();
  check(eng, `Q19 price $13 → per-row profit column ${q19.join(', ')}; no summary units/profit output and no verdict (sample answer: 0 units, loss $80)`, perRow(q19, want13) && removed === 0, { q19, removed });
  check(eng, `Q20 price $31 → per-row profit column ${q20.join(', ')} (answer b, 9 units, profit ≈ $40)`, perRow(q20, want31), q20);
  check(eng, `Q21 price $26 → per-row profit column ${q21.join(', ')} (answer b, 8 units, loss $1.04)`, perRow(q21, want26), q21);

  c = await viaFinder('Excel regression table', 'm2-regression');
  await type(c, { int: 9099.533, b1: -1022.37, x1: 6, mc: 2 });
  const q22 = await out(c, 'todo'), warn = await c.locator('.caution[data-stale-edited]').isVisible();
  check(eng, `Q22 Sprinkles after Start blank: ${q22} MR \u2212 MC as a number, no advice), no leftover-variable warning`, /[\d.]/.test(q22) && !/lower|raise|optimal/i.test(q22) && !warn, { q22, warn });

  check(eng, 'no page errors', errs.length === 0, errs);
  await b.close();
}

(async () => {
  await run('chromium-1440', chromium, { channel: 'chrome' }, 1440);
  await run('webkit-1366', webkit, {}, 1366);
  console.log(`${pass}/${pass + fail} passed`);
  process.exit(fail ? 1 : 0);
})();
