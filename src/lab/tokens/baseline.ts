export const baseline = {
  color: { accent: '#00dcc3', background: '#101010', surface: '#1b1b1b', text: '#f4f4f4', muted: '#a0a0a0', border: '#343434' },
  type: { family: 'Inter, system-ui, sans-serif', size: 16, weight: 400, spacing: 0, line: 1.5 },
  layout: { spacing: 16, padding: 16, cardWidth: 360, radius: 16, columns: 2 },
  effects: { gradient: 'linear-gradient(135deg, #252b38, #171a21)', shadow: '0 8px 24px #0005', borderWidth: 1 },
  motion: { duration: 250, easing: 'ease', press: 0.96, bounce: 1.04 },
} as const;
export type DesignTokens = { color: Record<string,string>; type: Record<string,string|number>; layout: Record<string,number>; motion: Record<string,string|number>; effects: Record<string,string|number> };
export const cloneBaseline = (): DesignTokens => structuredClone(baseline) as unknown as DesignTokens;
