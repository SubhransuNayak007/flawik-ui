import * as React from "react";

const cn = (...classes) => classes.filter(Boolean).join(" ");

const FormContext = React.createContext(null);
const FormFieldContext = React.createContext({ name: "", error: undefined });
const FormItemContext = React.createContext({ id: "" });

export function Form({ errors = {}, onSubmit, className, children, ...props }) {
  return (
    <FormContext.Provider value={{ errors }}>
      <form
        data-slot="form"
        onSubmit={onSubmit}
        className={cn("grid gap-4", className)}
        {...props}
      >
        {children}
      </form>
    </FormContext.Provider>
  );
}

export function FormField({ name, error: errorProp, render, children }) {
  const formCtx = React.useContext(FormContext);
  const error = errorProp ?? formCtx?.errors?.[name];

  const field = { name, error };
  return (
    <FormFieldContext.Provider value={field}>
      {typeof render === "function" ? render({ field }) : children}
    </FormFieldContext.Provider>
  );
}

export function useFormField() {
  const fieldContext = React.useContext(FormFieldContext);
  const itemContext = React.useContext(FormItemContext);
  const { id } = itemContext;

  return {
    id,
    name: fieldContext.name,
    error: fieldContext.error,
    formItemId: `${id}-form-item`,
    formDescriptionId: `${id}-form-item-description`,
    formMessageId: `${id}-form-item-message`,
  };
}

export function FormItem({ className, ...props }) {
  const id = React.useId();
  return (
    <FormItemContext.Provider value={{ id }}>
      <div data-slot="form-item" className={cn("grid gap-2", className)} {...props} />
    </FormItemContext.Provider>
  );
}

export function FormLabel({ className, ...props }) {
  const { error, formItemId } = useFormField();
  return (
    <label
      data-slot="form-label"
      data-error={Boolean(error) || undefined}
      htmlFor={formItemId}
      className={cn(
        "text-sm leading-none font-semibold text-[var(--text-primary,#0A0A0A)] select-none",
        className
      )}
      {...props}
    />
  );
}

export function FormControl({ children }) {
  const { error, formItemId, formDescriptionId, formMessageId } = useFormField();
  if (!React.isValidElement(children)) return children;
  return React.cloneElement(children, {
    "data-slot": "form-control",
    id: formItemId,
    "aria-describedby": error
      ? `${formDescriptionId} ${formMessageId}`
      : formDescriptionId,
    "aria-invalid": Boolean(error) || undefined,
  });
}

export function FormDescription({ className, ...props }) {
  const { formDescriptionId } = useFormField();
  return (
    <p
      data-slot="form-description"
      id={formDescriptionId}
      className={cn("text-sm text-[var(--text-secondary,#525252)]", className)}
      {...props}
    />
  );
}

export function FormMessage({ className, children, ...props }) {
  const { error, formMessageId } = useFormField();
  const body = error ? String(typeof error === "string" ? error : error.message ?? "") : children;
  if (!body) return null;

  return (
    <p
      role="alert"
      data-slot="form-message"
      id={formMessageId}
      className={cn("text-xs font-semibold text-[var(--text-primary,#0A0A0A)]", className)}
      {...props}
    >
      {body}
    </p>
  );
}

export default Form;
