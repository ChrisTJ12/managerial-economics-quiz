// Runs the course examples through the real page: reset the card, type the example's inputs, compare the raw outputs.
const close = (a, b, abs) => Math.abs(a - b) <= (abs !== undefined ? abs : 1e-9 * Math.max(1, Math.abs(a), Math.abs(b)));

async function runExample(p, e) {
  const r = await p.evaluate(([e]) => {
    const card = document.getElementById(e.card);
    if (!card) return { err: 'no such card' };
    card.querySelector('.reset').click();
    for (let i = 0; i < e.add; i++) { const b = card.querySelector('.addrow'); if (b && !b.hidden) b.click(); }
    const miss = [];
    for (const k of Object.keys(e.inp)) {
      const el = card.querySelector('[data-in="' + k + '"]');
      if (!el) { miss.push('input ' + k); continue; }
      el.value = String(e.inp[k]);
      el.dispatchEvent(new Event('input', { bubbles: true }));
    }
    const got = {};
    for (const k of Object.keys(e.out)) {
      const el = card.querySelector('[data-out="' + k + '"]');
      if (!el) { miss.push('output ' + k); continue; }
      got[k] = el.getAttribute('data-raw');
    }
    return { miss, got };
  }, [e]);
  if (r.err) return [r.err];
  const bad = r.miss.map(m => 'missing ' + m);
  for (const k of Object.keys(e.out)) {
    if (!(k in r.got)) continue;
    const want = Array.isArray(e.out[k]) ? e.out[k][0] : e.out[k], abs = Array.isArray(e.out[k]) ? e.out[k][1] : undefined, got = r.got[k];
    const ok = typeof want === 'number' ? (got !== null && got !== '' && close(Number(got), want, abs)) : got === want;
    if (!ok) bad.push(k + ': want ' + JSON.stringify(want) + ' got ' + JSON.stringify(got));
  }
  return bad;
}

async function runAll(p, examples) {
  const failures = [];
  for (const e of examples) {
    const bad = await runExample(p, e);
    if (bad.length) failures.push(e.c + ' ' + e.card + ' "' + e.name + '": ' + bad.join('; '));
  }
  return failures;
}
module.exports = { runAll };
