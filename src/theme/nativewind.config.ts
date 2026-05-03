import { themeTokens, type ThemeMode } from './tokens';

export const tokenCssVariables = (mode: ThemeMode) => {
  const t = themeTokens[mode];
  return {
    '--color-background': t.background,
    '--color-foreground': t.foreground,
    '--color-card': t.card,
    '--color-card-foreground': t.cardForeground,
    '--color-primary': t.primary,
    '--color-primary-foreground': t.primaryForeground,
    '--color-secondary': t.secondary,
    '--color-muted': t.muted,
    '--color-muted-foreground': t.mutedForeground,
    '--color-accent': t.accent,
    '--color-border': t.border,
    '--color-destructive': t.destructive,
    '--color-success': t.success,
    '--color-warning': t.warning,
  } as const;
};
