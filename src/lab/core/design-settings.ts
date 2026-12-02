import { cloneBaseline, type DesignTokens } from '../tokens/baseline.js';

/** Portable design-only settings format. It intentionally contains no app or fixture data. */
export const DESIGN_SETTINGS_FORMAT = 'playprint-lab-design-settings';
export const DESIGN_SETTINGS_VERSION = 1;
export const PRODUCTION_FOUNDATION = {
  version: 'V6.11.10',
  commit: 'ccc724b684a3e930d509a39816d54deb9fe6c49f',
} as const;

export const designScopes = [
  'Buttons & Icons', 'Game card', 'Segmented control', 'Review card', 'Profile element',
  'Navigation bar', 'Dialog & dropdown', 'Comments & replies', 'Notification & activity',
] as const;

const descriptions: Record<string, string> = {
  'color.accent': 'Accent color', 'color.background': 'Background color', 'color.surface': 'Surface color',
  'color.text': 'Primary text color', 'color.muted': 'Muted text color', 'color.border': 'Border color',
  'type.family': 'Font family', 'type.size': 'Base font size', 'type.weight': 'Font weight',
  'type.spacing': 'Letter spacing', 'type.line': 'Line height',
  'layout.spacing': 'Component spacing', 'layout.padding': 'Component padding', 'layout.margin': 'Component margin',
  'layout.cardPadding': 'Card padding', 'layout.cardSpacing': 'Card spacing', 'layout.cardMargin': 'Card margin',
  'layout.cardWidth': 'Card width', 'layout.radius': 'Corner radius', 'layout.columns': 'Grid columns',
  'size.buttonScale': 'Button scale', 'size.icon': 'Icon size', 'size.artworkWidth': 'Game artwork width',
  'effects.gradient': 'Surface gradient', 'effects.shadow': 'Shadow style', 'effects.borderWidth': 'Border width',
  'motion.duration': 'Animation duration', 'motion.easing': 'Animation easing', 'motion.press': 'Press feedback scale',
  'motion.bounce': 'Bounce effect scale', 'theme.mode': 'Color theme',
};

const choices: Record<string, string[]> = {
  'type.family': ['system-ui, sans-serif', 'Inter, system-ui, sans-serif', 'Georgia, serif', 'ui-monospace, monospace'],
  'effects.gradient': ['linear-gradient(135deg, #252b38, #171a21)', 'none', 'linear-gradient(135deg, #163c54, #252344)', 'linear-gradient(135deg, #a74826, #442657)'],
  'effects.shadow': ['0 8px 24px #0005', 'none', '0 14px 38px #0009'],
  'motion.easing': ['ease', 'ease-in', 'ease-out', 'ease-in-out', 'cubic-bezier(.2,.8,.2,1)'],
  'theme.mode': ['dark', 'light'],
};

type Setting = { name: string; value: string | number };
export type DesignSettingsDocument = {
  format: typeof DESIGN_SETTINGS_FORMAT;
  configurationVersion: typeof DESIGN_SETTINGS_VERSION;
  productionFoundation: typeof PRODUCTION_FOUNDATION;
  settings: Record<string, Setting>;
  componentOverrides: Record<string, Record<string, Setting>>;
};

function flatten(tokens: DesignTokens): Record<string, Setting> {
  const result: Record<string, Setting> = {};
  for (const [section, values] of Object.entries(tokens)) {
    for (const [key, value] of Object.entries(values)) {
      const path = `${section}.${key}`;
      result[path] = { name: descriptions[path], value: value as string | number };
    }
  }
  return result;
}

export function createDesignSettings(tokens: DesignTokens, overrides: Record<string, DesignTokens>): DesignSettingsDocument {
  const componentOverrides: DesignSettingsDocument['componentOverrides'] = {};
  for (const [scope, values] of Object.entries(overrides)) {
    if ((designScopes as readonly string[]).includes(scope)) componentOverrides[scope] = flatten(values);
  }
  return {
    format: DESIGN_SETTINGS_FORMAT,
    configurationVersion: DESIGN_SETTINGS_VERSION,
    productionFoundation: PRODUCTION_FOUNDATION,
    settings: flatten(tokens),
    componentOverrides,
  };
}

function record(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function validateValue(path: string, value: unknown): string | number {
  if (!descriptions[path]) throw new Error(`Unknown setting: ${path}`);
  if (choices[path]) {
    if (typeof value !== 'string' || !choices[path].includes(value)) throw new Error(`Unsupported value for ${descriptions[path]}`);
    return value;
  }
  if (path.startsWith('color.')) {
    if (typeof value !== 'string' || !/^#[0-9a-f]{6}$/i.test(value)) throw new Error(`Use a six-digit hex value for ${descriptions[path]}`);
    return value.toLowerCase();
  }
  if (typeof value !== 'number' || !Number.isFinite(value)) throw new Error(`Expected a finite number for ${descriptions[path]}`);
  const ranges: Record<string, [number, number, number]> = {
    'type.size': [12, 24, 1], 'type.weight': [300, 800, 100], 'type.spacing': [-1, 3, .1], 'type.line': [1, 2.2, .1],
    'layout.spacing': [4, 40, 1], 'layout.padding': [4, 40, 1], 'layout.margin': [0, 40, 1],
    'layout.cardPadding': [0, 28, 1], 'layout.cardSpacing': [0, 24, 1], 'layout.cardMargin': [0, 24, 1],
    'layout.cardWidth': [260, 660, 10], 'layout.radius': [0, 32, 1], 'layout.columns': [1, 4, 1],
    'size.buttonScale': [.75, 1.5, .05], 'size.icon': [12, 40, 1], 'size.artworkWidth': [24, 88, 2],
    'effects.borderWidth': [0, 4, 1], 'motion.duration': [0, 900, 25], 'motion.press': [.85, 1, .01], 'motion.bounce': [1, 1.2, .01],
  };
  const [min, max, step] = ranges[path] || [Number.NEGATIVE_INFINITY, Number.POSITIVE_INFINITY, 0];
  if (value < min || value > max || (step && Math.abs((value - min) / step - Math.round((value - min) / step)) > 1e-6)) {
    throw new Error(`${descriptions[path]} is outside the supported range`);
  }
  return value;
}

function applySettings(target: DesignTokens, value: unknown, scopeName: string): DesignTokens {
  if (!record(value)) throw new Error(`${scopeName} must be a settings object`);
  const baseline = cloneBaseline();
  const result = structuredClone(target);
  for (const [path, raw] of Object.entries(value)) {
    if (!record(raw) || typeof raw.name !== 'string' || raw.name !== descriptions[path] || !Object.hasOwn(raw, 'value')) {
      throw new Error(`Invalid setting entry: ${path}`);
    }
    const setting = validateValue(path, raw.value);
    const [section, key] = path.split('.');
    if (!Object.hasOwn((baseline as unknown as Record<string, unknown>)[section] as object, key)) throw new Error(`Unknown setting: ${path}`);
    ((result as unknown as Record<string, Record<string, string | number>>)[section])[key] = setting;
  }
  return result;
}

export function parseDesignSettings(text: string): { tokens: DesignTokens; overrides: Record<string, DesignTokens>; warning?: string } {
  let parsed: unknown;
  try { parsed = JSON.parse(text); } catch { throw new Error('The pasted text is not valid JSON.'); }
  if (!record(parsed) || parsed.format !== DESIGN_SETTINGS_FORMAT) throw new Error('This is not a PlayPrint Lab design settings file.');
  if (parsed.configurationVersion !== DESIGN_SETTINGS_VERSION) throw new Error(`Unsupported settings version. This Lab supports version ${DESIGN_SETTINGS_VERSION}.`);
  if (!record(parsed.settings)) throw new Error('The settings section is missing or invalid.');
  const tokens = applySettings(cloneBaseline(), parsed.settings, 'Global settings');
  const overrides: Record<string, DesignTokens> = {};
  if (parsed.componentOverrides !== undefined) {
    if (!record(parsed.componentOverrides)) throw new Error('Component overrides must be an object.');
    for (const [scope, values] of Object.entries(parsed.componentOverrides)) {
      if (!(designScopes as readonly string[]).includes(scope)) throw new Error(`Unknown component scope: ${scope}`);
      overrides[scope] = applySettings(tokens, values, scope);
    }
  }
  const foundation = parsed.productionFoundation;
  const warning = !record(foundation) || foundation.version !== PRODUCTION_FOUNDATION.version || foundation.commit !== PRODUCTION_FOUNDATION.commit
    ? 'Settings came from a different production foundation. Values were validated and applied to this Lab baseline.' : undefined;
  return { tokens, overrides, warning };
}
