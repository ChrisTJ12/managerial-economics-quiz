const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium, webkit, devices } = require('playwright');

const guide = pathToFileURL(path.resolve(__dirname, '..', 'guide.html')).href;

async function verify(name, engine, launch, device) {
  const browser = await engine.launch(launch);
  try {
    const context = await browser.newContext({ ...device, offline: engine === chromium });
    await context.route(/^https?:\/\//, route => route.abort());
    const page = await context.newPage();
    const errors = [];
    const requests = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('console', message => {
      if (message.type() === 'error' || message.type() === 'warning') errors.push(message.text());
    });
    page.on('request', request => {
      if (!/^(file:|data:)/.test(request.url())) requests.push(request.url());
    });
    await page.goto(guide);
    await page.waitForFunction(() => window.GuideViews && window.__calcReady);
    await page.evaluate(() => GuideViews.go('#%ED', false));

    const guideCheck = await page.evaluate(async () => {
      const problems = [];
      const panel = document.querySelector('#fp');
      const title = document.querySelector('#fpTitle');
      const body = document.querySelector('#fpBody');
      const modules = [...document.querySelectorAll('#gview .module')];
      const totals = [];
      const closed = () => new Promise(resolve => {
        if (!panel.open) resolve();
        else panel.addEventListener('close', resolve, { once: true });
      });
      for (const module of modules) {
        document.querySelector('.tn-mods [data-mod="' + module.id + '"]').click();
        if (location.hash !== '#' + module.id) problems.push(module.id + ' navigation');
        const sheet = module.querySelector('.fsheet');
        if (!sheet.open) sheet.querySelector('summary').click();
        if (!sheet.open || !sheet.querySelector('a[href]')) problems.push(module.id + ' formula sheet');
        const cards = [...module.querySelectorAll('.gcard')];
        totals.push(cards.length);
        for (const card of cards) {
          card.querySelector('.ctgl').click();
          if (!panel.open || GuidePanel.current() !== card || title.textContent !== card.querySelector('.ttl').textContent.trim()
              || !body.textContent.trim() || body.querySelector('.widget:not(.ready)')) problems.push(card.id + ' open');
          document.querySelector('#fpClose').click();
          await closed();
          if (GuidePanel.current() || body.children.length || document.documentElement.classList.contains('fp-open')) {
            problems.push(card.id + ' close');
          }
        }
      }
      const links = [...document.querySelectorAll('a[href^="#"]')];
      for (const link of links) {
        const hash = link.getAttribute('href');
        const id = hash.startsWith('#calc/') ? hash.slice(6) : hash.slice(1);
        if (!id || document.getElementById(id) || document.getElementById('calc-' + id) || GuidePanel.cardFor(hash)) continue;
        problems.push('broken link ' + hash);
      }
      return { totals, links: links.length, problems };
    });
    assert.equal(guideCheck.totals.length, 5);
    assert.deepEqual(guideCheck.problems, []);

    await page.goto(guide + '?check=rapid-navigation#m5');
    await page.locator('#m1-s1 .ctgl').click();
    await page.evaluate(() => {
      const next = document.querySelector('#fpNext');
      for (let i = 0; i < 5; i++) next.click();
    });
    await page.waitForFunction(() => location.hash === '#m1-6' && GuidePanel.current().id === 'm1-s6');
    await page.keyboard.press('Escape');
    await page.locator('#fp').waitFor({ state: 'hidden' });
    assert.equal(new URL(page.url()).hash, '#m5');

    await page.locator('#vsCalc').click();
    const calculators = await page.evaluate(() => {
      const problems = [];
      const cards = [...document.querySelectorAll('#cview .ccard')];
      for (const card of cards) {
        GuideViews.go('#calc/' + card.id);
        if (location.hash !== '#calc/' + card.id || !card.getClientRects().length) problems.push(card.id + ' route');
        const inputs = [...card.querySelectorAll('[data-in]:not([data-text]):not([data-keep])')];
        const first = inputs[0];
        const change = value => {
          first.value = value;
          first.dispatchEvent(new Event('input', { bubbles: true }));
        };
        const outputs = () => [...card.querySelectorAll('[data-out]')].map(e => e.getAttribute('data-raw'));
        card.querySelector('.reset').click();
        const example = JSON.stringify(outputs());
        if (!card.classList.contains('example')) problems.push(card.id + ' preset badge');
        if ([...card.querySelectorAll('.on, .pick, .ne, .br')].length) problems.push(card.id + ' answer marker');
        change('1e999');
        if (first.getAttribute('aria-invalid') !== 'true' || !outputs().every(value => value == null || value === '')) {
          problems.push(card.id + ' overflow validation');
        }
        card.querySelector('.clear').click();
        if (inputs.some(input => input.value !== '' || input.hasAttribute('aria-invalid'))
            || card.classList.contains('example') || !outputs().every(value => value == null || value === '')) {
          problems.push(card.id + ' Clear');
        }
        card.querySelector('.reset').click();
        if (JSON.stringify(outputs()) !== example) problems.push(card.id + ' Reset to example');
      }
      return { count: cards.length, problems };
    });
    assert.equal(calculators.count, 40);
    assert.deepEqual(calculators.problems, []);

    const set = async (id, inputs) => {
      for (const [key, value] of Object.entries(inputs)) await page.locator('#' + id + '__' + key).fill(value);
    };
    const read = (id, key) => page.locator('#' + id + ' [data-out="' + key + '"]').getAttribute('data-raw');
    await set('m4-cournot', { A: '100', B: '1', mc1: '10', mc2: '80' });
    assert.equal(await read('m4-cournot', 'q1'), '45');
    assert.equal(await read('m4-cournot', 'q2'), '0');
    assert.equal(await read('m4-cournot', 'P'), '55');
    await set('m4-cournot', { mc1: '80', mc2: '10' });
    assert.equal(await read('m4-cournot', 'q1'), '0');
    assert.equal(await read('m4-cournot', 'q2'), '45');
    await set('m4-tax-incidence', { a: '70', b: '2', c: '10', d: '1', t: '75' });
    assert.equal(await read('m4-tax-incidence', 'Q1'), '0');
    assert.equal(await read('m4-tax-incidence', 'rev'), '0');
    assert.equal(await read('m4-tax-incidence', 'dwl'), '600');
    assert.equal(await read('m4-tax-incidence', 'Pb'), '');
    await set('m2-economic-profit', { rev: '1.5e+3', cost: '500', opp: '100' });
    assert.equal(await read('m2-economic-profit', 'econ'), '900');
    assert.deepEqual(errors, []);
    assert.deepEqual(requests, []);
    console.log('PASS ' + name + ': ' + guideCheck.totals.join('/') + ' cards by module, '
      + guideCheck.links + ' internal links, ' + calculators.count + ' calculators, offline edge cases, no console errors');
  } finally {
    await browser.close();
  }
}

(async () => {
  const desktop = { viewport: { width: 1440, height: 900 } };
  await verify('Chrome', chromium, { channel: 'chrome' }, desktop);
  await verify('WebKit', webkit, {}, desktop);
  await verify('WebKit iPhone', webkit, {}, { ...devices['iPhone 15'], reducedMotion: 'reduce' });
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
