// Automated site checks (no network needed): every page loads without JS errors, internal links resolve,
// no horizontal scroll on a phone, buy buttons are disabled with empty config and wire up correctly when
// links are filled in, calculator math is right, support-email fallback points at the support form.
// Usage: node tools/test_site.mjs  → exits 1 on any failure; writes results to ops/qa/site-results.json
import { createRequire } from 'module'; import { fileURLToPath, pathToFileURL } from 'url';
import { join, dirname, relative } from 'path'; import { readdirSync, statSync, existsSync, mkdirSync, writeFileSync, readFileSync } from 'fs';
const require = createRequire(import.meta.url); const { chromium } = require('playwright');
const root = join(dirname(fileURLToPath(import.meta.url)), '..'); const site = join(root, 'site');
const pages = []; (function walk(d) { for (const f of readdirSync(d)) { const p = join(d, f); if (statSync(p).isDirectory()) walk(p); else if (f.endsWith('.html')) pages.push(p); } })(site);
const results = []; const ok = (name, pass, detail = '') => { results.push({ name, pass, detail }); if (!pass) console.log('FAIL', name, detail); };

const b = await chromium.launch();
// Block all external requests (fonts, analytics) so tests are deterministic offline.
const ctx = await b.newContext(); await ctx.route(/^https?:\/\//, r => r.abort());
for (const p of pages) {
  const rel = relative(site, p); const pg = await ctx.newPage(); const errs = [];
  pg.on('pageerror', e => errs.push(String(e)));
  await pg.setViewportSize({ width: 390, height: 844 });
  await pg.goto(pathToFileURL(p).href);
  ok(`${rel}: no JS errors`, errs.length === 0, errs.join(' | '));
  const sw = await pg.evaluate(() => document.documentElement.scrollWidth);
  ok(`${rel}: no horizontal scroll at 390px`, sw <= 390, `scrollWidth=${sw}`);
  const hrefs = await pg.evaluate(() => [...document.querySelectorAll('a[href]')].map(a => a.getAttribute('href')));
  for (const h of hrefs) {
    if (/^(https?:|mailto:|#)/.test(h) || h === '/') continue;
    let t = join(dirname(p), h.split('#')[0]); if (h.endsWith('/')) t = join(t, 'index.html');
    ok(`${rel}: link ${h}`, existsSync(t));
  }
  const bodyText = await pg.evaluate(() => document.body.innerText);
  ok(`${rel}: no unfilled legal placeholders`, !/\[(Owner|Business mailing|State)/.test(bodyText));
  const title = await pg.title(); ok(`${rel}: has title`, title.length > 5, title);
  ok(`${rel}: no old brand`, !/clearrise/i.test(await pg.content()));
  await pg.close();
}

// Buttons vs. the real config: a button with an empty link must be disabled; a configured one must point at it
const home = pathToFileURL(join(site, 'index.html')).href;
const cfgText = readFileSync(join(site, 'config.js'), 'utf8');
const cfgLinks = Object.fromEntries([...cfgText.matchAll(/^\s*(\w+):\s*"([^"]*)"/gm)].map(m => [m[1], m[2]]));
let pg = await ctx.newPage(); await pg.goto(home);
const btns = await pg.evaluate(() => [...document.querySelectorAll('[data-link]')].map(a => ({ l: a.dataset.link, href: a.getAttribute('href'), dis: a.getAttribute('aria-disabled') })));
const sellingOn = /sellingEnabled:\s*true/.test(cfgText);
console.log(`selling switch: sellingEnabled=${sellingOn}`);
for (const k of ['free', 'starter', 'system', 'pro']) {
  const mine = btns.filter(x => x.l === k);
  const paid = k !== 'free';
  const url = (paid && !sellingOn) ? '' : (cfgLinks[k] || '');
  ok(`button '${k}' present on homepage`, mine.length > 0);
  if (url) ok(`button '${k}' points at configured link ${url}`, mine.every(x => x.href === url && x.dis !== 'true'), JSON.stringify(mine));
  else ok(`button '${k}' disabled (link empty or selling off)`, mine.every(x => x.dis === 'true' && x.href === null), JSON.stringify(mine));
}
// Calculator: recompute from the page's own slider values and compare with what it displays
const calc = await pg.evaluate(() => {
  const v = id => +document.getElementById(id).value;
  return { calls: v('calls'), missed: v('missed'), book: v('book'), job: v('job'), quotes: v('quotes'), quote: v('quote'),
           risk: document.getElementById('r-risk').textContent, rec2: document.getElementById('r-rec2').textContent };
});
const money = n => '$' + Math.round(n).toLocaleString('en-US');
const exp = calc.calls * 4.33 * calc.missed / 100 * calc.book / 100 * calc.job;
ok('calculator: revenue at risk', calc.risk === money(exp), `${calc.risk} vs ${money(exp)}`);
ok('calculator: quote follow-up recovery', calc.rec2 === money(calc.quotes * 0.05 * calc.quote), calc.rec2);
await pg.close();

// Buy buttons: wired when config links are filled (simulate a filled config)
const cfg = cfgText.replace(/sellingEnabled:\s*false/, 'sellingEnabled: true').replace(/(free|starter|system|pro|club):\s*"[^"]*",/g, (m, k) => `${k}: "https://payhip.com/b/TEST-${k}",`);
pg = await ctx.newPage(); await pg.route('**/config.js', r => r.fulfill({ body: cfg, contentType: 'application/javascript' }));
await pg.goto(home);
const wired = await pg.evaluate(() => [...document.querySelectorAll('[data-link]')].filter(a => ['starter','system','pro','club','free'].includes(a.dataset.link)).map(a => ({ l: a.dataset.link, href: a.getAttribute('href') })));
ok('with selling switched on, buy buttons wire to their Payhip links', wired.every(x => x.href === `https://payhip.com/b/TEST-${x.l}`), JSON.stringify(wired));
await pg.close();

// Contact links: with supportEmail set, every [data-mail] is a mailto to it, and each page still offers the support form
const supportEmail = cfgLinks.supportEmail || '';
for (const page of ['support.html', 'legal/privacy.html', 'legal/terms.html', 'legal/refunds.html', 'legal/affiliates.html']) {
  pg = await ctx.newPage(); await pg.goto(pathToFileURL(join(site, page)).href);
  const r = await pg.evaluate(() => ({
    mail: [...document.querySelectorAll('[data-mail]')].map(a => ({ href: a.getAttribute('href'), text: a.textContent })),
    form: [...document.querySelectorAll('a')].some(a => a.getAttribute('href') === 'https://tally.so/r/db9DvD') }));
  if (supportEmail) ok(`${page}: contact links show ${supportEmail}`, r.mail.length > 0 && r.mail.every(m => m.href === 'mailto:' + supportEmail && m.text === supportEmail), JSON.stringify(r.mail));
  else ok(`${page}: contact links go to the live support form`, r.mail.length > 0 && r.mail.every(m => m.href === 'https://tally.so/r/db9DvD'), JSON.stringify(r.mail));
  ok(`${page}: support form still offered`, r.form);
  await pg.close();
}
pg = await ctx.newPage(); await pg.goto(pathToFileURL(join(site, 'partners.html')).href);
const apply = await pg.evaluate(() => [...document.querySelectorAll('a')].some(a => a.href === 'https://tally.so/r/KpVJZX'));
ok('partners page: apply button goes to the live partner form', apply);
await pg.close(); await b.close();

const failed = results.filter(r => !r.pass);
mkdirSync(join(root, 'ops', 'qa'), { recursive: true });
writeFileSync(join(root, 'ops', 'qa', 'site-results.json'), JSON.stringify({ ran: new Date().toISOString(), total: results.length, failed: failed.length, results }, null, 1));
console.log(`site checks: ${results.length - failed.length}/${results.length} passed`);
process.exit(failed.length ? 1 : 0);
