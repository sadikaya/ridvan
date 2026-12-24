/* Checks the files without a browser: links, the offline list, generated pages and the service worker. */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import vm from 'node:vm';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url)), PUB = path.join(ROOT, 'public');
const files = dir => fs.readdirSync(dir, { recursive: true }).filter(f => fs.statSync(path.join(dir, f)).isFile()).sort();
const sw = fs.readFileSync(path.join(PUB, 'sw.js'), 'utf8');

/* Runs sw.js with a pretend network and cache */
const worker = ({ network, stored = {}, slow = 4000 }) => {
  const on = {}, cache = new Map(Object.entries(stored));
  const c = { match: async k => cache.get(k), put: async (k, r) => { cache.set(k, r); } };
  const ctx = vm.createContext({ self: { addEventListener: (n, f) => { on[n] = f; } }, location: { origin: 'https://x' }, URL, Promise,
    caches: { open: async () => c }, fetch: network, Response: { redirect: to => ({ redirect: to }) },
    setTimeout: (f, ms, ...a) => { assert.equal(ms, slow); return setTimeout(f, 30, ...a); } });
  vm.runInContext(sw + '\nself.FILES = FILES;', ctx);
  return { cache, FILES: [...ctx.self.FILES], waits: [], get(p, mode = 'no-cors') {
    let out; on.fetch({ request: { url: 'https://x' + p, method: 'GET', mode }, respondWith: r => { out = r; }, waitUntil: w => this.waits.push(w) }); return out;
  } };
};
const res = body => ({ ok: true, body, clone() { return this; } });
const later = (ms, v) => new Promise(r => setTimeout(r, ms, v));

test('everything the front page loads is in the offline list, and the list exists', () => {
  const { FILES } = worker({ network: async () => res('') }), html = fs.readFileSync(path.join(PUB, 'index.html'), 'utf8');
  for (const f of FILES) assert.ok(fs.existsSync(path.join(PUB, f === '/' ? 'index.html' : f)), `${f} is missing`);
  const used = [...html.matchAll(/<(?:script|link)[^>]*?(?:src|href)="(?!https?:)([^"]+)"/g)].map(m => '/' + m[1]);
  assert.ok(used.length > 15);
  for (const f of used) assert.ok(FILES.includes(f), `${f} is not in the list in sw.js`);
});

test('service worker: network first, saved copy when slow or offline', async () => {
  const js = '/js/main.js', off = async () => { throw new Error('offline'); };
  let w = worker({ network: async () => res('new'), stored: { [js]: res('old') } });
  assert.equal((await w.get(js)).body, 'new');
  assert.equal(w.cache.get(js).body, 'new');

  w = worker({ network: () => later(90, res('new')), stored: { [js]: res('old') } });
  assert.equal((await w.get(js)).body, 'old');
  await Promise.all(w.waits);
  assert.equal(w.cache.get(js).body, 'new', 'the slow download is still saved');

  w = worker({ network: () => later(90, res('new')) });
  assert.equal((await w.get(js)).body, 'new', 'nothing saved: wait for the network');

  w = worker({ network: off, stored: { '/': res('home') } });
  assert.equal((await w.get('/?lang=en', 'navigate')).body, 'home');
  assert.equal((await w.get('/spil/', 'navigate')).redirect, '/');
  await assert.rejects(w.get('/images/share-da.jpg'), /offline/);
});

test('links between pages lead somewhere', () => {
  for (const f of files(PUB).filter(f => f.endsWith('.html'))) {
    for (const [, link] of fs.readFileSync(path.join(PUB, f), 'utf8').matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
      const p = link.split(/[?#]/)[0];
      assert.ok(fs.existsSync(path.join(PUB, p.endsWith('/') ? p + 'index.html' : p)), `${f} links to ${link}`);
    }
  }
});

test('generated pages are up to date (otherwise run: npm run pages)', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ridvan-pages-'));
  try {
    for (const d of ['public', 'scripts']) fs.cpSync(path.join(ROOT, d), path.join(dir, d), { recursive: true });
    execFileSync(process.execPath, [path.join(dir, 'scripts/pages.mjs')]);
    const out = path.join(dir, 'public');
    assert.deepEqual(files(out), files(PUB));
    for (const f of files(PUB)) assert.ok(fs.readFileSync(path.join(out, f)).equals(fs.readFileSync(path.join(PUB, f))), `${f} is out of date`);
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
});
