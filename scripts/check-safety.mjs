import { execFileSync } from 'node:child_process';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { isAuthorizedExecutionTarget, LAB_REPOSITORY, repositoryFromGitRemote } from './repository-identity.mjs';
const run = (...args) => execFileSync('git', args, { encoding: 'utf8' }).trim();
const fail = message => { console.error(`SAFETY CHECK FAILED: ${message}`); process.exitCode = 1; };
try {
  const origin = run('remote','get-url','origin');
  if (repositoryFromGitRemote(origin) !== LAB_REPOSITORY) fail('origin must resolve to JacobHeiner/PlayPrint-Lab on github.com');
  const inActions = process.env.GITHUB_ACTIONS === 'true';
  const target = {
    inActions,
    repository: process.env.GITHUB_REPOSITORY,
    ref: process.env.GITHUB_REF,
    branch: inActions ? '' : run('branch','--show-current'),
  };
  if (!isAuthorizedExecutionTarget(target)) {
    fail(inActions
      ? 'GitHub Actions must target JacobHeiner/PlayPrint-Lab refs/heads/main'
      : 'branch must be main');
  }
} catch { fail('unable to verify the Lab repository and branch'); }
for (const path of ['firebase.json','firestore.rules','firestore.indexes.json']) if (existsSync(path)) fail(`production service config remains: ${path}`);
if (existsSync('.github/workflows')) { const entries=readdirSync('.github/workflows').filter(x=>x!=='.DS_Store'); if(entries.length!==1||entries[0]!=='lab-pages.yml') fail('only the dedicated Lab Pages workflow may exist'); const workflow=readFileSync('.github/workflows/lab-pages.yml','utf8'); for(const required of ['branches: [main]','pages: read','actions/configure-pages@v5','actions/upload-pages-artifact@v4','actions/deploy-pages@v4','npm run check:safety']) if(!workflow.includes(required)) fail(`Lab deployment workflow is missing ${required}`); if(/JacobHeiner\/PlayPrint(?!-Lab)/i.test(workflow)) fail('production repository referenced by workflow'); }
const pkg=JSON.parse(readFileSync('package.json','utf8'));
const releaseVersion=readFileSync('src/ui/release-notes.ts','utf8').match(/\[\s*['"](\d+\.\d+\.\d+)['"]/ )?.[1];
if (pkg.name!=='playprint-lab'||pkg.version!==releaseVersion) fail('package identity or independent release version mismatch');
if (pkg.dependencies?.firebase || pkg.dependencies?.['firebase-admin'] || pkg.devDependencies?.['firebase-admin']) fail('runtime cloud SDK dependency is present');
if (pkg.devDependencies?.firebase !== '10.14.1') fail('expected the pinned compile-time type package only');
const csp=readFileSync('index.html','utf8');
for (const rule of ["connect-src 'self'", "img-src 'self'", "script-src 'self'", "form-action 'self'", "frame-src 'none'"]) if (!csp.includes(rule)) fail(`missing restrictive CSP rule: ${rule}`);
if (!csp.includes('PlayPrint Lab') || !csp.includes('assets/lab/icon.svg') || !csp.includes('manifest.webmanifest')) fail('independent application identity is incomplete');
const files=[];
const walk=dir=>{for(const entry of readdirSync(dir,{withFileTypes:true})){const path=join(dir,entry.name);if(entry.isDirectory())walk(path);else if(/\.(ts|js|html|webmanifest|json)$/.test(path))files.push(path);}};
for(const dir of (process.argv.includes('--source-only')?['src']:['src','app'])) if(existsSync(dir))walk(dir);
const forbidden=[/playprint-api\.jaheiner18\.workers\.dev/i,/formspree\.io/i,/firebaseapp\.com/i,/firebasestorage\.app/i,/gstatic\.com\/firebase/i,/playprint-4fae8/i,/jacobheiner\.github\.io\/PlayPrint/i,/https?:\\?\/\\?\/(?:www\.)?igdb\.com/i];
for(const file of files){const body=readFileSync(file,'utf8');for(const pattern of forbidden)if(pattern.test(body))fail(`prohibited production endpoint or identity in ${file}: ${pattern}`);}
for(const f of files.filter(x=>x.endsWith('.js')||x.endsWith('.ts'))){const body=readFileSync(f,'utf8');if(/(?:fetch|XMLHttpRequest|WebSocket|EventSource)\s*\(\s*['"`]https?:/i.test(body))fail(`direct external network API in ${f}`);if(/import\s*\(\s*['"`]https?:/i.test(body))fail(`external dynamic import in ${f}`);}

if(process.exitCode)process.exit(process.exitCode);
console.log('Isolation check passed for JacobHeiner/PlayPrint-Lab on main.');
