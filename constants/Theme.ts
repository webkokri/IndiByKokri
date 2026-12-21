// Indi Radio brand palette: orange → pink accent on light or dark surfaces.
const shared = {
  accent: '#FF8A00',
  accentPink: '#FF3D77',
  live: '#FF2D55',
  gradient: ['#FF8A00', '#FF3D77'] as const,
  radius: 20,
  gutter: 16,
};

export const Palettes = {
  dark: {
    ...shared,
    bg: '#0A0A0F',
    card: '#16161F',
    cardBorder: '#26263A',
    text: '#FFFFFF',
    textMuted: '#9A9AB0',
    cardGradient: ['#2A1740', '#0F0F1A'] as const,
    chip: 'rgba(255,255,255,0.06)',
  },
  light: {
    ...shared,
    bg: '#F6F6FA',
    card: '#FFFFFF',
    cardBorder: '#E4E4EE',
    text: '#14141C',
    textMuted: '#6B6B80',
    cardGradient: ['#FFE6D2', '#FFD3E2'] as const,
    chip: 'rgba(0,0,0,0.05)',
  },
};

export type AppTheme = (typeof Palettes)['dark'] | (typeof Palettes)['light'];
