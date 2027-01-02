import * as React from "react";
import {
  FieldSet,
  FieldLegend,
  FieldGroup,
  Field,
  FieldLabel,
  FieldDescription,
  FieldSeparator,
  FieldError,
} from "./ShadcnField";

export default function ShadcnFieldShowcase() {
  const [catName, setCatName] = React.useState("Biscuit");
  const error = catName.trim().length < 2 ? [{ message: "Enter at least 2 characters." }] : [];

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="w-full max-w-sm rounded-lg border border-[var(--border,#E5E5E5)] bg-[var(--surface,#FFFFFF)] p-5">
        <FieldSet>
          <FieldLegend>Library cat card</FieldLegend>
          <FieldGroup>
            <Field invalid={error.length > 0}>
              <FieldLabel htmlFor="field-cat-name">Cat name</FieldLabel>
              <input
                id="field-cat-name"
                value={catName}
                onChange={(e) => setCatName(e.target.value)}
                aria-invalid={error.length > 0}
                className="h-9 w-full rounded-md border border-[var(--border-strong,#D4D4D4)] bg-[var(--bg,#FFFFFF)] px-3 text-sm text-[var(--text-primary,#0A0A0A)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
              />
              <FieldDescription>
                Shown on component previews across the library.
              </FieldDescription>
              <FieldError errors={error} />
            </Field>
            <FieldSeparator>or</FieldSeparator>
            <Field orientation="horizontal">
              <input
                id="field-cat-nap"
                type="checkbox"
                defaultChecked
                className="size-4 accent-[var(--component-accent,#007AFF)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
              />
              <FieldLabel htmlFor="field-cat-nap">Include nap notes</FieldLabel>
            </Field>
          </FieldGroup>
        </FieldSet>
      </div>
    </div>
  );
}
