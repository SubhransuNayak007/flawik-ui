import * as React from "react";

const cn = (...classes) => classes.filter(Boolean).join(" ");

export function FieldSet({ className, ...props }) {
  return (
    <fieldset
      data-slot="field-set"
      className={cn("flex flex-col gap-6", className)}
      {...props}
    />
  );
}

export function FieldLegend({ className, variant = "legend", ...props }) {
  return (
    <legend
      data-slot="field-legend"
      data-variant={variant}
      className={cn(
        "mb-3 font-semibold text-[var(--text-primary,#0A0A0A)]",
        variant === "legend" ? "text-base" : "text-sm",
        className
      )}
      {...props}
    />
  );
}

export function FieldGroup({ className, ...props }) {
  return (
    <div
      data-slot="field-group"
      className={cn("group/field-group flex w-full flex-col gap-5", className)}
      {...props}
    />
  );
}

export function Field({ className, orientation = "vertical", invalid = false, ...props }) {
  return (
    <div
      role="group"
      data-slot="field"
      data-orientation={orientation}
      data-invalid={invalid || undefined}
      className={cn(
        "group/field flex w-full gap-2.5",
        orientation === "horizontal" && "flex-row items-center",
        orientation === "vertical" && "flex-col [&>*]:w-full",
        orientation === "responsive" && "flex-col sm:flex-row sm:items-center",
        className
      )}
      {...props}
    />
  );
}

export function FieldContent({ className, ...props }) {
  return (
    <div
      data-slot="field-content"
      className={cn("group/field-content flex flex-1 flex-col gap-1 leading-snug", className)}
      {...props}
    />
  );
}

export function FieldLabel({ className, ...props }) {
  return (
    <label
      data-slot="field-label"
      className={cn(
        "flex w-fit items-center gap-2 text-sm leading-snug font-semibold text-[var(--text-primary,#0A0A0A)] select-none group-data-[disabled=true]/field:opacity-50",
        className
      )}
      {...props}
    />
  );
}

export function FieldTitle({ className, ...props }) {
  return (
    <div
      data-slot="field-title"
      className={cn(
        "flex w-fit items-center gap-2 text-sm leading-snug font-semibold text-[var(--text-primary,#0A0A0A)]",
        className
      )}
      {...props}
    />
  );
}

export function FieldDescription({ className, ...props }) {
  return (
    <p
      data-slot="field-description"
      className={cn(
        "text-sm leading-normal font-normal text-[var(--text-secondary,#525252)]",
        className
      )}
      {...props}
    />
  );
}

export function FieldSeparator({ children, className, ...props }) {
  return (
    <div
      data-slot="field-separator"
      data-content={Boolean(children) || undefined}
      className={cn("relative my-1 flex h-5 items-center text-sm", className)}
      {...props}
    >
      <div className="h-px w-full bg-[var(--border,#E5E5E5)]" />
      {children && (
        <span
          data-slot="field-separator-content"
          className="absolute left-1/2 -translate-x-1/2 bg-[var(--surface,#FFFFFF)] px-2 text-xs text-[var(--text-subtle,#737373)]"
        >
          {children}
        </span>
      )}
    </div>
  );
}

export function FieldError({ className, children, errors, ...props }) {
  const content = React.useMemo(() => {
    if (children) return children;
    if (!errors?.length) return null;
    const uniqueErrors = [
      ...new Map(errors.filter((e) => e?.message).map((error) => [error.message, error])).values(),
    ];
    if (uniqueErrors.length === 0) return null;
    if (uniqueErrors.length === 1) return uniqueErrors[0].message;
    return (
      <ul className="ml-4 flex list-disc flex-col gap-1">
        {uniqueErrors.map((error, index) => (
          <li key={index}>{error.message}</li>
        ))}
      </ul>
    );
  }, [children, errors]);

  if (!content) return null;

  return (
    <div
      role="alert"
      data-slot="field-error"
      className={cn(
        "text-xs font-semibold text-[var(--text-primary,#0A0A0A)]",
        className
      )}
      {...props}
    >
      {content}
    </div>
  );
}

export default Field;
