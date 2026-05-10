const opacitySteps = {
  10: "1A",
  20: "33",
  40: "66",
  60: "99",
  80: "CC",
};

const withOpacity = (hex) =>
  Object.fromEntries(Object.entries(opacitySteps).map(([step, alpha]) => [step, `${hex}${alpha}`]));

export const colors = {
  primary: {
    main: "#4B3F72",
    foreground: "#F3F0EA",
    opacity: withOpacity("#4B3F72"),
  },
  secondary: {
    main: "#6D597A",
    foreground: "#F3F0EA",
    opacity: withOpacity("#6D597A"),
  },
  accent: {
    main: "#D4A373",
    foreground: "#121113",
    opacity: withOpacity("#D4A373"),
  },
  background: {
    main: "#121113",
    elevated: "#1B1A1F",
    foreground: "#F3F0EA",
    opacity: withOpacity("#121113"),
  },
  foreground: {
    main: "#F3F0EA",
    muted: "#8E8A97",
    opacity: withOpacity("#F3F0EA"),
  },
  muted: {
    main: "#8E8A97",
    foreground: "#F3F0EA",
    opacity: withOpacity("#8E8A97"),
  },
  surface: {
    main: "#1B1A1F",
    raised: "#211F26",
    sunken: "#0D0C0F",
    foreground: "#F3F0EA",
    opacity: withOpacity("#1B1A1F"),
  },
  border: {
    main: "#2A2830",
    subtle: "#2A283099",
    strong: "#6D597A",
    opacity: withOpacity("#2A2830"),
  },
  success: {
    main: "#7C9A7E",
    foreground: "#121113",
    opacity: withOpacity("#7C9A7E"),
  },
  warning: {
    main: "#C28B47",
    foreground: "#121113",
    opacity: withOpacity("#C28B47"),
  },
  error: {
    main: "#A64D5E",
    foreground: "#F3F0EA",
    opacity: withOpacity("#A64D5E"),
  },
  overlay: {
    scrim: "#121113CC",
    glass: "#1B1A1F99",
    highlight: "#F3F0EA1A",
  },
};

export const typography = {
  heading: {
    fontFamily: '"Cormorant Garamond", Georgia, serif',
    fontWeight: {
      regular: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
    },
    lineHeight: {
      tight: 1.05,
      normal: 1.15,
      relaxed: 1.25,
    },
    letterSpacing: "0",
  },
  body: {
    fontFamily: '"Inter", ui-sans-serif, system-ui, sans-serif',
    fontWeight: {
      regular: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
    },
    lineHeight: {
      tight: 1.3,
      normal: 1.5,
      relaxed: 1.7,
    },
    letterSpacing: "0",
  },
  mono: {
    fontFamily: '"Geist Mono", "SFMono-Regular", Consolas, "Liberation Mono", monospace',
    lineHeight: 1.45,
    letterSpacing: "0",
  },
  sizes: {
    xs: "0.75rem",
    sm: "0.875rem",
    md: "1rem",
    lg: "1.125rem",
    xl: "1.25rem",
    "2xl": "1.5rem",
    "3xl": "1.875rem",
    "4xl": "2.25rem",
    "5xl": "3rem",
    "6xl": "3.75rem",
  },
};

export const spacing = {
  base: "4px",
  xs: "4px",
  sm: "8px",
  md: "12px",
  lg: "16px",
  xl: "24px",
  "2xl": "32px",
  "3xl": "48px",
  "4xl": "64px",
};

export const radii = {
  none: "0",
  sm: "2px",
  md: "4px",
  default: "4px",
  lg: "8px",
  xl: "12px",
  pill: "999px",
};

export const shadows = {
  none: "none",
  sm: "0 1px 2px #00000033",
  md: "0 12px 32px #00000040",
  lg: "0 24px 64px #00000066",
  cinematic: "0 24px 80px #00000080, 0 0 0 1px #F3F0EA14, inset 0 1px 0 #F3F0EA1A",
  glass: "0 18px 48px #00000059, 0 0 0 1px #F3F0EA1A, inset 0 1px 0 #F3F0EA24",
  focus: "0 0 0 3px #4B3F7266",
  glow: "0 0 32px #D4A37340",
};

export const cssVariables = {
  "--color-primary": colors.primary.main,
  "--color-primary-foreground": colors.primary.foreground,
  "--color-secondary": colors.secondary.main,
  "--color-secondary-foreground": colors.secondary.foreground,
  "--color-accent": colors.accent.main,
  "--color-accent-foreground": colors.accent.foreground,
  "--color-background": colors.background.main,
  "--color-foreground": colors.foreground.main,
  "--color-muted": colors.muted.main,
  "--color-surface": colors.surface.main,
  "--color-border": colors.border.main,
  "--color-success": colors.success.main,
  "--color-warning": colors.warning.main,
  "--color-error": colors.error.main,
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
  "--shadow-cinematic": shadows.cinematic,
  "--shadow-glass": shadows.glass,
  "--shadow-focus": shadows.focus,
};

export const tokens = {
  colors,
  typography,
  spacing,
  radii,
  shadows,
  cssVariables,
};

export default tokens;
