import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read = path => readFileSync(new URL(`../../${path}`, import.meta.url), 'utf8');
test('sandbox CSP limits requests to same origin and blocks remote execution', () => {
  const html=read('index.html');
  for(const rule of ["connect-src 'self'","img-src 'self'","script-src 'self'","form-action 'self'","frame-src 'none'","object-src 'none'"]) assert.ok(html.includes(rule),rule);
});
test('bootstrap uses memory-only app state and does not start account integrations', () => {
  const main=read('src/main.ts');
  assert.match(main,/preventPersistentStorage\(\)/);
  assert.match(main,/session\.storage = volatileStore/);
  assert.doesNotMatch(main,/connectFirebaseAuth|initializeAuthState|firebase/i);
  const store=read('src/lab/core/session-store.ts');
  assert.match(store,/this !== window\.localStorage/);
});
test('production network endpoints and deployment configuration are absent', () => {
  const sources=['src/services/auth.ts','src/services/catalog.ts','src/ui/feedback.ts','index.html'].map(read).join('\n');
  const pkg=JSON.parse(read('package.json'));assert.equal(pkg.dependencies?.firebase,undefined);assert.equal(pkg.devDependencies.firebase,'10.14.1');
  for(const pattern of [/workers\.dev/i,/formspree\.io/i,/firebaseapp\.com/i,/gstatic\.com\/firebase/i,/playprint-4fae8/i,/jacobheiner\.github\.io\/PlayPrint/i]) assert.doesNotMatch(sources,pattern);
});
test('Lab release version matches its independent manifest identity', () => {
  const html=read('index.html'),manifest=JSON.parse(read('manifest.webmanifest'));
  const pkg=JSON.parse(read('package.json'));
  const version=read('src/ui/release-notes.ts').match(/\[\s*['"](\d+\.\d+\.\d+)['"]/)[1];
  assert.equal(pkg.version,version);
  assert.match(html,new RegExp(`<title>PlayPrint Lab V${version.replaceAll('.','\\.')}<\\/title>`));
  assert.equal(manifest.name,'PlayPrint Lab');
  assert.equal(manifest.id,'./?app=playprint-lab');
});
