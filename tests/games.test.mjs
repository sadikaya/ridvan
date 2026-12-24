/* Opens every game at every level in a real browser, with the site's own security policy. */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const PUB = fileURLToPath(new URL('../public', import.meta.url)), HERE = fileURLToPath(new URL('.', import.meta.url));
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.png': 'image/png', '.webmanifest': 'application/manifest+json' };
/* The test page shows the site in a frame, so that one rule is loosened */
const CSP = fs.readFileSync(path.join(PUB, '_headers'), 'utf8').match(/Content-Security-Policy: (.+)/)[1].replace("frame-ancestors 'none'", "frame-ancestors 'self'");
const browser = [process.env.BROWSER, 'google-chrome', 'chromium', 'firefox'].filter(Boolean)
  .map(b => path.isAbsolute(b) ? b : (process.env.PATH || '').split(path.delimiter).map(d => path.join(d, b)).find(p => fs.existsSync(p))).find(Boolean);

test('every game opens at every level, in both languages', { timeout: 90000, skip: browser || process.env.CI ? false : 'no Chrome or Firefox found' }, async () => {
  assert.ok(browser, 'no browser found');
  let report;
  const done = new Promise(r => { report = r; });
  const server = http.createServer((q, s) => {
    const p = new URL(q.url, 'http://x').pathname;
    if (q.method === 'POST') { let b = ''; q.on('data', d => { b += d; }); q.on('end', () => { s.writeHead(204).end(); report(JSON.parse(b)); }); return; }
    const own = p === '/tests.html', file = own ? path.join(HERE, 'games.html') : path.join(PUB, p === '/' ? 'index.html' : path.normalize(p));
    fs.readFile(file, (err, data) => {
      if (err) return s.writeHead(404).end();
      s.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-store', ...(own ? {} : { 'Content-Security-Policy': CSP }) }).end(data);
    });
  });
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  const url = `http://127.0.0.1:${server.address().port}/tests.html`, profile = fs.mkdtempSync(path.join(os.tmpdir(), 'ridvan-browser-'));
  const args = /firefox/.test(browser) ? ['--headless', '--no-remote', '--profile', profile, url] : ['--headless=new', '--no-first-run', '--disable-gpu', `--user-data-dir=${profile}`, url];
  const child = spawn(browser, args, { stdio: 'ignore' }), gone = new Promise(r => { child.once('close', r); child.once('error', r); });
  let timer;
  try {
    const out = await Promise.race([done, gone.then(() => { throw new Error('the browser closed too early'); }), new Promise((_, no) => { timer = setTimeout(no, 75000, new Error('no answer from the browser')); })]);
    assert.deepEqual(out.problems, []);
    assert.equal(out.opened, 76);
  } finally {
    clearTimeout(timer); child.kill(); await gone; server.closeAllConnections(); server.close();
    fs.rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
  }
});
