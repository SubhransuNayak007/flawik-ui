import { Check, Eye, EyeOff } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useEffect, useId, useRef, useState } from 'react';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const UPPERCASE_PATTERN = /[A-Z]/;
const NUMBER_PATTERN = /[0-9]/;
const DURATION_INSTANT = { duration: 0 };
const EASE_OUT = [0.23, 1, 0.32, 1];
const SPRING_DEFAULT = { type: 'spring', bounce: 0.1, duration: 0.25 };
const SPRING_SNAPPY = { type: 'spring', bounce: 0, duration: 0.2 };
const HEADER_OFFSET = 8;

const cx = (...args) => args.filter(Boolean).join(' ');

const DEFAULT_REQUIREMENTS = [
  {
    id: 'length',
    label: 'At least 8 characters',
    test: (password) => password.length >= 8,
  },
  {
    id: 'uppercase',
    label: 'One uppercase letter',
    test: (password) => UPPERCASE_PATTERN.test(password),
  },
  {
    id: 'number',
    label: 'One number',
    test: (password) => NUMBER_PATTERN.test(password),
  },
];

const AuthModeHeader = ({ mode, shouldReduceMotion }) => (
  <div className="grid">
    {['sign-in', 'sign-up'].map((panel) => {
      const active = panel === mode;
      const isSignUp = panel === 'sign-up';
      return (
        <motion.div
          animate={{
            opacity: active ? 1 : 0,
            x:
              active || shouldReduceMotion
                ? 0
                : (isSignUp ? 1 : -1) * HEADER_OFFSET,
          }}
          aria-hidden={!active}
          className="col-start-1 row-start-1"
          inert={!active ? '' : undefined}
          initial={false}
          key={panel}
          transition={shouldReduceMotion ? DURATION_INSTANT : SPRING_SNAPPY}
        >
          <h2 className="text-xl font-semibold text-[var(--text-primary)]">
            {isSignUp ? 'Create your account' : 'Welcome back'}
          </h2>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            {isSignUp
              ? "Start with your email — we'll take it from there."
              : 'Sign in to continue where you left off.'}
          </p>
        </motion.div>
      );
    })}
  </div>
);

const AuthProviderList = ({ providers }) => {
  if (!providers.length) return null;
  return (
    <div className="mt-5 grid gap-2">
      {providers.map((provider) => (
        <button
          className="flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 text-sm font-semibold text-[var(--text-primary)] outline-none transition-colors hover:bg-[var(--sunken)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent)]"
          key={provider.id}
          type="button"
        >
          <span aria-hidden="true" className="flex shrink-0 items-center">
            {provider.icon}
          </span>
          Continue with {provider.label}
        </button>
      ))}
      <div className="relative my-2 text-center text-xs">
        <span className="relative z-10 bg-[var(--surface)] px-2 text-[var(--text-secondary)]">
          or continue with email
        </span>
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-1/2 -translate-y-1/2 border-t border-[var(--border)]"
        />
      </div>
    </div>
  );
};

const AuthErrorSummary = ({ status, error, errorRef, shouldReduceMotion }) => (
  <AnimatePresence initial={false}>
    {status === 'error' && error ? (
      <motion.div
        animate={
          shouldReduceMotion
            ? { opacity: 1 }
            : { gridTemplateRows: '1fr', opacity: 1 }
        }
        className="mt-4 grid overflow-hidden"
        exit={
          shouldReduceMotion
            ? { opacity: 0, transition: { duration: 0 } }
            : { gridTemplateRows: '0fr', opacity: 0 }
        }
        initial={
          shouldReduceMotion
            ? { opacity: 0 }
            : { gridTemplateRows: '0fr', opacity: 0 }
        }
        transition={
          shouldReduceMotion
            ? DURATION_INSTANT
            : {
                gridTemplateRows: { duration: 0.2, ease: EASE_OUT },
                opacity: { duration: 0.15, ease: EASE_OUT },
              }
        }
      >
        <div className="min-h-0 overflow-hidden">
          <div
            className="rounded-lg border border-[var(--border-strong)] bg-[var(--sunken)] px-4 py-3 text-sm font-semibold text-[var(--text-primary)]"
            ref={errorRef}
            role="alert"
            tabIndex={-1}
          >
            {error}
          </div>
        </div>
      </motion.div>
    ) : null}
  </AnimatePresence>
);

const AuthPasswordRequirements = ({
  password,
  requirements,
  requirementsId,
}) => (
  <ul
    aria-label="Password requirements"
    className="mt-1 grid gap-1"
    id={requirementsId}
  >
    {requirements.map((requirement) => {
      const passed = requirement.test(password);
      return (
        <li
          aria-label={`${requirement.label}: ${passed ? 'met' : 'not met'}`}
          className="flex items-center gap-2 text-xs"
          key={requirement.id}
        >
          <span
            aria-hidden="true"
            className={cx(
              'flex size-4 shrink-0 items-center justify-center rounded-full border transition-colors',
              passed
                ? 'border-[var(--component-accent)] bg-[var(--component-accent-fill)] text-white'
                : 'border-[var(--border-strong)] text-transparent',
            )}
          >
            <Check className="size-2.5" strokeWidth={3} />
          </span>
          <span
            className={cx(
              'transition-colors',
              passed
                ? 'font-semibold text-[var(--text-primary)]'
                : 'text-[var(--text-secondary)]',
            )}
          >
            {requirement.label}
          </span>
        </li>
      );
    })}
  </ul>
);

/**
 * SmoothAuthForm — progressive sign-in / sign-up form with animated password reveal.
 * Adapted from educlopez/smoothui (MIT).
 */
export default function SmoothAuthForm({
  mode = 'sign-in',
  onModeChange,
  providers = [],
  onSubmit,
  status = 'idle',
  error,
  fieldErrors,
  requirements = DEFAULT_REQUIREMENTS,
  showMagicLink = false,
  footer,
  className,
}) {
  const shouldReduceMotion = useReducedMotion();
  const uid = useId();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const errorSummaryRef = useRef(null);

  const isSubmitting = status === 'submitting';
  const isSuccess = status === 'success';
  const isEmailValid = EMAIL_PATTERN.test(email.trim());
  const isSignUp = mode === 'sign-up';

  const emailId = `${uid}-email`;
  const emailErrorId = `${uid}-email-error`;
  const passwordId = `${uid}-password`;
  const passwordErrorId = `${uid}-password-error`;
  const requirementsId = `${uid}-requirements`;

  useEffect(() => {
    if (status === 'error' && error) {
      errorSummaryRef.current?.focus();
    }
  }, [status, error]);

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit?.({ email, password });
  };

  const handleMagicLink = () => {
    onSubmit?.({ email, password: '' });
  };

  const getStatusMessage = () => {
    if (isSubmitting) return 'Submitting…';
    if (isSuccess) {
      return isSignUp ? 'Your account is ready.' : "Success. You're signed in.";
    }
    return '';
  };

  const passwordDescribedBy =
    [
      fieldErrors?.password ? passwordErrorId : null,
      isSignUp ? requirementsId : null,
    ]
      .filter(Boolean)
      .join(' ') || undefined;

  return (
    <div
      className={cx(
        'w-full max-w-sm rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6',
        className,
      )}
    >
      <AuthModeHeader mode={mode} shouldReduceMotion={shouldReduceMotion} />
      <AuthProviderList providers={providers} />
      <AuthErrorSummary
        error={error}
        errorRef={errorSummaryRef}
        shouldReduceMotion={shouldReduceMotion}
        status={status}
      />

      <form className="mt-4 grid gap-4" onSubmit={handleSubmit}>
        <div className="grid gap-1.5">
          <label
            className="text-sm font-semibold text-[var(--text-primary)]"
            htmlFor={emailId}
          >
            Email
          </label>
          <input
            aria-describedby={fieldErrors?.email ? emailErrorId : undefined}
            aria-invalid={Boolean(fieldErrors?.email)}
            autoComplete="email"
            className="h-10 w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 text-sm text-[var(--text-primary)] outline-none placeholder:text-[var(--text-subtle)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent)] disabled:opacity-50"
            disabled={isSubmitting || isSuccess}
            id={emailId}
            inputMode="email"
            name="email"
            onChange={(event) => setEmail(event.target.value)}
            placeholder="moon.cat@flawik.ui"
            required
            type="email"
            value={email}
          />
          {fieldErrors?.email ? (
            <p
              className="text-xs font-semibold text-[var(--text-primary)]"
              id={emailErrorId}
              role="alert"
            >
              {fieldErrors.email}
            </p>
          ) : null}
        </div>

        <motion.div
          animate={{
            gridTemplateRows: isEmailValid ? '1fr' : '0fr',
            opacity: isEmailValid ? 1 : 0,
          }}
          aria-hidden={!isEmailValid}
          className="grid overflow-hidden"
          inert={!isEmailValid ? '' : undefined}
          initial={false}
          transition={shouldReduceMotion ? DURATION_INSTANT : SPRING_DEFAULT}
        >
          <div className="min-h-0 overflow-hidden">
            <div className="grid gap-1.5 pt-1">
              <label
                className="text-sm font-semibold text-[var(--text-primary)]"
                htmlFor={passwordId}
              >
                Password
              </label>
              <div className="relative">
                <input
                  aria-describedby={passwordDescribedBy}
                  aria-invalid={Boolean(fieldErrors?.password)}
                  autoComplete={isSignUp ? 'new-password' : 'current-password'}
                  className="h-10 w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] pr-10 pl-3 text-sm text-[var(--text-primary)] outline-none focus-visible:outline-2 focus-visible:outline-[var(--component-accent)] disabled:opacity-50"
                  disabled={isSubmitting || isSuccess}
                  id={passwordId}
                  minLength={isSignUp ? 8 : undefined}
                  name="password"
                  onChange={(event) => setPassword(event.target.value)}
                  required={isEmailValid}
                  tabIndex={isEmailValid ? undefined : -1}
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                />
                <button
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  aria-pressed={showPassword}
                  className="absolute top-1/2 right-1 grid size-8 -translate-y-1/2 cursor-pointer place-items-center rounded-md text-[var(--text-secondary)] outline-none hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent)]"
                  onClick={() => setShowPassword((value) => !value)}
                  tabIndex={isEmailValid ? undefined : -1}
                  type="button"
                >
                  {showPassword ? (
                    <EyeOff aria-hidden="true" size={15} />
                  ) : (
                    <Eye aria-hidden="true" size={15} />
                  )}
                </button>
              </div>
              {fieldErrors?.password ? (
                <p
                  className="text-xs font-semibold text-[var(--text-primary)]"
                  id={passwordErrorId}
                  role="alert"
                >
                  {fieldErrors.password}
                </p>
              ) : null}

              {isSignUp ? (
                <AuthPasswordRequirements
                  password={password}
                  requirements={requirements}
                  requirementsId={requirementsId}
                />
              ) : null}

              {showMagicLink ? (
                <button
                  className="mt-1 justify-self-start cursor-pointer text-xs font-semibold text-[var(--component-accent)] outline-none hover:underline focus-visible:outline-2 focus-visible:outline-[var(--component-accent)]"
                  onClick={handleMagicLink}
                  type="button"
                >
                  Send a magic link instead
                </button>
              ) : null}
            </div>
          </div>
        </motion.div>

        <button
          className="mt-1 flex h-10 w-full cursor-pointer items-center justify-center rounded-lg bg-[var(--component-accent-fill)] text-sm font-semibold text-white outline-none transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-[var(--component-accent)] disabled:cursor-not-allowed disabled:opacity-50"
          disabled={isSubmitting || isSuccess}
          type="submit"
        >
          <AnimatePresence initial={false} mode="wait">
            {status === 'submitting' ? (
              <motion.span
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                initial={{ opacity: 0, y: 6 }}
                key="submitting"
                transition={shouldReduceMotion ? DURATION_INSTANT : SPRING_SNAPPY}
              >
                Signing in…
              </motion.span>
            ) : status === 'success' ? (
              <motion.span
                animate={{ opacity: 1, scale: 1 }}
                className="flex items-center gap-1.5"
                exit={{ opacity: 0, scale: 0.8 }}
                initial={{ opacity: 0, scale: 0.6 }}
                key="success"
                transition={shouldReduceMotion ? DURATION_INSTANT : SPRING_DEFAULT}
              >
                <Check aria-hidden="true" size={16} />
                Success
              </motion.span>
            ) : (
              <motion.span
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                initial={{ opacity: 0, y: 6 }}
                key="idle"
                transition={shouldReduceMotion ? DURATION_INSTANT : SPRING_SNAPPY}
              >
                {isSignUp ? 'Create account' : 'Sign in'}
              </motion.span>
            )}
          </AnimatePresence>
        </button>

        <p aria-live="polite" className="sr-only" role="status">
          {getStatusMessage()}
        </p>
      </form>

      <p className="mt-5 text-center text-xs text-[var(--text-secondary)]">
        {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
        <button
          className="cursor-pointer font-semibold text-[var(--component-accent)] outline-none hover:underline focus-visible:outline-2 focus-visible:outline-[var(--component-accent)]"
          onClick={() => onModeChange?.(isSignUp ? 'sign-in' : 'sign-up')}
          type="button"
        >
          {isSignUp ? 'Sign in' : 'Sign up'}
        </button>
      </p>

      {footer}
    </div>
  );
}
