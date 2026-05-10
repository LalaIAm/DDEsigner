import React from "react";
import { colors, typography } from "./tokens";

const mobileScale = 0.8;

const variants = {
  h1: {
    tag: "h1",
    className: "dd-typography-h1",
    family: typography.heading.fontFamily,
    weight: typography.heading.fontWeight.semibold,
    desktopSize: 48,
    desktopLineHeight: 52,
    letterSpacing: "-0.02em",
  },
  h2: {
    tag: "h2",
    className: "dd-typography-h2",
    family: typography.heading.fontFamily,
    weight: typography.heading.fontWeight.semibold,
    desktopSize: 36,
    desktopLineHeight: 40,
    letterSpacing: "-0.02em",
  },
  h3: {
    tag: "h3",
    className: "dd-typography-h3",
    family: typography.heading.fontFamily,
    weight: typography.heading.fontWeight.semibold,
    desktopSize: 28,
    desktopLineHeight: 32,
    letterSpacing: "-0.02em",
  },
  h4: {
    tag: "h4",
    className: "dd-typography-h4",
    family: typography.heading.fontFamily,
    weight: typography.heading.fontWeight.semibold,
    desktopSize: 24,
    desktopLineHeight: 28,
    letterSpacing: "-0.02em",
  },
  bodyLarge: {
    tag: "p",
    className: "dd-typography-body-large",
    family: typography.body.fontFamily,
    weight: typography.body.fontWeight.regular,
    desktopSize: 18,
    desktopLineHeight: 28,
    letterSpacing: typography.body.letterSpacing,
  },
  body: {
    tag: "p",
    className: "dd-typography-body",
    family: typography.body.fontFamily,
    weight: typography.body.fontWeight.regular,
    desktopSize: 16,
    desktopLineHeight: 24,
    letterSpacing: typography.body.letterSpacing,
  },
  bodySmall: {
    tag: "p",
    className: "dd-typography-body-small",
    family: typography.body.fontFamily,
    weight: typography.body.fontWeight.regular,
    desktopSize: 14,
    desktopLineHeight: 20,
    letterSpacing: typography.body.letterSpacing,
  },
  caption: {
    tag: "span",
    className: "dd-typography-caption",
    family: typography.body.fontFamily,
    weight: typography.body.fontWeight.medium,
    desktopSize: 12,
    desktopLineHeight: 16,
    letterSpacing: "0.02em",
  },
};

const classNames = (...values) => values.filter(Boolean).join(" ");

const toRule = ([, config]) => {
  const mobileSize = config.desktopSize * mobileScale;
  const mobileLineHeight = config.desktopLineHeight * mobileScale;

  return `
    .${config.className} {
      color: var(--dd-typography-color, ${colors.foreground.main});
      font-family: ${config.family};
      font-size: ${config.desktopSize}px;
      font-weight: ${config.weight};
      letter-spacing: ${config.letterSpacing};
      line-height: ${config.desktopLineHeight}px;
    }

    @media (max-width: 640px) {
      .${config.className} {
        font-size: ${mobileSize}px;
        line-height: ${mobileLineHeight}px;
      }
    }
  `;
};

const typographyCss = `
  .dd-typography {
    margin: 0;
    max-width: 72ch;
    text-rendering: optimizeLegibility;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    font-synthesis-weight: none;
    font-synthesis-style: none;
  }

  ${Object.entries(variants).map(toRule).join("\n")}
`;

export function TypographyStyleSheet() {
  return <style>{typographyCss}</style>;
}

export function Typography({ as, children, className, color, style, variant = "body", ...props }) {
  const config = variants[variant] ?? variants.body;
  const Element = as ?? config.tag;
  const mergedStyle = {
    "--dd-typography-color": color,
    ...style,
  };

  if (!color) {
    delete mergedStyle["--dd-typography-color"];
  }

  return (
    <>
      <TypographyStyleSheet />
      {React.createElement(
        Element,
        {
          className: classNames("dd-typography", config.className, className),
          style: mergedStyle,
          ...props,
        },
        children,
      )}
    </>
  );
}

export function Heading1(props) {
  return <Typography variant="h1" {...props} />;
}

export function Heading2(props) {
  return <Typography variant="h2" {...props} />;
}

export function Heading3(props) {
  return <Typography variant="h3" {...props} />;
}

export function Heading4(props) {
  return <Typography variant="h4" {...props} />;
}

export function BodyLarge(props) {
  return <Typography variant="bodyLarge" {...props} />;
}

export function BodyText(props) {
  return <Typography variant="body" {...props} />;
}

export function BodySmall(props) {
  return <Typography variant="bodySmall" {...props} />;
}

export function Caption(props) {
  return <Typography variant="caption" {...props} />;
}

export const typographyVariants = variants;

export default Typography;
