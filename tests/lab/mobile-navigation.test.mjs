import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

test('Lab launch avoids automatic modal prompts that block all navigation', async () => {
  const { shouldShowAutomaticModal } = await import('../../app/lab/core/launch-policy.js');
  const main = readFileSync(new URL('../../src/main.ts', import.meta.url), 'utf8');
  const shell = readFileSync(new URL('../../src/ui/shell.ts', import.meta.url), 'utf8');
  const tips = readFileSync(new URL('../../src/ui/tier-lists.ts', import.meta.url), 'utf8');
  const releaseNotes = readFileSync(new URL('../../src/ui/release-notes.ts', import.meta.url), 'utf8');

  assert.equal(shouldShowAutomaticModal(true), false);
  assert.equal(shouldShowAutomaticModal(false), true);
  assert.ok(main.indexOf("document.documentElement.dataset.lab = 'true'") < main.indexOf('startApplication();'));
  assert.match(shell, /shouldShowAutomaticModal\(document\.documentElement\.dataset\.lab === 'true'\)/);
  assert.match(tips, /shouldShowAutomaticModal\(document\.documentElement\.dataset\.lab === 'true'\)/);
  assert.match(releaseNotes, /closest<HTMLElement>\('\.pp635version'\)/);
});
