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
 for(const collection of ['profiles','games','reviews','comments','activity','tierLists','notifications','achievements'])assert.match(text,new RegExp(`export const ${collection}\\s*=`));
 assert.match(text,/reply-01/);assert.match(text,/reactions/);assert.match(text,/followers/);
});
test('simulated interactions stay in volatile memory and cover social and profile flows',()=>{
 const state=readFileSync(new URL('../../src/lab/services/demo-state.ts',import.meta.url),'utf8');
 const ui=readFileSync(new URL('../../src/lab/ui/demo-interactions.ts',import.meta.url),'utf8');
 const comments=readFileSync(new URL('../../src/services/comments.ts',import.meta.url),'utf8');
 assert.match(state,/volatileStore\.write/);assert.match(state,/seedComments/);assert.match(state,/toggleFollow/);
 assert.match(state,/const memory = new Map/);
 assert.doesNotMatch(state,/localStorage|sessionStorage|fetch\s*\(/);
 for(const action of ['toggleReaction','openComments','data-651tab','data-lab-follow','achievementsMarkup'])assert.ok(ui.includes(action),action);
 assert.match(comments,/if \(local\) \{[\s\S]*community\.demoProfile\?\./);
});
test('Design Lab exposes controls, comparison, experiment management, and export',()=>{
 const source=readFileSync(new URL('../../src/lab/core/design-lab.ts',import.meta.url),'utf8');
 for(const text of ['Typography','Layout','Animation','Appearance','data-action="compare"','data-action="duplicate"','data-action="rename"','data-action="approve"','data-action="export-package"','data-action="settings-export"','data-action="settings-import"','Export Design Settings','data-reset-token','data-reset-group','Reset all settings','window.confirm','componentOverrides','data-scope','application/json','text/markdown','productionCommit'])assert.ok(source.includes(text),text);
});
test('Stage 3 exports only design settings and imports them with schema and value validation',async()=>{
 const source=readFileSync(new URL('../../src/lab/core/design-settings.ts',import.meta.url),'utf8');
 assert.doesNotMatch(source,/localStorage|sessionStorage|fetch\s*\(/);
 const {createDesignSettings,parseDesignSettings}=await import('../../app/lab/core/design-settings.js');
 const {cloneBaseline}=await import('../../app/lab/tokens/baseline.js');
 const baseline=cloneBaseline();
 const overrides={'Game card':structuredClone(baseline)};
 overrides['Game card'].color.accent='#123456';
 const document=createDesignSettings(baseline,overrides);
 assert.equal(document.format,'playprint-lab-design-settings');
 assert.equal(document.configurationVersion,1);
 assert.ok(document.settings['color.accent'].name);
 assert.equal(document.componentOverrides['Game card']['color.accent'].value,'#123456');
 assert.doesNotMatch(JSON.stringify(document),/fictional|sample-data|application code|reviews|profiles/i);
 const restored=parseDesignSettings(JSON.stringify(document));
 assert.equal(restored.tokens.color.accent,baseline.color.accent);
 assert.equal(restored.overrides['Game card'].color.accent,'#123456');
 assert.throws(()=>parseDesignSettings('{bad json'),/valid JSON/);
 const incompatible={...document,configurationVersion:99};
 assert.throws(()=>parseDesignSettings(JSON.stringify(incompatible)),/Unsupported settings version/);
 const invalid=structuredClone(document);invalid.settings['layout.columns'].value=99;
 assert.throws(()=>parseDesignSettings(JSON.stringify(invalid)),/supported range/);
 const unknown=structuredClone(document);unknown.componentOverrides['Unexpected scope']={};
 assert.throws(()=>parseDesignSettings(JSON.stringify(unknown)),/Unknown component scope/);
 const otherFoundation={...document,productionFoundation:{version:'V7.0.0',commit:'abc'}};
 assert.match(parseDesignSettings(JSON.stringify(otherFoundation)).warning,/different production foundation/);
});
test('Design Lab reset paths restore all settings while preserving isolated individual resets',()=>{
 const lab=readFileSync(new URL('../../src/lab/core/design-lab.ts',import.meta.url),'utf8');
 assert.match(lab,/name==='reset-all'[\s\S]*?reducedMotion=matchMedia\('\(prefers-reduced-motion: reduce\)'\)\.matches[\s\S]*?lab-reduced/);
 assert.match(lab,/if\(name==='reset-token'\)[\s\S]*?if\(path==='theme\.mode'\)setTheme\('dark'\)/);
});
test('Phase 5 documentation covers architecture, tokens, and production isolation',()=>{
 const system=readFileSync(new URL('../../DESIGN_SYSTEM.md',import.meta.url),'utf8');
 const tokens=readFileSync(new URL('../../DESIGN_TOKEN_REFERENCE.md',import.meta.url),'utf8');
 const project=readFileSync(new URL('../../PROJECT_INDEX.md',import.meta.url),'utf8');
 for(const phrase of ['Production integration process','sessionStorage','visual audit notes'])assert.ok(system.includes(phrase),phrase);
 for(const token of ['color.accent','type.size','layout.spacing','size.artworkWidth','motion.duration'])assert.ok(tokens.includes(token),token);
 for(const phrase of ['DESIGN_SYSTEM.md','DESIGN_TOKEN_REFERENCE.md','JacobHeiner/PlayPrint-Lab'])assert.ok(project.includes(phrase),phrase);
});
test('Stage 1 exposes a persistent Lab tab and fictional side-by-side gallery',()=>{
 const shell=readFileSync(new URL('../../src/ui/shell.ts',import.meta.url),'utf8');
 const lab=readFileSync(new URL('../../src/lab/core/design-lab.ts',import.meta.url),'utf8');
 assert.match(shell,/class="lab-nav-tab\$\{labOpen \? ' active' : ''\}" data-action="open"/);
 assert.match(shell,/aria-expanded="\$\{labOpen\}"/);
 assert.match(lab,/document\.body\.insertAdjacentHTML/);
 assert.match(lab,/data-design-scope="Game card"/);
 for(const item of ['GAME CARD','PROFILE HEADER','POPUP & DROPDOWN','COMMENTS & REPLIES','Compare with V6.11.10'])assert.ok(lab.includes(item),item);
});
test('Stage 2 central tokens connect controls to supported application screens and gallery previews',()=>{
 const baseline=readFileSync(new URL('../../src/lab/tokens/baseline.ts',import.meta.url),'utf8');
 const mapping=readFileSync(new URL('../../src/lab/tokens/css-variables.ts',import.meta.url),'utf8');
 const adapter=readFileSync(new URL('../../src/lab/adapters/application-preview.ts',import.meta.url),'utf8');
 const styles=readFileSync(new URL('../../styles/lab/application-preview.css',import.meta.url),'utf8');
 const lab=readFileSync(new URL('../../src/lab/core/design-lab.ts',import.meta.url),'utf8');
 for(const token of ['color:', 'type:', 'layout:', 'size:', 'effects:', 'motion:', 'theme:'])assert.ok(baseline.includes(token),token);
 for(const variable of ['--lab-app-background','--lab-app-surface','--lab-app-accent','--lab-app-padding','--lab-app-radius','--lab-app-artwork-width','--lab-app-icon-size','--lab-app-button-scale','--lab-app-font-scale','--lab-app-motion-duration'])assert.ok(mapping.includes(variable),variable);
 for(const scope of ['Game card','Review card','Profile element','Navigation bar','Dialog & dropdown','Comments & replies','Notification & activity'])assert.ok(adapter.includes(`'${scope}'`),scope);
 assert.match(adapter,/lab-design-preview/);
 assert.match(adapter,/originalTheme/);
 assert.match(adapter,/html\.dataset\.theme = tokens\.theme\.mode/);
 assert.match(styles,/html\.lab-design-preview/);
 for(const variable of ['--pp646page','--pp646card','--pp646ink','font-size: var\(--lab-font-size\)','background-color: var\(--pp646card\)','--lab-app-font-scale'])assert.ok(styles.includes(variable),variable);
 assert.match(lab,/applyApplicationPreview\(tokens,currentScope,overrides\)/);
 assert.match(lab,/data-output="\$\{path\}"/);
 assert.match(registry.entries.find(x=>x.id==='lab.tokens.application-preview').sourceFiles.join(' '),/application-preview/);
});
