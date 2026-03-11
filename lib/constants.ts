export const colors = {
  dark: {
    primary: '#2C2620',
    secondary: '#3D3428',
    tertiary: '#4A4035',
  },
  light: {
    primary: '#F5F1EB',
    secondary: '#E8E0D5',
  },
  accent: {
    gold: '#C4A77D',
    goldMuted: '#8B7355',
  },
  text: {
    dark: '#3D3428',
    muted: '#7D6B5D',
    light: '#F5F1EB',
  },
} as const;

export const breakpoints = {
  mobile: 768,
  tablet: 1199,
  desktop: 1200,
} as const;

export const transitions = {
  default: '0.3s ease',
  slow: '0.6s ease',
  spring: { type: 'spring', stiffness: 100, damping: 20 },
} as const;
