import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
test('weighted production scoring foundation remains in the sandbox',()=>{
 const source=readFileSync(new URL('../../src/domain/scoring.ts',import.meta.url),'utf8');
 assert.match(source,/export function calculatedScore/);
 assert.match(source,/export function score/);
 assert.match(source,/personalAdjustment/);
});
test('base production layouts and theme styles remain present',()=>{
 for(const path of ['styles/base.css','styles/appearance.css','src/ui/shell.ts','src/ui/reviews.ts','src/ui/tier-lists.ts'])assert.ok(readFileSync(new URL(`../../${path}`,import.meta.url),'utf8').length>1000,path);
});
