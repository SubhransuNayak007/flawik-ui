import * as React from "react";
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormDescription,
  FormMessage,
} from "./ShadcnForm";

export default function ShadcnFormShowcase() {
  const [name, setName] = React.useState("");
  const [error, setError] = React.useState("");
  const [saved, setSaved] = React.useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError("Cat name must be at least 2 characters.");
      setSaved("");
      return;
    }
    setError("");
    setSaved(`Saved ${name.trim()} to the Flawik list.`);
  };

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <Form
        onSubmit={handleSubmit}
        errors={{ catName: error || undefined }}
        className="w-full max-w-sm rounded-lg border border-[var(--border,#E5E5E5)] bg-[var(--surface,#FFFFFF)] p-5"
      >
        <FormField name="catName">
          <FormItem>
            <FormLabel>Cat name</FormLabel>
            <FormControl>
              <input
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (error) setError("");
                }}
                placeholder="e.g. Sesame"
                className="h-9 w-full rounded-md border border-[var(--border-strong,#D4D4D4)] bg-[var(--bg,#FFFFFF)] px-3 text-sm text-[var(--text-primary,#0A0A0A)] placeholder:text-[var(--text-subtle,#737373)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
              />
            </FormControl>
            <FormDescription>
              Used as the label inside Flawik demo cards.
            </FormDescription>
            <FormMessage />
          </FormItem>
        </FormField>
        <button
          type="submit"
          className="inline-flex h-9 w-full items-center justify-center rounded-md bg-[var(--component-accent-fill,#0071EB)] px-4 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
        >
          Submit
        </button>
        {saved && (
          <p className="text-xs text-[var(--text-secondary,#525252)]">{saved}</p>
        )}
      </Form>
    </div>
  );
}
