const sleep = ms => new Promise(r => setTimeout(r, ms));
const SAMPLE_COSTS = [[80, 20, 100, 20], [40, 18.5, 58, 16], [26.66, 17.37, 44, 16], [20, 16.25, 36.25, 13], [16, 15.4, 31.4, 12], [13.33, 15, 28.33, 13], [11.42, 14.87, 26.29, 14],
  [10, 16.13, 26.13, 25], [8.88, 17.68, 26.56, 30], [8, 19.3, 27.3, 34], [7.27, 21.18, 28.45, 40], [6.66, 23.34, 30, 47], [6.15, 25.77, 31.92, 55]];

module.exports = async function examTraps(p, check, eng) {
  const set = async (card, k, v) => { await p.locator(`#${card} [data-in="${k}"]`).fill(String(v)); };
  const raw = (card, k) => p.evaluate(([c, k]) => { const e = document.querySelector(`#${c} [data-out="${k}"]`); return e ? e.getAttribute('data-raw') : null; }, [card, k]);
  const num = async (card, k) => Number(await raw(card, k));
  const near = (a, b) => Math.abs(a - b) < 1e-6;
  const click = async (card, sel) => { await p.locator(`#${card} ${sel}`).click(); await sleep(60); };
  const state = card => p.evaluate(c => { const el = document.getElementById(c), b = el.querySelector('.exb'); return { badge: !!b && b.getClientRects().length > 0, exv: el.querySelectorAll('input.exv').length, filled: [...el.querySelectorAll('[data-in]')].filter(i => !i.hasAttribute('data-text') && !i.hasAttribute('data-keep') && i.value !== '').length }; }, card);

  const top = await p.evaluate(() => [...document.querySelectorAll('.ccard')].map(c => ({ id: c.id, clears: c.querySelectorAll('.clear').length, inHead: !!c.querySelector('.crs .clear'), badge: !!c.querySelector('.crs .exb') })));
  check(eng, `all ${top.length} calculators have one Clear control and the example badge in their header`, top.length === 40 && top.every(c => c.clears === 1 && c.inHead && c.badge), top.filter(c => !(c.clears === 1 && c.inHead && c.badge)).map(c => c.id));
  const loaded = await p.evaluate(() => [...document.querySelectorAll('.ccard')].map(c => (c.querySelector('.reset').click(), c)).filter(c => !c.classList.contains('example') || !c.querySelector('.exb').getClientRects().length).map(c => c.id));
  check(eng, 'every calculator with its example loaded shows the "Example loaded" badge', loaded.length === 0, loaded);
  const clearAll = await p.evaluate(async () => {
    const bad = [];
    for (const c of document.querySelectorAll('.ccard')) {
      c.querySelector('.clear').click();
      const left = [...c.querySelectorAll('[data-in]')].filter(i => !i.hasAttribute('data-text') && !i.hasAttribute('data-keep') && i.value !== '');
      if (left.length || c.querySelector('.exb').getClientRects().length || c.querySelector('input.exv')) bad.push(c.id);
      c.querySelector('.reset').click();
    }
    return bad;
  });
  check(eng, 'Clear on each of the 40 calculators empties every exam field, hides the badge and the muted example style', clearAll.length === 0, clearAll);

  const s0 = await state('m2-markup-price');
  await set('m2-markup-price', 'mc', 30); const s1 = await state('m2-markup-price');
  await set('m2-markup-price', 'E', -4); const s2 = await state('m2-markup-price');
  check(eng, 'example values are muted until edited; the badge goes once every value is edited', s0.badge && s0.exv === 2 && s1.badge && s1.exv === 1 && !s2.badge && s2.exv === 0, { s0, s1, s2 });
  await click('m2-markup-price', '.reset');
  check(eng, 'Reset to example brings the badge back', (await state('m2-markup-price')).badge);

  const T = 'm2-linear-demand-tr-tc';
  const noteShown = () => p.evaluate(c => { const r = document.querySelector(`#${c} [data-vis="c2note"]`); return !r.hidden && r.getClientRects().length > 0; }, T);
  const n0 = await noteShown();
  await set(T, 'c2', -0.5);
  const q = await num(T, 'Q'), n1 = await noteShown(), txt = await raw(T, 'c2note');
  check(eng, 'TR and TC: a negative c\u2082 (-0.5 copied from TR = 50Q \u2212 0.5Q\u00b2) still gives Q* = 10, with a note that the sign was normalized', near(q, 10) && !n0 && n1 && /c\u2082 = 0\.5/.test(txt), { q, n0, n1, txt });
  await click(T, '.reset');

  const W = 'm3-two-part-tariff-wtp';
  const wtp = async () => { const o = {}; for (const k of ['price', 'units', 'profit', 'nsat', 'flatMax', 'flatBest', 'flatProfit', 'extra', 'tptUnits', 'tptFee', 'tptProfit']) o[k] = await num(W, k); return o; };
  const w0 = await wtp();
  check(eng, 'WTP table, practice exam (MC 0): simple $13 \u00d7 7 = $91, flat fee max $169 (14 movies), fee $125 adds $34', w0.price === 13 && w0.units === 7 && w0.profit === 91 && w0.nsat === 14 && w0.flatMax === 169 && w0.flatProfit === 125 && w0.extra === 34, w0);
  await set(W, 'mc', 2);
  const w2 = await wtp();
  check(eng, 'WTP table, MC $2: flat fee profit = fee \u2212 MC \u00d7 14 units ($125 \u2192 $97, $169 \u2192 $141); two-part tariff is separate ($144 at 12 units)', w2.nsat === 14 && w2.flatMax === 169 && w2.flatBest === 141 && w2.flatProfit === 97 && w2.price === 15 && w2.profit === 78 && w2.extra === 19 && w2.tptUnits === 12 && w2.tptFee === 144 && w2.tptProfit === 144, w2);
  await set(W, 'fee', 170);
  check(eng, 'WTP table: a flat fee above total WTP earns $0', (await num(W, 'flatProfit')) === 0);
  await click(W, '.reset');

  const C = 'm4-cost-table';
  await click(C, '.clear');
  for (let i = 0; i < SAMPLE_COSTS.length; i++) { const [afc, avc, atc, mc] = SAMPLE_COSTS[i], n = i + 1; await set(C, 'afc' + n, afc); await set(C, 'avcin' + n, avc); await set(C, 'atc' + n, atc); await set(C, 'mcin' + n, mc); }
  const rows = async P => { await set(C, 'price', P); const o = []; for (let n = 1; n <= SAMPLE_COSTS.length; n++) o.push(await num(C, 'pr' + n)); return o; };
  const nearRows = (a, b) => a.length === b.length && a.every((x, i) => Math.abs(x - b[i]) < 0.006);
  const want = { 13: [-87, -90, -93, -93, -92, -91.98, -93.03, -105.04, -122.04, -143, -169.95, -204, -245.96],
    31: [-69, -54, -39, -21, -2, 16.02, 32.97, 38.96, 39.96, 37, 28.05, 12, -11.96],
    26: [-74, -64, -54, -41, -27, -13.98, -2.03, -1.04, -5.04, -13, -26.95, -48, -76.96] };
  const r13 = await rows(13), r31 = await rows(31), r26 = await rows(26);
  const fc = await num(C, 'fcu');
  const gone = await p.locator(`#${C} [data-out="units"], #${C} [data-out="profit"], #${C} [data-out="decision"]`).count();
  check(eng, 'cost table, sample final Q19\u201321 typed as given (AFC, AVC, ATC, MC; no FC): FC auto-fills to $80; the per-row profit column (P\u00d7Q \u2212 TC) matches at $13, $31 and $26; no summary units/profit output and no verdict',
    fc === 80 && gone === 0 && nearRows(r13, want[13]) && nearRows(r31, want[31]) && nearRows(r26, want[26]), { fc, gone, r13, r31, r26 });
  const fcHint = await p.locator(`#${C} [data-in="fc"]`).evaluate(e => e.closest('.f, label, div').parentElement.textContent);
  check(eng, 'cost table: the Fixed cost hint says "No FC given? Row 1 AFC \u00d7 1"', fcHint.includes('No FC given? Row 1 AFC \u00d7 1'), fcHint.slice(0, 200));
  await click(C, '.clear');
  for (let i = 0; i < SAMPLE_COSTS.length; i++) await set(C, 'atc' + (i + 1), SAMPLE_COSTS[i][2]);
  await set(C, 'fc', 80); await set(C, 'price', 25);
  const derived = await num(C, 'q');
  await set(C, 'mcin8', 25);
  const typed = await num(C, 'q');
  check(eng, 'cost table: a typed MC beats rounding drift (P = $25: derived MC 25.01 gives Q 7, typed MC 25 gives Q 8)', derived === 7 && typed === 8, { derived, typed });
  await click(C, '.reset');

  const R = 'm2-regression';
  const warn = () => p.evaluate(c => { const w = document.querySelector(`#${c} .caution[data-stale-edited]`); return !w.hidden && w.getClientRects().length > 0; }, R);
  const wv0 = await warn();
  await set(R, 'int', 9099.53);
  const wv1 = await warn();
  await set(R, 'b1', -1022.37);
  check(eng, 'regression: editing Intercept or b1 while rows 2\u20138 hold the example shows the warning', !wv0 && wv1 && await warn(), { wv0, wv1 });
  const sb = await p.locator(`#${R} .crs .clear`).innerText();
  await click(R, '.crs .clear');
  const blankState = await state(R), wv2 = await warn();
  await set(R, 'int', 9099.53); await set(R, 'b1', -1022.37); await set(R, 'x1', 6); await set(R, 'mc', 2);
  const todo = await raw(R, 'todo'), Q = await num(R, 'Q');
  check(eng, 'regression: "Start blank (1 variable: Price only)" empties every row; Sprinkles (sample final Q22) then shows MR \u2212 MC \u2248 $1.10 (a number, no advice), with no warning',
    /Start blank \(1 variable: Price only\)/.test(sb) && blankState.filled === 0 && !wv2 && !(await warn()) && near(Q, 9099.53 - 1022.37 * 6) && near(Number(todo), 3.0995726 - 2), { sb, blankState, todo, Q });
  await click(R, '.reset');
};
