const { webkit, chromium } = require('playwright');
const URL = 'file://' + require('path').resolve(__dirname, '..', 'guide.html');
const OUT = __dirname + '/round3/';
require('fs').mkdirSync(OUT, { recursive: true });
(async () => {
  for (const [name, type, opts] of [['chromium', chromium, { channel: 'chrome' }], ['webkit', webkit, {}]]) {
    const b = await type.launch(opts);
    const p = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
    await p.goto(URL); await p.waitForTimeout(400);
    await p.screenshot({ path: OUT + name + '-1440-top.png' });
    await p.locator('#finder summary').click(); await p.waitForTimeout(300);
    await p.screenshot({ path: OUT + name + '-1440-finder.png' });
    await p.locator('#finder summary').click();
    await p.evaluate(() => GuideSearch.run('elasticity')); await p.waitForTimeout(500);
    await p.screenshot({ path: OUT + name + '-1440-pillbar.png' });
    await p.evaluate(() => GuideSearch.clear());
    await p.evaluate(() => { location.hash = '#calc/m3-two-part-tariff-wtp'; }); await p.waitForTimeout(700);
    await p.screenshot({ path: OUT + name + '-1440-calc-badge.png' });
    await p.evaluate(() => { location.hash = '#calc/m2-regression'; }); await p.waitForTimeout(700);
    await p.screenshot({ path: OUT + name + '-1440-regression.png' });
    await b.close();
  }
})();
