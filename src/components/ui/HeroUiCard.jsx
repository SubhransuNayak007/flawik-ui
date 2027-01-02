import React from "react";

const VARIANT_CLASSES = {
  default: "border border-[var(--border)] bg-[var(--surface)] shadow-[var(--shadow-sm)]",
  secondary: "border border-[var(--border)] bg-[var(--sunken)]",
  tertiary: "border border-[var(--border-strong)] bg-[var(--elevated)]",
  transparent: "border border-transparent bg-transparent",
};

function CardRoot({ children, className = "", variant = "default", ...props }) {
  const variantClass = VARIANT_CLASSES[variant] ?? VARIANT_CLASSES.default;

  return (
    <div
      data-slot="card"
      data-variant={variant}
      className={`flex flex-col gap-3 rounded-2xl p-5 ${variantClass} ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}

function CardHeader({ children, className = "", ...props }) {
  return (
    <div data-slot="card-header" className={`flex flex-col gap-1 ${className}`.trim()} {...props}>
      {children}
    </div>
  );
}

function CardTitle({ children, className = "", ...props }) {
  return (
    <h3
      data-slot="card-title"
      className={`text-base font-semibold leading-6 text-[var(--text-primary)] ${className}`.trim()}
      {...props}
    >
      {children}
    </h3>
  );
}

function CardDescription({ children, className = "", ...props }) {
  return (
    <p
      data-slot="card-description"
      className={`text-sm leading-5 text-[var(--text-secondary)] ${className}`.trim()}
      {...props}
    >
      {children}
    </p>
  );
}

function CardContent({ children, className = "", ...props }) {
  return (
    <div
      data-slot="card-content"
      className={`text-sm leading-relaxed text-[var(--text-primary)] ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}

function CardFooter({ children, className = "", ...props }) {
  return (
    <div
      data-slot="card-footer"
      className={`mt-1 flex items-center gap-2 ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}

export const HeroUiCard = Object.assign(CardRoot, {
  Header: CardHeader,
  Title: CardTitle,
  Description: CardDescription,
  Content: CardContent,
  Footer: CardFooter,
});

export default HeroUiCard;
