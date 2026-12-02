import { baseline, type DesignTokens } from '../tokens/baseline.js';
import { applyDesignVariables } from '../tokens/css-variables.js';

const scopeTargets: Record<string, string> = {
  'Buttons & Icons': '#app button, #app svg',
  'Game card': '#app .pp656game, #app .pp656game .pp654cover',
  'Segmented control': '#app .pp64tabs, #app .find-tabs',
  'Review card': '#app .pp656card, #app .reviewentry',
  'Profile element': '#app .profileview',
  'Navigation bar': '#app .shellnav',
  'Dialog & dropdown': '#app dialog, #app .v61dialog, #app select',
  'Comments & replies': '#app .commentSheet, #app .commentThread, #app [data-656comment]',
  'Notification & activity': '#app .pp657notice, #app .pp656activity, #app [data-657item]',
};
let originalTheme: string | null = null;

export function applyApplicationPreview(tokens: DesignTokens, scope: string, overrides: Record<string, DesignTokens>) {
  const html = document.documentElement;
  applyDesignVariables(html, tokens);
  html.dataset.labTheme = tokens.theme.mode;
  if (html.classList.contains('lab-design-preview')) html.dataset.theme = tokens.theme.mode;
  html.dataset.labAppMotion = tokens.motion.duration === baseline.motion.duration && tokens.motion.easing === baseline.motion.easing ? 'baseline' : 'changed';
  html.dataset.labAppPress = tokens.motion.press === baseline.motion.press ? 'baseline' : 'changed';
  html.dataset.labAppEffects = tokens.effects.gradient === baseline.effects.gradient && tokens.effects.shadow === baseline.effects.shadow && tokens.effects.borderWidth === baseline.effects.borderWidth ? 'baseline' : 'changed';

  document.querySelectorAll<HTMLElement>('[data-lab-app-scope]').forEach(el => el.removeAttribute('data-lab-app-scope'));
  if (scope === 'global') return;

  const selected = overrides[scope];
  const selector = scopeTargets[scope];
  if (!selected || !selector) return;
  document.querySelectorAll<HTMLElement>(selector).forEach(el => {
    el.dataset.labAppScope = scope;
    applyDesignVariables(el, selected);
  });
}

export function setApplicationPreviewEnabled(enabled: boolean) {
  const html = document.documentElement;
  if (enabled) {
    if (!html.classList.contains('lab-design-preview')) originalTheme = html.dataset.theme ?? null;
    html.classList.add('lab-design-preview');
  } else {
    html.classList.remove('lab-design-preview');
    if (originalTheme === null) delete html.dataset.theme;
    else html.dataset.theme = originalTheme;
    originalTheme = null;
  }
}

export function setApplicationReducedMotion(enabled: boolean) {
  document.documentElement.classList.toggle('lab-app-reduced-motion', enabled);
}
