import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const registry=JSON.parse(readFileSync(new URL('../../src/lab/registry/design-registry.json',import.meta.url),'utf8'));
test('design registry has stable complete entries and a production foundation',()=>{
  assert.equal(registry.foundation.productionVersion,'V6.11.10');
  assert.equal(registry.foundation.productionCommit,'ccc724b684a3e930d509a39816d54deb9fe6c49f');
  assert.ok(registry.entries.length>=7);
  const ids=new Set();
  for(const item of registry.entries){assert.ok(item.id&&item.name&&item.description&&item.category&&item.status);assert.ok(['Draft','Experimental','Approved','Archived'].includes(item.status));assert.ok(Array.isArray(item.sourceFiles)&&Array.isArray(item.dependencies)&&Array.isArray(item.designTokens));assert.ok(item.productionVersion&&item.integrationRequirements&&item.knownLimitations&&item.validation);assert.ok(!ids.has(item.id));ids.add(item.id);}
});
test('fictional fixtures cover requested social data without durable storage',()=>{
 const text=readFileSync(new URL('../../src/lab/fixtures/sample-data.ts',import.meta.url),'utf8');
 for(const collection of ['profiles','games','reviews','comments','activity','tierLists'])assert.match(text,new RegExp(`export const ${collection}\\s*=`));
 assert.match(text,/reply-01/);assert.match(text,/reactions/);assert.match(text,/followers/);
});
test('Design Lab exposes controls, comparison, experiment management, and export',()=>{
 const source=readFileSync(new URL('../../src/lab/core/design-lab.ts',import.meta.url),'utf8');
 for(const text of ['Typography','Layout','Animation','Appearance','data-action="compare"','data-action="duplicate"','data-action="rename"','data-action="approve"','data-action="export"','data-reset-token','data-reset-group','componentOverrides','data-scope','application/json','text/markdown','productionCommit'])assert.ok(source.includes(text),text);
});
