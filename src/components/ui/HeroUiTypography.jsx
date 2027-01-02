import React from "react";

const DEFAULT_ELEMENT = {
  body: "p",
  "body-sm": "p",
  "body-xs": "p",
  code: "code",
  h1: "h1",
  h2: "h2",
  h3: "h3",
  h4: "h4",
  h5: "h5",
  h6: "h6",
};

const TYPE_CLASSES = {
  h1: "text-3xl font-semibold tracking-tight leading-tight",
  h2: "text-2xl font-semibold tracking-tight leading-snug",
  h3: "text-xl font-semibold leading-snug",
  h4: "text-lg font-semibold leading-snug",
  h5: "text-base font-semibold leading-normal",
  h6: "text-sm font-semibold leading-normal",
  body: "text-sm font-normal leading-6",
  "body-sm": "text-xs font-normal leading-5",
  "body-xs": "text-[11px] font-normal leading-4",
  code: "rounded-md bg-[var(--sunken)] px-1.5 py-0.5 font-mono text-xs text-[var(--text-primary)]",
};

const ALIGN_CLASSES = {
  start: "text-left",
  center: "text-center",
  end: "text-right",
};

const COLOR_CLASSES = {
  default: "text-[var(--text-primary)]",
  muted: "text-[var(--text-secondary)]",
  subtle: "text-[var(--text-subtle)]",
  accent: "text-[var(--component-accent,#007AFF)]",
};

const WEIGHT_CLASSES = {
  regular: "font-normal",
  semibold: "font-semibold",
};

function TypographyRoot({
  children,
  type = "body",
  align = "start",
  color = "default",
  weight,
  truncate = false,
  className = "",
  ...props
}) {
  const Tag = DEFAULT_ELEMENT[type] ?? "p";
  const classes = [
    TYPE_CLASSES[type] ?? TYPE_CLASSES.body,
    ALIGN_CLASSES[align] ?? ALIGN_CLASSES.start,
    COLOR_CLASSES[color] ?? COLOR_CLASSES.default,
    weight ? (WEIGHT_CLASSES[weight] ?? "") : "",
    truncate ? "truncate" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <Tag data-slot="typography" data-type={type} className={classes} {...props}>
      {children}
    </Tag>
  );
}

function Heading({ level = 1, ...props }) {
  return <TypographyRoot type={`h${level}`} {...props} />;
}

function Paragraph({ size = "base", ...props }) {
  return <TypographyRoot type={size === "base" ? "body" : `body-${size}`} {...props} />;
}

function Code(props) {
  return <TypographyRoot type="code" {...props} />;
}

function Prose({ children, className = "", ...props }) {
  return (
    <div
      data-slot="prose"
      className={`space-y-3 text-sm leading-6 text-[var(--text-secondary)] ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}

export const HeroUiTypography = Object.assign(TypographyRoot, {
  Heading,
  Paragraph,
  Code,
  Prose,
});

export default HeroUiTypography;
