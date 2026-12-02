/** PlayPrint V6.11.10 visual defaults used by temporary Lab experiments. */
export const baseline = {
  color: { accent: '#00dcc3', background: '#181818', surface: '#17191f', text: '#eeeeee', muted: '#a0a0a0', border: '#343434' },
  type: { family: 'system-ui, sans-serif', size: 15, weight: 400, spacing: 0, line: 1.5 },
  layout: { spacing: 16, padding: 16, margin: 12, cardPadding: 9, cardSpacing: 4, cardMargin: 6, cardWidth: 360, radius: 16, columns: 2 },
  size: { buttonScale: 1, icon: 23, artworkWidth: 42 },
  effects: { gradient: 'linear-gradient(135deg, #252b38, #171a21)', shadow: '0 8px 24px #0005', borderWidth: 1 },
  motion: { duration: 250, easing: 'ease', press: 0.96, bounce: 1.04 },
  theme: { mode: 'dark' as 'dark' | 'light' },
} as const;

export type DesignTokens = {
  color: Record<string, string>;
  type: Record<string, string | number>;
  layout: Record<string, number>;
  size: Record<string, number>;
  effects: Record<string, string | number>;
  motion: Record<string, string | number>;
  theme: { mode: 'dark' | 'light' };
};

export const cloneBaseline = (): DesignTokens => structuredClone(baseline) as unknown as DesignTokens;
