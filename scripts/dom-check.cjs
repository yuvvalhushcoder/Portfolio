const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const { JSDOM, VirtualConsole } = require(process.env.JSDOM_MODULE || 'jsdom');
const dist = path.resolve(__dirname, '../dist');
const html = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const errors = [];
const consoleBridge = new VirtualConsole();
consoleBridge.on('jsdomError', error => errors.push(error.message));
const dom = new JSDOM(html, { url: 'https://portfolio.test/', runScripts: 'outside-only', virtualConsole: consoleBridge });
const { window } = dom;
// outside-only mode parses noscript content that a scripting-enabled browser hides.
window.document.querySelectorAll('noscript').forEach(node => node.remove());
const script = window.document.querySelector('script[type="module"]').getAttribute('src');
window.eval(fs.readFileSync(path.join(dist, script), 'utf8'));
const wait = () => new Promise(resolve => setTimeout(resolve, 30));
(async () => {
  await wait();
  const doc = window.document;
  assert.equal(doc.querySelectorAll('h1').length, 1);
  assert.equal(doc.querySelectorAll('main').length, 1);
  assert.equal(doc.querySelectorAll('.project-card').length, 5);
  assert.equal(doc.querySelectorAll('.skill-card').length, 4);
  for (const link of doc.querySelectorAll('a[href^="#"]')) {
    assert.ok(doc.getElementById(link.getAttribute('href').slice(1)), 'Missing target ' + link.getAttribute('href'));
  }
  const demo = doc.querySelector('.terminal-button');
  demo.click(); await wait();
  assert.match(doc.querySelector('[aria-live="polite"]').textContent, /connects both branches/);
  demo.click(); await wait();
  assert.match(doc.querySelector('[aria-live="polite"]').textContent, /Try merging/);
  const menu = doc.querySelector('.menu-toggle');
  menu.click(); await wait();
  assert.equal(menu.getAttribute('aria-expanded'), 'true');
  doc.querySelector('#primary-nav a').click(); await wait();
  assert.equal(menu.getAttribute('aria-expanded'), 'false');
  assert.deepEqual(errors, []);
  console.log('PASS: rendered structure, 5 projects, 4 skill groups, anchors, demo merge/reset, menu toggle, no DOM errors');
  window.close();
})().catch(error => { console.error(error); window.close(); process.exitCode = 1; });
