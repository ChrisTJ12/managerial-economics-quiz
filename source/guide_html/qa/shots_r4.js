const { chromium, webkit } = require('playwright');
const path = require('path');
const OUT = path.join(__dirname, 'r4') + '/';
require('fs').mkdirSync(OUT, { recursive: true });
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  for (const [name, eng, w, h] of [['chromium1440', chromium, 1440, 900], ['webkit1366', webkit, 1366, 800], ['chromium1024', chromium, 1024, 768]]) {
    const b = await eng.launch(name.startsWith('chromium') ? { channel: 'chrome' } : {});
    const p = await (await b.newContext({ viewport: { width: w, height: h } })).newPage();
    await p.goto('file://' + path.resolve(__dirname, '../guide.html'));
    for (const q of ['AVC', 'MC', 'TR/Q']) {
      await p.evaluate(q => { GuideViews.go('#'); GuideSearch.run(q); window.scrollTo(0, 0); }, q);
      await sleep(500);
      await p.screenshot({ path: OUT + `${name}-search-${q.replace('/', '')}.png` });
    }
    await p.evaluate(() => { GuideSearch.run('MC'); const m = document.querySelector('#gview .smore'); m.click(); });
    await sleep(400);
    await p.screenshot({ path: OUT + `${name}-search-MC-expanded.png` });
    await p.evaluate(() => { GuideSearch.clear(); GuideViews.go('#calc/m4-operate-shutdown'); });
    await sleep(600);
    for (const [k, v] of [['price', '80'], ['a', '25000'], ['b', '20'], ['c', '0.3']]) {
      await p.fill(`#m4-operate-shutdown__${k}`, v);
    }
    await p.evaluate(() => document.getElementById('m4-operate-shutdown').scrollIntoView({ block: 'start' }));
    await sleep(500);
    await p.evaluate(() => window.scrollBy(0, -90));
    await sleep(300);
    await p.screenshot({ path: OUT + `${name}-shutdown-corn.png` });
    await b.close();
  }
})();
