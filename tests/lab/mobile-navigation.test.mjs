import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

test('Lab launch avoids the modal welcome dialog that blocks all navigation', async () => {
  const { shouldShowAutomaticWelcome } = await import('../../app/lab/core/launch-policy.js');
  const main = readFileSync(new URL('../../src/main.ts', import.meta.url), 'utf8');
  const shell = readFileSync(new URL('../../src/ui/shell.ts', import.meta.url), 'utf8');
  const releaseNotes = readFileSync(new URL('../../src/ui/release-notes.ts', import.meta.url), 'utf8');

  assert.equal(shouldShowAutomaticWelcome(true), false);
  assert.equal(shouldShowAutomaticWelcome(false), true);
  assert.ok(main.indexOf("document.documentElement.dataset.lab = 'true'") < main.indexOf('startApplication();'));
  assert.match(shell, /shouldShowAutomaticWelcome\(document\.documentElement\.dataset\.lab === 'true'\)/);
  assert.match(releaseNotes, /closest<HTMLElement>\('\.pp635version'\)/);
});
