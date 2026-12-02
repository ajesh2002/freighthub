/** JS mirror of the CSS custom properties in styles/tokens.css, for inline styles and charts. */
export const color = {
  text: 'rgb(51, 75, 117)',
  textSecondary: 'rgb(70, 88, 120)',
  textMuted: 'rgb(100, 124, 166)',
  textSubtle: 'rgb(130, 145, 170)',
  link: 'rgb(0, 110, 125)',
  navy: 'rgb(0, 65, 100)',
  teal: 'rgb(1, 170, 175)',
  border: 'rgb(217, 227, 240)',
  borderSoft: 'rgb(226, 232, 240)',
  bg: 'rgb(246, 248, 251)',
  surface: '#fff',
  success: 'rgb(20, 130, 85)',
  warning: 'rgb(190, 92, 10)',
  danger: 'rgb(200, 45, 35)',
  info: 'rgb(0, 95, 200)',
} as const;

export const radius = { xs: 3, sm: 6, md: 8, lg: 10, xl: 12, card: 14, modal: 16, pill: 999 } as const;
export const fontSize = { '2xs': 10.5, xs: 11, sm: 12, base: 13, md: 14, lg: 15, xl: 17, '2xl': 20, '3xl': 24, kpi: 28 } as const;
export const control = { xs: 24, sm: 28, md: 32, lg: 40, fieldMd: 38, fieldLg: 40, fieldXl: 42 } as const;
export const zIndex = { sticky: 30, popover: 32, navPanel: 45, navRail: 46, assistant: 80, overlay: 200 } as const;
export const motion = { ease: 'cubic-bezier(0.4, 0, 0.2, 1)', fast: 140, base: 200 } as const;

/** Utilisation bar colour: teal >= 85%, amber >= 65%, red below. */
export const utilisationColor = (pct: number) =>
  pct >= 85 ? 'rgb(1, 170, 175)' : pct >= 65 ? 'rgb(230, 160, 40)' : 'rgb(225, 90, 70)';

/** [background, foreground] icon-chip tints for KPI cards. */
export const kpiTints: Array<[string, string]> = [
  ['rgb(224, 245, 246)', 'rgb(0, 110, 125)'],
  ['rgb(232, 241, 252)', 'rgb(30, 90, 170)'],
  ['rgb(237, 235, 252)', 'rgb(95, 75, 190)'],
  ['rgb(224, 246, 238)', 'rgb(20, 130, 85)'],
  ['rgb(255, 243, 224)', 'rgb(190, 92, 10)'],
  ['rgb(253, 235, 233)', 'rgb(200, 45, 35)'],
];
