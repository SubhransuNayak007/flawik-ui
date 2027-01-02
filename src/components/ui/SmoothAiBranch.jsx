import { ChevronLeft, ChevronRight, Copy, Pencil } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const SPRING_DEFAULT = {
  bounce: 0.1,
  duration: 0.25,
  type: 'spring',
};
const SPRING_SNAPPY = {
  bounce: 0,
  duration: 0.2,
  type: 'spring',
};

const cx = (...args) => args.filter(Boolean).join(' ');

const AIBranchContext = createContext(null);

const useAIBranch = () => {
  const context = useContext(AIBranchContext);
  if (!context) {
    throw new Error('AIBranch components must be used within AIBranch');
  }
  return context;
};

export const AIBranch = ({
  defaultBranch = 0,
  onBranchChange,
  className,
  ...props
}) => {
  const [currentBranch, setCurrentBranch] = useState(defaultBranch);
  const [branches, setBranches] = useState([]);

  const handleBranchChange = (newBranch) => {
    setCurrentBranch(newBranch);
    onBranchChange?.(newBranch);
  };

  const goToPrevious = () => {
    const newBranch =
      currentBranch > 0 ? currentBranch - 1 : branches.length - 1;
    handleBranchChange(newBranch);
  };

  const goToNext = () => {
    const newBranch =
      currentBranch < branches.length - 1 ? currentBranch + 1 : 0;
    handleBranchChange(newBranch);
  };

  const contextValue = {
    branches,
    currentBranch,
    goToNext,
    goToPrevious,
    setBranches,
    totalBranches: branches.length,
  };

  return (
    <AIBranchContext.Provider value={contextValue}>
      <div
        className={cx('grid w-full gap-2 [&>div]:pb-0', className)}
        {...props}
      />
    </AIBranchContext.Provider>
  );
};

export const AIBranchMessages = ({ children }) => {
  const { currentBranch, setBranches, branches } = useAIBranch();
  const shouldReduceMotion = useReducedMotion();
  const childrenArray = useMemo(
    () => (Array.isArray(children) ? children : [children]),
    [children],
  );

  useEffect(() => {
    if (branches.length !== childrenArray.length) {
      setBranches(childrenArray);
    }
  }, [childrenArray, branches.length, setBranches]);

  return childrenArray
    .map((branch, pos) => ({ branch, id: `branch-${pos}`, pos }))
    .map(({ branch, id, pos }) => (
      <motion.div
        animate={
          shouldReduceMotion
            ? { opacity: pos === currentBranch ? 1 : 0 }
            : {
                display: pos === currentBranch ? 'block' : 'none',
                opacity: pos === currentBranch ? 1 : 0,
                y: pos === currentBranch ? 0 : 10,
              }
        }
        className={cx(
          'grid gap-2 [&>div]:pb-0',
          pos === currentBranch ? 'block' : 'hidden',
        )}
        initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
        key={`${id}-${currentBranch}`}
        transition={shouldReduceMotion ? { duration: 0 } : SPRING_DEFAULT}
      >
        {branch}
      </motion.div>
    ));
};

export const AIBranchSelector = ({ className, from, ...props }) => {
  const { totalBranches } = useAIBranch();
  if (totalBranches <= 1) return null;

  return (
    <div
      className={cx(
        'flex items-center gap-2 self-end px-10',
        from === 'assistant' ? 'justify-start' : 'justify-end',
        className,
      )}
      {...props}
    />
  );
};

export const AIBranchPrevious = ({ className, children }) => {
  const { goToPrevious, totalBranches } = useAIBranch();
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.button
      aria-label="Previous branch"
      className={cx(
        'flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-full text-[var(--text-secondary)] outline-none transition-colors hover:bg-[var(--sunken)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent)] disabled:cursor-not-allowed disabled:opacity-50',
        className,
      )}
      disabled={totalBranches <= 1}
      onClick={goToPrevious}
      transition={shouldReduceMotion ? { duration: 0 } : SPRING_SNAPPY}
      type="button"
      whileHover={shouldReduceMotion || totalBranches <= 1 ? {} : { scale: 1.05 }}
      whileTap={shouldReduceMotion ? {} : { scale: 0.95 }}
    >
      {children ?? <ChevronLeft size={14} />}
    </motion.button>
  );
};

export const AIBranchNext = ({ className, children }) => {
  const { goToNext, totalBranches } = useAIBranch();
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.button
      aria-label="Next branch"
      className={cx(
        'flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-full text-[var(--text-secondary)] outline-none transition-colors hover:bg-[var(--sunken)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent)] disabled:cursor-not-allowed disabled:opacity-50',
        className,
      )}
      disabled={totalBranches <= 1}
      onClick={goToNext}
      transition={shouldReduceMotion ? { duration: 0 } : SPRING_SNAPPY}
      type="button"
      whileHover={shouldReduceMotion || totalBranches <= 1 ? {} : { scale: 1.05 }}
      whileTap={shouldReduceMotion ? {} : { scale: 0.95 }}
    >
      {children ?? <ChevronRight size={14} />}
    </motion.button>
  );
};

export const AIBranchPage = ({ className }) => {
  const { currentBranch, totalBranches } = useAIBranch();

  return (
    <span
      className={cx(
        'text-xs font-semibold text-[var(--text-secondary)] tabular-nums',
        className,
      )}
    >
      {currentBranch + 1} of {totalBranches}
    </span>
  );
};

/**
 * SmoothAiBranch — conversation branch switcher for alternate prompt/response turns.
 * Adapted from educlopez/smoothui (MIT).
 */
export default function SmoothAiBranch({
  branches = [],
  onBranchSelect,
  className,
}) {
  const shouldReduceMotion = useReducedMotion();
  const [currentBranchIndex, setCurrentBranchIndex] = useState(() => {
    const idx = branches.findIndex((branch) => branch.isActive);
    return idx >= 0 ? idx : 0;
  });

  const activeBranch = branches[currentBranchIndex];

  const goToPrevious = () => {
    const newIndex =
      currentBranchIndex > 0 ? currentBranchIndex - 1 : branches.length - 1;
    setCurrentBranchIndex(newIndex);
    onBranchSelect?.(branches[newIndex].id);
  };

  const goToNext = () => {
    const newIndex =
      currentBranchIndex < branches.length - 1 ? currentBranchIndex + 1 : 0;
    setCurrentBranchIndex(newIndex);
    onBranchSelect?.(branches[newIndex].id);
  };

  return (
    <div className={cx('w-full max-w-2xl', className)}>
      {activeBranch ? (
        <motion.div
          animate={{ opacity: 1, y: 0 }}
          className="mb-4 space-y-4"
          initial={{ opacity: 0, y: 10 }}
          transition={shouldReduceMotion ? { duration: 0 } : SPRING_DEFAULT}
        >
          <div className="flex justify-end">
            <div className="flex flex-col items-end gap-2">
              <div className="max-w-full rounded-2xl rounded-br-md bg-[var(--text-primary)] px-3.5 py-2.5 text-[var(--text-inverse)]">
                <p className="text-sm leading-relaxed">
                  {activeBranch.userMessage}
                </p>
              </div>

              {branches.length > 1 && (
                <div className="flex items-center gap-1">
                  <motion.button
                    aria-label="Copy message"
                    className="flex size-6 shrink-0 cursor-pointer items-center justify-center rounded text-[var(--text-secondary)] outline-none transition-colors hover:bg-[var(--sunken)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent)]"
                    onClick={() =>
                      navigator.clipboard?.writeText(activeBranch.userMessage).catch(() => {})
                    }
                    transition={
                      shouldReduceMotion ? { duration: 0 } : SPRING_SNAPPY
                    }
                    type="button"
                    whileHover={shouldReduceMotion ? {} : { scale: 1.05 }}
                    whileTap={shouldReduceMotion ? {} : { scale: 0.95 }}
                  >
                    <Copy className="h-3 w-3" />
                  </motion.button>

                  <motion.button
                    aria-label="Edit message"
                    className="flex size-6 shrink-0 cursor-pointer items-center justify-center rounded text-[var(--text-secondary)] outline-none transition-colors hover:bg-[var(--sunken)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent)]"
                    transition={
                      shouldReduceMotion ? { duration: 0 } : SPRING_SNAPPY
                    }
                    type="button"
                    whileHover={shouldReduceMotion ? {} : { scale: 1.05 }}
                    whileTap={shouldReduceMotion ? {} : { scale: 0.95 }}
                  >
                    <Pencil className="h-3 w-3" />
                  </motion.button>

                  <motion.button
                    aria-label="Previous branch"
                    className="flex size-6 shrink-0 cursor-pointer items-center justify-center rounded text-[var(--text-secondary)] outline-none transition-colors hover:bg-[var(--sunken)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent)] disabled:cursor-not-allowed disabled:opacity-50"
                    disabled={branches.length <= 1}
                    onClick={goToPrevious}
                    transition={
                      shouldReduceMotion ? { duration: 0 } : SPRING_SNAPPY
                    }
                    type="button"
                    whileHover={
                      shouldReduceMotion || branches.length <= 1
                        ? {}
                        : { scale: 1.05 }
                    }
                    whileTap={shouldReduceMotion ? {} : { scale: 0.95 }}
                  >
                    <ChevronLeft size={12} />
                  </motion.button>

                  <span className="text-xs font-semibold text-[var(--text-secondary)] tabular-nums">
                    {currentBranchIndex + 1}/{branches.length}
                  </span>

                  <motion.button
                    aria-label="Next branch"
                    className="flex size-6 shrink-0 cursor-pointer items-center justify-center rounded text-[var(--text-secondary)] outline-none transition-colors hover:bg-[var(--sunken)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent)] disabled:cursor-not-allowed disabled:opacity-50"
                    disabled={branches.length <= 1}
                    onClick={goToNext}
                    transition={
                      shouldReduceMotion ? { duration: 0 } : SPRING_SNAPPY
                    }
                    type="button"
                    whileHover={
                      shouldReduceMotion || branches.length <= 1
                        ? {}
                        : { scale: 1.05 }
                    }
                    whileTap={shouldReduceMotion ? {} : { scale: 0.95 }}
                  >
                    <ChevronRight size={12} />
                  </motion.button>
                </div>
              )}
            </div>
          </div>

          <div className="flex justify-start">
            <div className="max-w-[85%] rounded-2xl rounded-bl-md border border-[var(--border)] bg-[var(--sunken)] px-3.5 py-2.5">
              <p className="text-sm leading-relaxed text-[var(--text-primary)]">
                {activeBranch.aiResponse}
              </p>
            </div>
          </div>
        </motion.div>
      ) : null}
    </div>
  );
}
