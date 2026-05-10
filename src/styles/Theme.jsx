"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { colors, radii, shadows, spacing, typography } from "./tokens";

const themeStorageKey = "deck-designer-theme";
const systemThemeQuery = "(prefers-color-scheme: light)";

const darkTheme = {
  name: "dark",
  colors: {
    primary: colors.primary.main,
    primaryForeground: colors.primary.foreground,
    secondary: colors.secondary.main,
    secondaryForeground: colors.secondary.foreground,
    accent: colors.accent.main,
    accentForeground: colors.accent.foreground,
    background: colors.background.main,
    foreground: colors.foreground.main,
    muted: colors.muted.main,
    mutedForeground: colors.foreground.muted,
    surface: colors.surface.main,
    surfaceRaised: colors.surface.raised,
    border: colors.border.main,
    input: colors.surface.main,
    ring: colors.accent.main,
    success: colors.success.main,
    warning: colors.warning.main,
    error: colors.error.main,
    overlay: "rgba(18, 17, 19, 0.8)",
  },
};

const lightTheme = {
  name: "light",
  colors: {
    primary: colors.primary.main,
    primaryForeground: "#FFFFFF",
    secondary: colors.secondary.main,
    secondaryForeground: "#FFFFFF",
    accent: "#7A4F25",
    accentForeground: "#FFFFFF",
    background: "#F8F5EF",
    foreground: "#121113",
    muted: "#625B6A",
    mutedForeground: "#4F4856",
    surface: "#FFFFFF",
    surfaceRaised: "#FBF8F2",
    border: "#D6CEC4",
    input: "#FFFFFF",
    ring: colors.primary.main,
    success: "#426A45",
    warning: "#81540D",
    error: "#8B3445",
    overlay: "rgba(18, 17, 19, 0.42)",
  },
};

export const themes = {
  dark: darkTheme,
  light: lightTheme,
};

const ThemeContext = createContext(undefined);

const buildThemeVariables = (theme) => ({
  "--color-primary": theme.colors.primary,
  "--color-primary-foreground": theme.colors.primaryForeground,
  "--color-secondary": theme.colors.secondary,
  "--color-secondary-foreground": theme.colors.secondaryForeground,
  "--color-accent": theme.colors.accent,
  "--color-accent-foreground": theme.colors.accentForeground,
  "--color-background": theme.colors.background,
  "--color-foreground": theme.colors.foreground,
  "--color-muted": theme.colors.muted,
  "--color-muted-foreground": theme.colors.mutedForeground,
  "--color-surface": theme.colors.surface,
  "--color-surface-raised": theme.colors.surfaceRaised,
  "--color-border": theme.colors.border,
  "--color-input": theme.colors.input,
  "--color-ring": theme.colors.ring,
  "--color-success": theme.colors.success,
  "--color-warning": theme.colors.warning,
  "--color-error": theme.colors.error,
  "--color-overlay": theme.colors.overlay,
  "--font-heading": typography.heading.fontFamily,
  "--font-body": typography.body.fontFamily,
  "--font-mono": typography.mono.fontFamily,
  "--spacing-base": spacing.base,
  "--spacing-xs": spacing.xs,
  "--spacing-sm": spacing.sm,
  "--spacing-md": spacing.md,
  "--spacing-lg": spacing.lg,
  "--spacing-xl": spacing.xl,
  "--spacing-2xl": spacing["2xl"],
  "--spacing-3xl": spacing["3xl"],
  "--spacing-4xl": spacing["4xl"],
  "--radius-default": radii.default,
  "--radius-card": radii.xl,
  "--shadow-sm": shadows.sm,
  "--shadow-md": shadows.md,
  "--shadow-lg": shadows.lg,
  "--shadow-cinematic": shadows.cinematic,
  "--shadow-glass": shadows.glass,
  "--shadow-focus": shadows.focus,
  "--shadow-glow": shadows.glow,
  "--theme-transition":
    "background-color 200ms ease, border-color 200ms ease, color 200ms ease, box-shadow 200ms ease",
  "--background": theme.colors.background,
  "--foreground": theme.colors.foreground,
  "--card": theme.colors.surface,
  "--card-foreground": theme.colors.foreground,
  "--popover": theme.colors.surface,
  "--popover-foreground": theme.colors.foreground,
  "--primary": theme.colors.primary,
  "--primary-foreground": theme.colors.primaryForeground,
  "--secondary": theme.colors.secondary,
  "--secondary-foreground": theme.colors.secondaryForeground,
  "--muted": theme.colors.surfaceRaised,
  "--muted-foreground": theme.colors.mutedForeground,
  "--accent": theme.colors.accent,
  "--accent-foreground": theme.colors.accentForeground,
  "--destructive": theme.colors.error,
  "--destructive-foreground": "#FFFFFF",
  "--border": theme.colors.border,
  "--input": theme.colors.input,
  "--ring": theme.colors.ring,
  "--radius": radii.default,
  "--sidebar": theme.colors.surface,
  "--sidebar-foreground": theme.colors.foreground,
  "--sidebar-primary": theme.colors.primary,
  "--sidebar-primary-foreground": theme.colors.primaryForeground,
  "--sidebar-accent": theme.colors.surfaceRaised,
  "--sidebar-accent-foreground": theme.colors.foreground,
  "--sidebar-border": theme.colors.border,
  "--sidebar-ring": theme.colors.ring,
});

const themeCss = `
  :root {
    color-scheme: dark;
  }

  html[data-theme="light"] {
    color-scheme: light;
  }

  html,
  body,
  .theme-transition,
  .theme-bg,
  .theme-surface,
  .theme-border,
  .theme-text,
  .theme-text-muted,
  .theme-text-primary,
  .theme-text-accent {
    transition: var(--theme-transition);
  }

  body,
  .theme-bg {
    background: var(--color-background);
    color: var(--color-foreground);
  }

  .theme-surface {
    background: var(--color-surface);
    color: var(--color-foreground);
  }

  .theme-surface-raised {
    background: var(--color-surface-raised);
    color: var(--color-foreground);
  }

  .theme-border {
    border-color: var(--color-border);
  }

  .theme-text {
    color: var(--color-foreground);
  }

  .theme-text-muted {
    color: var(--color-muted-foreground);
  }

  .theme-text-primary {
    color: var(--color-primary);
  }

  .theme-text-accent {
    color: var(--color-accent);
  }

  .theme-shadow-cinematic {
    box-shadow: var(--shadow-cinematic);
  }

  .theme-focus-ring:focus-visible {
    outline: 0;
    box-shadow: var(--shadow-focus);
  }
`;

function getSystemTheme() {
  if (typeof window === "undefined") {
    return "dark";
  }

  return window.matchMedia(systemThemeQuery).matches ? "light" : "dark";
}

function getStoredTheme(defaultTheme, storageKey) {
  if (typeof window === "undefined") {
    return defaultTheme;
  }

  const storedTheme = window.localStorage.getItem(storageKey);

  return storedTheme === "dark" || storedTheme === "light" || storedTheme === "system"
    ? storedTheme
    : defaultTheme;
}

function resolveTheme(theme) {
  return theme === "system" ? getSystemTheme() : theme;
}

function applyThemeVariables(themeName) {
  const theme = themes[themeName] ?? themes.dark;
  const root = document.documentElement;
  const variables = buildThemeVariables(theme);

  root.dataset.theme = theme.name;
  root.classList.toggle("dark", theme.name === "dark");
  root.classList.toggle("light", theme.name === "light");

  Object.entries(variables).forEach(([property, value]) => {
    root.style.setProperty(property, value);
  });
}

export function ThemeStyleSheet() {
  return <style>{themeCss}</style>;
}

export function ThemeProvider({ children, defaultTheme = "dark", storageKey = themeStorageKey }) {
  const [theme, setThemeState] = useState(defaultTheme);
  const [systemTheme, setSystemTheme] = useState("dark");

  useEffect(() => {
    const storedTheme = getStoredTheme(defaultTheme, storageKey);
    const initialSystemTheme = getSystemTheme();

    setThemeState(storedTheme);
    setSystemTheme(initialSystemTheme);
    applyThemeVariables(resolveTheme(storedTheme));
  }, [defaultTheme, storageKey]);

  const setTheme = useCallback(
    (nextTheme) => {
      setThemeState(nextTheme);
      window.localStorage.setItem(storageKey, nextTheme);
      applyThemeVariables(resolveTheme(nextTheme));
    },
    [storageKey],
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia(systemThemeQuery);

    const handleChange = () => {
      const nextSystemTheme = getSystemTheme();
      setSystemTheme(nextSystemTheme);

      if (theme === "system") {
        applyThemeVariables(nextSystemTheme);
      }
    };

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, [theme]);

  const value = useMemo(() => {
    const resolvedTheme = theme === "system" ? systemTheme : theme;

    return {
      theme,
      resolvedTheme,
      systemTheme,
      themes,
      setTheme,
      toggleTheme: () => setTheme(resolvedTheme === "dark" ? "light" : "dark"),
    };
  }, [setTheme, systemTheme, theme]);

  return (
    <ThemeContext.Provider value={value}>
      <ThemeStyleSheet />
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider.");
  }

  return context;
}
