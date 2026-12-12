// Browser test: the web wallet's "Напечатать оригами-кошелёк" button prints
// the wallet's own key. Needs Node + Playwright and a regtest node serving the wallet:
//   bitcoind -regtest -btqforkheight=1 -btqquantumheight=1 -listen=0 \
//     -btqwallet=contrib/btq-wallet/web -rpcport=PORT -rpcuser=u -rpcpassword=p
//   node test-origami-print.js PORT
'use strict';
const assert = require('assert');
const { chromium } = require('playwright');
const port = process.argv[2];
if (!port) { console.error('usage: node test-origami-print.js PORT'); process.exit(2); }
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext(); const p = await ctx.newPage();
  const errs = []; p.on('pageerror', (e) => errs.push('wallet: ' + e.message));
  await p.goto(`http://127.0.0.1:${port}/btqwallet/`);
  await p.click('#create'); await p.waitForSelector('#backup:not(.hidden)');
  const words = (await p.textContent('#seedText')).match(/\d+\. ([a-z]+)/g).map((x) => x.split(' ')[1]);
  await p.click('#backupDone'); await p.fill('#pw1', 'pass1234'); await p.fill('#pw2', 'pass1234'); await p.click('#setpwBtn');
  await p.waitForSelector('#wallet:not(.hidden)');
  await p.waitForFunction(() => document.getElementById('address').textContent.includes('1z'));
  const addr = await p.textContent('#address');
  p.on('dialog', (d) => d.accept('pass1234'));
  const [tab] = await Promise.all([ctx.waitForEvent('page'), p.click('#printOrigami')]);
  tab.on('pageerror', (e) => errs.push('origami: ' + e.message));
  await tab.waitForFunction((a) => document.getElementById('addr').textContent === a, addr, { timeout: 15000 });
  assert.equal(await tab.$eval('#newKey', (e) => getComputedStyle(e.parentElement).display), 'none', 'no new key in this mode');
  await tab.click('.animal >> nth=0');
  const text = await tab.$$eval('#pages svg', (s) => s.map((x) => x.textContent).join(' '));
  assert(words.every((w) => text.includes(w)), 'all 24 words on the sheet');
  assert.equal(await tab.$$eval('#pages svg.page', (x) => x.length), 2);
  assert.deepEqual(errs, []);
  console.log('ok  origami print of the wallet key:', addr);
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });
