const { webkit, chromium, devices } = require('playwright');
const path = require('path');
const URL = 'file://' + path.resolve(__dirname, '..', 'guide.html');
const CALC_TESTS = path.resolve(__dirname, '..', '..', 'calc', 'tests') + '/';
const EX = require(CALC_TESTS + 'course_examples.js');
const { runAll } = require(CALC_TESTS + 'course_runner.js');
(async () => {
  let bad = 0;
  for (const [name, bt, opts] of [['webkit-iphone15', webkit, devices['iPhone 15']], ['chromium-1366', chromium, { channel: 'chrome', viewport: { width: 1366, height: 900 } }]]) {
    const b = await bt.launch(opts.channel ? { channel: opts.channel } : {});
    const p = await (await b.newContext(opts)).newPage();
    await p.goto(URL);
    await p.locator('#vsCalc').click();
    await p.waitForTimeout(300);
    const f = await runAll(p, EX);
    console.log(`${f.length ? 'FAIL' : 'PASS'} ${name}: ${EX.length - f.length}/${EX.length} course examples (${new Set(EX.map(e => e.c)).size} calculation types) on the merged file`);
    f.slice(0, 10).forEach(x => console.log('  ' + x));
    bad += f.length;
    await b.close();
  }
  process.exit(bad ? 1 : 0);
})();
