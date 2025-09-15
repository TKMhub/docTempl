export type ThemeTokens = {
  radius: { sm: number; md: number; lg: number };
  shadow: { subtle: string; float: string };
  translucency: { header: number; footer: number };
  font: { baseSize: number; lineHeight: number };
};

export const themeTokens: ThemeTokens = {
  radius: { sm: 8, md: 12, lg: 16 },
  shadow: {
    subtle: '0 1px 2px 0 rgb(0 0 0 / 0.04)',
    float: '0 10px 30px -12px rgb(0 0 0 / .25)',
  },
  translucency: { header: 0.7, footer: 0.7 },
  font: { baseSize: 16, lineHeight: 1.75 },
};

export type ThemeName = 'light' | 'gray';

