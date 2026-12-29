import assert from 'node:assert/strict';
import { createServer } from 'vite';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

const server = await createServer({ server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom' });
try {
  const { default: App } = await server.ssrLoadModule('/src/App.tsx');
  const html = renderToStaticMarkup(createElement(App));
  assert.equal((html.match(/<h1\b/g) || []).length, 1);
  assert.equal((html.match(/<main\b/g) || []).length, 1);
  assert.equal((html.match(/class="project-card"/g) || []).length, 5);
  for (const name of ['Grind Arena', 'GitQuest', 'RepoMind', 'MicroIntern', 'GhostMode']) assert.ok(html.includes(name));
  assert.ok(html.includes('href="https://ghostmode-nine.vercel.app/"'));
  const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]));
  for (const match of html.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.has(match[1]), 'Missing anchor ' + match[1]);
  assert.ok(html.includes('aria-live="polite"'));
  assert.ok(html.includes('aria-label="Primary navigation"'));
  console.log('PASS: headings, landmarks, project content, anchor targets and accessibility labels');
} finally {
  await server.close();
}
