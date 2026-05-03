export const themeTokens = {
  light: {
    background: '250 250 252',
    foreground: '18 24 38',
    card: '255 255 255',
    cardForeground: '23 29 45',
    primary: '67 97 238',
    primaryForeground: '255 255 255',
    secondary: '240 244 255',
    muted: '245 246 251',
    mutedForeground: '97 108 131',
    accent: '229 235 255',
    border: '224 230 244',
    destructive: '217 69 69',
    success: '57 153 96',
    warning: '205 143 45',
  },
  dark: {
    background: '13 17 28',
    foreground: '237 242 255',
    card: '18 24 38',
    cardForeground: '237 242 255',
    primary: '89 120 255',
    primaryForeground: '255 255 255',
    secondary: '31 39 59',
    muted: '25 31 47',
    mutedForeground: '166 177 201',
    accent: '35 45 69',
    border: '43 54 82',
    destructive: '237 101 101',
    success: '75 186 122',
    warning: '227 174 86',
  },
} as const;

export type ThemeMode = keyof typeof themeTokens;

export const tokenToRgb = (value: string) => `rgb(${value})`;
