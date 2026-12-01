import { esc, root } from './dom.js';

export const pp635log: [string, string, string[]][] = [
  ['0.1.0', 'Welcome to PlayPrint Lab', [
    'Explore the PlayPrint experience in a separate design sandbox.',
    'Adjust design tokens, compare previews, manage experiments, and export design packages.',
    'Sample accounts and activity are fictional, and sandbox changes reset when you reload.',
  ]],
];

export function attachReleaseNotes() {
  root.addEventListener('click', (e) => {
    let b = (e.target as HTMLElement).closest<HTMLElement>('.pp635version');
    if (!b) return;
    let panel = b.parentElement!.nextElementSibling as HTMLElement | null;
    if (!panel?.classList.contains('pp635notes')) return;
    let open = panel.hidden;
    panel.hidden = !open;
    b.setAttribute('aria-expanded', String(open));
    if (open && !panel.innerHTML) {
      let entry = (v: (typeof pp635log)[number]) =>
        `<article><strong>V${esc(v[0])} · ${esc(v[1])}</strong><ul>${v[2].map((t) => `<li>${esc(t)}</li>`).join('')}</ul></article>`;
      panel.innerHTML = `<strong>What's new in V${esc(pp635log[0][0])}</strong><ul>${pp635log[0][2].map((t, i) => `<li>${esc(t)}</li>`).join('')}</ul><details><summary>See full version history</summary>${pp635log.slice(1).map(entry).join('')}</details>`;
    }
  });
}
