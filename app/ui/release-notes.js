import { esc, root } from './dom.js';
export const pp635log = [
    ['0.4.6', 'Keep navigation available on launch', [
            'Stopped automatic welcome and introductory modal tips from blocking navigation in PlayPrint Lab. Open the version button to read release notes at any time.',
        ]],
    ['0.4.4', 'Audit documentation and reset refinements', [
            'Documented the design system, token values, architecture, isolation boundaries, visual audit findings, and production integration process.',
            'Reset All now restores the reduced-motion preview to the system preference as well as resetting tokens and component overrides.',
        ]],
    ['0.4.3', 'Import, export, and reset design settings', [
            'Added individual setting resets and a confirmed reset-all action that restores the original PlayPrint appearance.',
            'Added versioned, copyable design-only JSON export and validated import with graceful errors and immediate live previews.',
        ]],
    ['0.4.2', 'Scale live feed typography controls', [
            'Connected global typography tokens to inherited feed author, review, timestamp, and reaction text while retaining their relative sizing.',
        ]],
    ['0.4.1', 'Complete light and typography previews', [
            'Applied the Lab theme to the inherited PlayPrint theme variables while preview is open, then restore the original theme when it closes.',
            'Extended typography and surface controls to the real sandbox feed cards.',
        ]],
    ['0.4.0', 'Preview centralized design tokens on real app screens', [
            'Organized appearance, typography, layout, sizing, effects, and motion values into reusable design tokens.',
            'Connected Lab controls to the fictional PlayPrint screens as well as the component gallery, with scoped overrides and light and dark previews.',
            'Kept the production appearance as the default and limited live application styling to the open Lab preview.',
        ]],
    ['0.3.3', 'Repair the sandbox install lockfile', [
            'Restored the complete dependency lockfile so clean GitHub Actions installs can run.',
        ]],
    ['0.3.2', 'Repair release documentation encoding', [
            'Corrected the changelog file so the GitHub Pages documentation build can read it as UTF-8.',
        ]],
    ['0.3.1', 'Keep the Lab tab state in sync', [
            'Keep the dedicated Lab navigation tab highlighted and expanded when application screens rerender.',
        ]],
    ['0.3.0', 'Open the Design Lab from its own tab', [
            'Added a dedicated Lab tab to the sandbox navigation and kept the Lab panel available as app screens change.',
            'Expanded the side-by-side component gallery with a fictional game card, popup, comments, and reactions.',
        ]],
    ['0.2.1', 'Show fictional comment authors', [
            'Display sample account names and avatars on seeded comments and replies.',
        ]],
    ['0.2.0', 'Explore fictional PlayPrint activity', [
            'Browse sample reviews in Friends, Popular, and Global feeds, then react and join the conversation.',
            'Search fictional players, open profiles, and follow or unfollow them.',
            'Try the review, backlog, favorites, tier list, status, and appearance flows with temporary sample data.',
            'View sample notifications and achievement progress. All application changes reset when you reload.',
        ]],
    ['0.1.0', 'Welcome to PlayPrint Lab', [
            'Established the separate PlayPrint Lab application and initial PlayPrint foundation.',
            'Added the initial Design Lab panel, previews, experiments, comparison, and export.',
        ]],
];
export function attachReleaseNotes() {
    root.addEventListener('click', (e) => {
        let b = e.target.closest('.pp635version');
        if (!b)
            return;
        let panel = b.parentElement.nextElementSibling;
        if (!panel?.classList.contains('pp635notes'))
            return;
        let open = panel.hidden;
        panel.hidden = !open;
        b.setAttribute('aria-expanded', String(open));
        if (open && !panel.innerHTML) {
            let entry = (v) => `<article><strong>V${esc(v[0])} · ${esc(v[1])}</strong><ul>${v[2].map((t) => `<li>${esc(t)}</li>`).join('')}</ul></article>`;
            panel.innerHTML = `<strong>What's new in V${esc(pp635log[0][0])}</strong><ul>${pp635log[0][2].map((t, i) => `<li>${esc(t)}</li>`).join('')}</ul><details><summary>See full version history</summary>${pp635log.slice(1).map(entry).join('')}</details>`;
        }
    });
}
