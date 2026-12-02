import { cloneBaseline } from '../tokens/baseline.js';
import { profiles, reviews, comments, games, activity, tierLists } from '../fixtures/sample-data.js';
import { pp635log } from '../../ui/release-notes.js';
import { applyDesignVariables } from '../tokens/css-variables.js';
import { applyApplicationPreview, setApplicationPreviewEnabled, setApplicationReducedMotion } from '../adapters/application-preview.js';
import { createDesignSettings, parseDesignSettings } from './design-settings.js';
const experiments = [{ id: 'experiment-starter', name: 'Starter exploration', status: 'Experimental', tokens: cloneBaseline(), overrides: {} }];
let activeId = experiments[0].id;
let tokens = cloneBaseline();
let currentScope = 'global';
let overrides = {};
let reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const scopes = ['Buttons & Icons', 'Game card', 'Segmented control', 'Review card', 'Profile element', 'Navigation bar', 'Dialog & dropdown', 'Comments & replies', 'Notification & activity'];
const baselineValue = (path) => { const [a, b] = path.split('.'); return cloneBaseline()[a][b]; };
const activeTokens = () => currentScope === 'global' ? tokens : (overrides[currentScope] ?? tokens);
const snapshot = () => { const e = experiments.find(x => x.id === activeId); if (e) {
    e.tokens = structuredClone(tokens);
    e.overrides = structuredClone(overrides);
} };
const groups = {
    Typography: [['Font size', 'type.size', 'range', 12, 24, 1], ['Font weight', 'type.weight', 'range', 300, 800, 100], ['Letter spacing', 'type.spacing', 'range', -1, 3, .1], ['Line height', 'type.line', 'range', 1, 2.2, .1]],
    Layout: [['Component spacing', 'layout.spacing', 'range', 4, 40, 1], ['Padding', 'layout.padding', 'range', 4, 40, 1], ['Margins', 'layout.margin', 'range', 0, 40, 1], ['Card padding', 'layout.cardPadding', 'range', 0, 28, 1], ['Card spacing', 'layout.cardSpacing', 'range', 0, 24, 1], ['Card margin', 'layout.cardMargin', 'range', 0, 24, 1], ['Card width', 'layout.cardWidth', 'range', 260, 660, 10], ['Corner radius', 'layout.radius', 'range', 0, 32, 1], ['Grid columns', 'layout.columns', 'range', 1, 4, 1]],
    Sizing: [['Button scale', 'size.buttonScale', 'range', .75, 1.5, .05], ['Icon size', 'size.icon', 'range', 12, 40, 1], ['Game artwork width', 'size.artworkWidth', 'range', 24, 88, 2]],
    Animation: [['Duration (ms)', 'motion.duration', 'range', 0, 900, 25], ['Press scale', 'motion.press', 'range', .85, 1, .01], ['Bounce scale', 'motion.bounce', 'range', 1, 1.2, .01]],
};
const colors = [['Accent', 'accent'], ['Background', 'background'], ['Surface', 'surface'], ['Text', 'text'], ['Muted text', 'muted'], ['Border', 'border']];
const themeColors = {
    dark: { background: '#181818', surface: '#17191f', text: '#eeeeee', muted: '#a0a0a0', border: '#343434' },
    light: { background: '#fafafa', surface: '#ffffff', text: '#222222', muted: '#626674', border: '#d9dce5' },
};
const categories = ['Buttons', 'Icons', 'Game cards', 'Segmented controls', 'Review cards', 'Profile headers', 'Navigation bars', 'Popups', 'Dropdown menus', 'Comments', 'Reactions', 'Notifications'];
const esc = (s) => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function get(path) { const [a, b] = path.split('.'); return activeTokens()[a][b]; }
function set(path, value) { if (currentScope !== 'global' && !overrides[currentScope])
    overrides[currentScope] = structuredClone(tokens); const [a, b] = path.split('.'); activeTokens()[a][b] = value; snapshot(); }
function setTheme(mode) { set('theme.mode', mode); for (const [name, value] of Object.entries(themeColors[mode]))
    set(`color.${name}`, value); }
function apply() {
    applyApplicationPreview(tokens, currentScope, overrides);
    setApplicationReducedMotion(reducedMotion);
    document.querySelectorAll('#lab-preview [data-design-scope]').forEach(el => { const v = overrides[el.dataset.designScope || '']; if (v)
        applyDesignVariables(el, v);
    else
        el.removeAttribute('style'); });
    renderPreview();
}
function controls() {
    const optionField = (label, path, value, options, attribute = 'data-token') => `<label class="lab-control"><span>${label}<output data-output="${path}">${esc(value)}</output></span><select ${attribute}="${path}">${options.map(([key, name]) => `<option value="${esc(key)}" ${value === key ? 'selected' : ''}>${esc(name)}</option>`).join('')}</select><button type="button" data-reset-token="${path}">Reset</button></label>`;
    const rows = Object.entries(groups).map(([name, items]) => `<fieldset><legend>${name}<button type="button" data-reset-group="${name}">Reset group</button></legend>${items.map(([label, path, , min, max, step]) => `<label class="lab-control"><span>${label}<output data-output="${path}">${get(path)}</output></span><input type="range" min="${min}" max="${max}" step="${step}" value="${get(path)}" data-token="${path}"><button type="button" data-reset-token="${path}">Reset</button></label>`).join('')}${name === 'Animation' ? `${optionField('Easing', 'motion.easing', String(activeTokens().motion.easing), ['ease', 'ease-in', 'ease-out', 'ease-in-out', 'cubic-bezier(.2,.8,.2,1)'].map(x => [x, x]))}<label class="lab-check"><input type="checkbox" data-reduced ${reducedMotion ? 'checked' : ''}> Respect reduced motion in previews</label>` : ''}</fieldset>`).join('');
    const scopeControl = `<label class="lab-control"><span>Apply controls to</span><output>${currentScope === 'global' ? 'All previews' : esc(currentScope)}</output><select data-scope><option value="global" ${currentScope === 'global' ? 'selected' : ''}>All previews</option>${scopes.map(x => `<option value="${esc(x)}" ${currentScope === x ? 'selected' : ''}>${esc(x)}</option>`).join('')}</select></label>`;
    const gradients = [['linear-gradient(135deg, #252b38, #171a21)', 'Soft slate'], ['none', 'None'], ['linear-gradient(135deg, #163c54, #252344)', 'Ocean'], ['linear-gradient(135deg, #a74826, #442657)', 'Sunset']];
    const shadows = [['0 8px 24px #0005', 'Soft'], ['none', 'None'], ['0 14px 38px #0009', 'Bold']];
    const fontFamilies = [['system-ui, sans-serif', 'System UI'], ['Inter, system-ui, sans-serif', 'Inter'], ['Georgia, serif', 'Georgia'], ['ui-monospace, monospace', 'Monospace']];
    const colorRows = `<fieldset><legend>Appearance <button type="button" data-reset-group="Appearance">Reset group</button></legend>${optionField('Theme', 'theme.mode', activeTokens().theme.mode, [['dark', 'Dark'], ['light', 'Light']], 'data-theme')}${optionField('Gradient', 'effects.gradient', String(activeTokens().effects.gradient), gradients)}${optionField('Shadow', 'effects.shadow', String(activeTokens().effects.shadow), shadows)}<label class="lab-control"><span>Border width <output data-output="effects.borderWidth">${activeTokens().effects.borderWidth}px</output></span><input type="range" min="0" max="4" step="1" value="${activeTokens().effects.borderWidth}" data-token="effects.borderWidth"><button type="button" data-reset-token="effects.borderWidth">Reset</button></label>${optionField('Font family', 'type.family', String(activeTokens().type.family), fontFamilies)}${colors.map(([label, key]) => `<label class="lab-color"><span>${label}</span><input type="color" value="${activeTokens().color[key]}" data-token="color.${key}"><output data-output="color.${key}">${activeTokens().color[key]}</output><button type="button" data-reset-token="color.${key}">Reset</button></label>`).join('')}</fieldset>`;
    return scopeControl + colorRows + rows;
}
function previewCard(review, compact = false) { return `<article class="lab-sample-card ${compact ? 'compact' : ''}"><div class="lab-review-head"><span class="lab-avatar">${review.author.split(' ').map(x => x[0]).join('')}</span><span><strong>${review.author}</strong><small>${review.time} · ${review.game}</small></span><b class="lab-score">${review.score}</b></div><p>${review.text}</p><div class="lab-reactions">${review.reactions.map(x => `<span>${x}</span>`).join('')} <small>♥ ${review.likes}</small></div></article>`; }
function renderPreview() {
    const host = document.querySelector('#lab-preview');
    if (!host)
        return;
    const sample = reviews[0], person = profiles[0], game = games[0], comment = comments[0];
    host.innerHTML = `<div class="lab-preview-toolbar"><span>COMPONENT GALLERY · LIVE PREVIEW</span><button type="button" data-action="compare">Compare with V6.11.10</button></div><div class="lab-preview-board"><div class="lab-preview-grid" style="grid-template-columns:repeat(var(--lab-columns),minmax(0,1fr))"><section class="lab-preview-component" data-design-scope="Buttons & Icons"><small>BUTTONS & ICONS</small><div class="lab-preview-row"><button class="lab-demo-primary">Start review <span>✦</span></button><button class="lab-demo-icon" aria-label="Like">♥</button><button class="lab-demo-quiet">View profile</button></div></section><section class="lab-preview-component" data-design-scope="Game card"><small>GAME CARD</small><article class="lab-game-card"><div class="lab-game-art" aria-hidden="true">${game.title.slice(0, 1)}</div><div><strong>${game.title}</strong><small>${game.platform} · ${game.genre}</small><span>Community score <b>${game.score}</b></span></div><button class="lab-demo-icon" aria-label="Open game">›</button></article></section><section class="lab-preview-component" data-design-scope="Segmented control"><small>SEGMENTED CONTROL</small><div class="lab-segment"><button class="selected">Friends</button><button>Global</button><button>Popular</button></div></section><section class="lab-preview-component" data-design-scope="Review card"><small>REVIEW CARD</small>${previewCard(sample)}</section><section class="lab-preview-component" data-design-scope="Profile element"><small>PROFILE HEADER</small><div class="lab-profile-preview"><span class="lab-avatar large">${person.avatar}</span><div><strong>${person.name}</strong><small>${person.handle} · ${person.followers} followers</small></div><button class="lab-demo-primary">Following</button></div></section><section class="lab-preview-component" data-design-scope="Navigation bar"><small>NAVIGATION BAR</small><div class="lab-bottom-nav"><b>⌂ Home</b><span>⌕ Find</span><span>▣ Backlog</span><span>◉ Profile</span></div></section><section class="lab-preview-component" data-design-scope="Dialog & dropdown"><small>POPUP & DROPDOWN</small><div class="lab-dialog-preview"><strong>Game added</strong><p>${game.title} is in your backlog.</p><button class="lab-demo-quiet">Cancel</button><button class="lab-demo-primary">Done</button></div><select><option>Sort by most recent</option><option>Highest score</option></select></section><section class="lab-preview-component" data-design-scope="Comments & replies"><small>COMMENTS & REPLIES</small><div class="lab-comment"><b>${comment.author}</b> ${comment.text}<small>↳ ${comment.replies[0].author}: ${comment.replies[0].text}</small></div><div class="lab-reactions">💛　👏　🔥　♥ 18</div></section><section class="lab-preview-component" data-design-scope="Notification & activity"><small>NOTIFICATION & ACTIVITY</small><div class="lab-notice">✦ ${activity[0].user} ${activity[0].detail}</div><div class="lab-notice muted">${tierLists[0].title} · ${tierLists[0].owner}</div></section><section class="lab-preview-component" data-design-scope="Review card"><small>EXPAND & COLLAPSE</small><details class="lab-expand"><summary>Show score breakdown</summary><p>Story 92 · Mechanics 88 · Music 96 · Overall 91</p></details></section></div></div>`;
}
function renderExperiments() {
    const list = document.querySelector('#lab-experiments');
    if (!list)
        return;
    list.innerHTML = `<div class="lab-exp-head"><strong>Experiments</strong><button data-action="new">＋ New</button></div><div class="lab-exp-list">${experiments.map(e => `<button class="lab-exp ${activeId === e.id ? 'active' : ''}" data-select="${e.id}"><span>${esc(e.name)}</span><small>${e.status}</small></button>`).join('')}</div><div class="lab-exp-actions"><button data-action="duplicate">Duplicate</button><button data-action="rename">Rename</button><button data-action="approve">Approve</button><button data-action="reset">Reset</button><button data-action="compare">Compare</button><button data-action="export-package">Export package</button></div>`;
}
function selected() { return experiments.find(e => e.id === activeId); }
function packageData() { return { schemaVersion: 1, kind: 'playprint-lab-design-package', experiment: { id: selected().id, name: selected().name, status: selected().status }, foundation: { productionVersion: 'V6.11.10', productionCommit: 'ccc724b684a3e930d509a39816d54deb9fe6c49f' }, tokens, componentOverrides: overrides, componentConfigurations: categories.map(name => ({ name, configuration: overrides[name] || tokens })), animation: { durationMs: tokens.motion.duration, easing: tokens.motion.easing, pressScale: tokens.motion.press, bounceScale: tokens.motion.bounce }, relevantSourceSnippets: { css: toCss() }, dependencies: [], productionFileMappings: [{ lab: 'src/lab/tokens/baseline.ts', production: 'styles/base.css' }, { lab: 'src/lab/core/design-lab.ts', production: 'src/ui/shell.ts' }], beforeAfter: { before: 'PlayPrint V6.11.10 baseline', after: `${selected().name} exported design tokens` }, integrationRequirements: 'Retrieve the latest production source and commit history, then evaluate compatibility in a separate explicitly authorized task. This export never changes production.', validationRequirements: ['Run current production typecheck, build, and relevant regression tests.', 'Verify mobile and desktop, both themes, and reduced motion.', 'Confirm no scoring, workflow, navigation, or data persistence regressions.'], limitations: ['Preview uses fictional sample data.', 'Compare view renders production baseline alongside the selected experiment.'] }; }
function toCss() { return `:root { --accent: ${tokens.color.accent}; --surface: ${tokens.color.surface}; --space: ${tokens.layout.spacing}px; --radius: ${tokens.layout.radius}px; --font-family: ${tokens.type.family}; --font-size: ${tokens.type.size}px; --motion-duration: ${tokens.motion.duration}ms; --card-gradient: ${tokens.effects.gradient}; --card-shadow: ${tokens.effects.shadow}; --border-width: ${tokens.effects.borderWidth}px; }`; }
function download(name, data, type) { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([data], { type })); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); }
function exportPackage() { const p = packageData(); download(`${selected().id}-design-package.json`, JSON.stringify(p, null, 2), 'application/json'); const md = `# ${selected().name}\n\nStatus: ${selected().status}\n\nFoundation: PlayPrint ${p.foundation.productionVersion} at ${p.foundation.productionCommit}\n\n## Integration\n\n${p.integrationRequirements}\n\n## Token CSS\n\n\`\`\`css\n${p.relevantSourceSnippets.css}\n\`\`\`\n\n## Requirements\n\n${p.validationRequirements.map(x => `- ${x}`).join('\n')}\n`; download(`${selected().id}-integration.md`, md, 'text/markdown'); }
function showComparison() { const host = document.querySelector('#lab-comparison'); if (!host)
    return; host.innerHTML = `<div class="lab-compare-backdrop"><section class="lab-compare"><button class="lab-close" data-action="close-compare">×</button><h2>Compare designs</h2><p>${esc(selected().name)} against the original production appearance.</p><div class="lab-compare-grid"><div class="baseline-view"><small>V6.11.10 BASELINE</small>${previewCard(reviews[0])}</div><div class="current-view"><small>${esc(selected().name)}</small>${previewCard(reviews[0])}</div></div></section></div>`; }
function panel() { if (document.querySelector('#lab-panel'))
    return; document.body.insertAdjacentHTML('beforeend', `<aside id="lab-panel" class="lab-panel" aria-label="PlayPrint Lab Design Lab" aria-hidden="true" inert><header class="lab-header"><div><small>PLAYPRINT LAB · V${esc(pp635log[0][0])}</small><h1>Design Lab</h1></div><button class="lab-close" data-action="close" aria-label="Close Design Lab">×</button></header><div class="lab-body"><div class="lab-notice-bar">PlayPrint Lab only · changes are temporary until you export them</div><nav class="lab-tabs" aria-label="Design Lab sections"><button class="active" data-tab="design">Design</button><button data-tab="experiments">Experiments</button><button data-tab="export">Settings</button></nav><div class="lab-tab-content" data-content="design"><div class="lab-section-heading"><strong>Design controls</strong><button data-action="reset-all">Reset all settings</button></div><div id="lab-controls">${controls()}</div><div class="lab-components"><strong>Component gallery</strong><p>Review the existing PlayPrint elements side by side. Use Compare to view the V6.11.10 foundation.</p><div>${categories.map(x => `<button data-component="${esc(x)}">${esc(x)}</button>`).join('')}</div></div></div><div class="lab-tab-content" data-content="experiments" hidden><div id="lab-experiments"></div></div><div class="lab-tab-content" data-content="export" hidden><h2>Design settings</h2><p>Copy or paste a versioned design-only JSON configuration. It contains no fictional accounts or application code.</p><div class="lab-exp-actions"><button class="lab-demo-primary" data-action="settings-export">Export Design Settings</button><button data-action="settings-copy">Copy JSON</button><button data-action="settings-import">Import settings</button></div><label class="lab-settings-json-label" for="lab-settings-json">Design settings JSON</label><textarea id="lab-settings-json" rows="14" spellcheck="false" aria-label="Design settings JSON"></textarea><p id="lab-settings-status" role="status" aria-live="polite"></p><hr><h3>Integration package</h3><p>Generate the existing review package with integration notes for the selected experiment.</p><button data-action="export-package">Export experiment integration package</button></div><div id="lab-preview" class="lab-preview"></div></div></aside><div id="lab-comparison"></div>`); renderExperiments(); apply(); }
function activateTab(tab) { document.querySelectorAll('[data-content]').forEach(x => x.hidden = x.dataset.content !== tab); document.querySelectorAll('[data-tab]').forEach(x => x.classList.toggle('active', x.dataset.tab === tab)); }
function syncControl(target) { const path = target.dataset.token; if (!path)
    return; set(path, target instanceof HTMLInputElement && target.type === 'range' ? Number(target.value) : target.value); const out = document.querySelector(`[data-output="${path}"]`); if (out)
    out.value = path === 'effects.borderWidth' ? `${target.value}px` : target.value; const c = target.closest('.lab-color')?.querySelector('code'); if (c)
    c.textContent = target.value; apply(); }
function restore(experiment) { tokens = structuredClone(experiment.tokens); overrides = structuredClone(experiment.overrides || {}); document.querySelector('#lab-controls').innerHTML = controls(); apply(); }
function action(name) {
    const e = selected();
    if (name === 'open') {
        const panel = document.querySelector('#lab-panel');
        panel.classList.add('open');
        panel.inert = false;
        panel.setAttribute('aria-hidden', 'false');
        const nav = document.querySelector('.lab-nav-tab');
        nav?.classList.add('active');
        nav?.setAttribute('aria-expanded', 'true');
        setApplicationPreviewEnabled(true);
        apply();
    }
    if (name === 'close') {
        const panel = document.querySelector('#lab-panel');
        panel.classList.remove('open');
        panel.inert = true;
        panel.setAttribute('aria-hidden', 'true');
        const nav = document.querySelector('.lab-nav-tab');
        nav?.classList.remove('active');
        nav?.setAttribute('aria-expanded', 'false');
        setApplicationPreviewEnabled(false);
    }
    if (name === 'reset-all') {
        if (!window.confirm('Reset all design settings and component overrides to the original PlayPrint appearance?'))
            return;
        tokens = cloneBaseline();
        overrides = {};
        reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
        document.querySelector('#lab-panel').classList.toggle('lab-reduced', reducedMotion);
        snapshot();
        document.querySelector('#lab-controls').innerHTML = controls();
        apply();
        setSettingsStatus('All design settings were reset to the original PlayPrint appearance.');
    }
    if (name === 'reset') {
        tokens = cloneBaseline();
        overrides = {};
        e.tokens = cloneBaseline();
        e.overrides = {};
        document.querySelector('#lab-controls').innerHTML = controls();
        apply();
    }
    if (name === 'reset-token') {
        const path = document.querySelector('[data-reset-token].pressed')?.dataset.resetToken;
        if (path) {
            if (path === 'theme.mode')
                setTheme('dark');
            else
                set(path, baselineValue(path));
            document.querySelector('#lab-controls').innerHTML = controls();
            apply();
        }
    }
    if (name === 'reset-group') {
        const group = document.querySelector('[data-reset-group].pressed')?.dataset.resetGroup;
        if (group) {
            const prefix = group === 'Appearance' ? ['color.', 'type.family', 'effects.', 'theme.mode'] : group === 'Typography' ? ['type.'] : group === 'Layout' ? ['layout.'] : group === 'Sizing' ? ['size.'] : ['motion.'];
            const defaults = cloneBaseline();
            for (const p of prefix) {
                if (p.endsWith('.')) {
                    for (const key of Object.keys(defaults[p.slice(0, -1)]))
                        set(`${p}${key}`, defaults[p.slice(0, -1)][key]);
                }
                else
                    set(p, baselineValue(p));
            }
            document.querySelector('#lab-controls').innerHTML = controls();
            apply();
        }
    }
    if (name === 'new' || name === 'duplicate') {
        const source = name === 'new' ? cloneBaseline() : structuredClone(tokens);
        const next = { id: `experiment-${Date.now().toString(36)}`, name: name === 'new' ? `Experiment ${experiments.length + 1}` : `${e.name} copy`, status: 'Draft', tokens: source, overrides: name === 'new' ? {} : structuredClone(overrides) };
        experiments.push(next);
        activeId = next.id;
        tokens = structuredClone(next.tokens);
        overrides = structuredClone(next.overrides);
        renderExperiments();
        document.querySelector('#lab-controls').innerHTML = controls();
        apply();
    }
    if (name === 'rename') {
        const n = prompt('Name this experiment', e.name);
        if (n?.trim()) {
            e.name = n.trim();
            renderExperiments();
        }
    }
    if (name === 'approve') {
        snapshot();
        e.status = 'Approved';
        renderExperiments();
    }
    if (name === 'compare')
        showComparison();
    if (name === 'close-compare')
        document.querySelector('#lab-comparison').innerHTML = '';
    if (name === 'settings-export') {
        const box = document.querySelector('#lab-settings-json');
        if (box) {
            box.value = JSON.stringify(createDesignSettings(tokens, overrides), null, 2);
            setSettingsStatus('Design settings JSON is ready to copy or export.');
        }
    }
    if (name === 'settings-copy') {
        const box = document.querySelector('#lab-settings-json');
        if (!box?.value.trim()) {
            setSettingsStatus('Generate the settings JSON first.');
            return;
        }
        box.focus();
        box.select();
        const copied = navigator.clipboard?.writeText(box.value);
        if (copied)
            copied.then(() => setSettingsStatus('Design settings JSON copied.')).catch(() => setSettingsStatus('JSON is selected. Copy it using your device clipboard controls.'));
        else
            setSettingsStatus('JSON is selected. Copy it using your device clipboard controls.');
    }
    if (name === 'settings-import') {
        const box = document.querySelector('#lab-settings-json');
        if (!box) {
            return;
        }
        try {
            const imported = parseDesignSettings(box.value);
            tokens = imported.tokens;
            overrides = imported.overrides;
            snapshot();
            document.querySelector('#lab-controls').innerHTML = controls();
            apply();
            renderExperiments();
            setSettingsStatus(imported.warning || 'Design settings were validated and applied to the live previews.');
        }
        catch (error) {
            setSettingsStatus(error instanceof Error ? error.message : 'Settings could not be imported.');
        }
    }
    if (name === 'export-package')
        exportPackage();
}
function setSettingsStatus(message) { const status = document.querySelector('#lab-settings-status'); if (status)
    status.textContent = message; }
export function mountDesignLab() {
    panel();
    document.addEventListener('keydown', ev => { if (ev.key === 'Escape' && document.querySelector('#lab-panel.open'))
        action('close'); });
    document.addEventListener('input', ev => { const t = ev.target; if (t.dataset.token)
        syncControl(t); });
    document.addEventListener('change', ev => {
        const t = ev.target;
        if (t.dataset.token)
            syncControl(t);
        if (t.matches('[data-theme]')) {
            setTheme(t.value);
            document.querySelector('#lab-controls').innerHTML = controls();
            apply();
        }
        if (t.matches('[data-scope]')) {
            currentScope = t.value;
            document.querySelector('#lab-controls').innerHTML = controls();
            apply();
        }
        if (t.matches('[data-reduced]')) {
            reducedMotion = t.checked;
            document.querySelector('#lab-panel').classList.toggle('lab-reduced', reducedMotion);
            setApplicationReducedMotion(reducedMotion);
        }
    });
    document.addEventListener('click', ev => {
        const t = ev.target;
        const reset = t.closest('[data-reset-token]');
        if (reset) {
            reset.classList.add('pressed');
            action('reset-token');
            reset.classList.remove('pressed');
            return;
        }
        const group = t.closest('[data-reset-group]');
        if (group) {
            group.classList.add('pressed');
            action('reset-group');
            group.classList.remove('pressed');
            return;
        }
        const act = t.closest('[data-action]')?.dataset.action;
        if (act) {
            action(act);
            return;
        }
        const tab = t.closest('[data-tab]')?.dataset.tab;
        if (tab) {
            activateTab(tab);
            return;
        }
        const id = t.closest('[data-select]')?.dataset.select;
        if (id) {
            activeId = id;
            restore(selected());
            renderExperiments();
            return;
        }
        const category = t.closest('[data-component]')?.dataset.component;
        if (category) {
            document.querySelector('#lab-preview')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
            document.querySelector('#lab-preview')?.classList.add('lab-pulse');
            setTimeout(() => document.querySelector('#lab-preview')?.classList.remove('lab-pulse'), 300);
        }
    });
    const app = document.querySelector('#app');
    if (app)
        new MutationObserver(() => { if (document.documentElement.classList.contains('lab-design-preview'))
            apply(); }).observe(app, { childList: true, subtree: true });
}
