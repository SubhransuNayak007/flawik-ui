import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

const cn = (...c) => c.filter(Boolean).join(' ');

const DEFAULT_PLANS = [
  { name: 'Kitten Pass', monthlyPrice: '$0.00', yearlyPrice: '$0.00' },
  { name: 'Library Fellow', monthlyPrice: '$12.00', yearlyPrice: '$9.00', popular: true },
  { name: 'Archivist', monthlyPrice: '$28.00', yearlyPrice: '$22.00' },
];

const widthClasses = {
  sm: 'w-full sm:w-[300px]',
  md: 'w-full sm:w-[300px] md:w-[460px]',
  lg: 'w-full sm:w-[300px] md:w-[500px] lg:w-[640px]',
  xl: 'w-full sm:w-[300px] md:w-[500px] lg:w-[768px]',
};

const outerRadiusClasses = {
  normal: 'rounded-lg',
  rounded: 'rounded-xl',
  moreRounded: 'rounded-3xl',
};

const paddingClasses = {
  small: 'p-2',
  medium: 'p-4',
  large: 'p-6',
};

const innerRadiusClasses = {
  normal: 'rounded-md',
  rounded: 'rounded-lg',
  moreRounded: 'rounded-2xl',
};

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface)]';

/**
 * AnimataPricing — interactive billing-cycle toggle and selectable tier cards with animated price interpolation.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataPricing({
  plans = DEFAULT_PLANS,
  onPlanSelect,
  onCycleChange,
  width = 'md',
  outerRadius = 'rounded',
  padding = 'medium',
  className = '',
}) {
  const reduceMotion = useReducedMotion();
  const [selectedPlan, setSelectedPlan] = useState(plans[0]?.name ?? 'Kitten Pass');
  const [billingCycle, setBillingCycle] = useState('Monthly');

  const handlePlanSelect = (planName) => {
    setSelectedPlan(planName);
    onPlanSelect?.(planName);
  };

  const handleCycleChange = (cycle) => {
    setBillingCycle(cycle);
    onCycleChange?.(cycle);
  };

  return (
    <div
      className={cn(
        'mx-auto border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] shadow-sm',
        widthClasses[width],
        outerRadiusClasses[outerRadius],
        paddingClasses[padding],
        className,
      )}
    >
      <div className="mb-3 flex justify-center">
        <div className="relative flex h-11 w-3/4 rounded-full bg-[var(--sunken)] p-1">
          <motion.div
            className="absolute h-9 w-[calc(50%-4px)] rounded-full bg-[var(--surface)] shadow-sm"
            layoutId="animataCycleBackground"
            initial={false}
            animate={billingCycle === 'Monthly' ? { x: 0 } : { x: '100%' }}
            transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 300, damping: 30 }}
          />
          <div className="relative z-10 flex w-full">
            {['Monthly', 'Yearly'].map((cycle) => (
              <motion.button
                key={cycle}
                type="button"
                className={cn(
                  'z-20 h-9 w-1/2 rounded-full px-4 text-sm font-semibold transition-colors duration-200',
                  billingCycle === cycle ? 'text-[var(--text-primary)]' : 'text-[var(--text-secondary)]',
                  FOCUS,
                )}
                onClick={(e) => {
                  e.stopPropagation();
                  handleCycleChange(cycle);
                }}
                whileTap={reduceMotion ? undefined : { scale: 0.96 }}
              >
                {cycle}
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      {plans.map((plan) => {
        const isSelected = selectedPlan === plan.name;
        return (
          <motion.button
            key={plan.name}
            type="button"
            aria-pressed={isSelected}
            className={cn(
              'relative mb-3 block w-full cursor-pointer border border-[var(--border)] p-4 text-left transition-colors',
              innerRadiusClasses[outerRadius],
              isSelected ? 'bg-[var(--sunken)]' : 'bg-[var(--surface)] hover:bg-[var(--elevated)]',
              FOCUS,
            )}
            onClick={() => handlePlanSelect(plan.name)}
            whileHover={reduceMotion ? undefined : { scale: 1.01 }}
            whileTap={reduceMotion ? undefined : { scale: 0.98 }}
            layout={!reduceMotion}
          >
            <AnimatePresence>
              {isSelected && (
                <motion.div
                  className={cn(
                    'pointer-events-none absolute inset-0 border-2 border-[var(--component-accent)]',
                    innerRadiusClasses[outerRadius],
                  )}
                  layoutId="animataSelectedPlanBorder"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: reduceMotion ? 0 : 0.2 }}
                />
              )}
            </AnimatePresence>
            <div className="relative z-10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-base font-semibold leading-tight text-[var(--text-primary)]">
                  {plan.name}
                </span>
                {plan.popular && (
                  <span className="rounded-md bg-[var(--component-accent-fill)] px-2 py-0.5 text-xs font-semibold text-white">
                    Popular
                  </span>
                )}
              </div>
              <motion.div
                className={cn(
                  'flex h-6 w-6 items-center justify-center rounded-full border-2',
                  isSelected
                    ? 'border-[var(--component-accent)] bg-[var(--component-accent-fill)]'
                    : 'border-[var(--border-strong)]',
                )}
                animate={{ scale: isSelected ? 1 : 0.85 }}
                transition={{ duration: reduceMotion ? 0 : 0.15 }}
              >
                {isSelected && (
                  <motion.div
                    className="h-2.5 w-2.5 rounded-full bg-white"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: reduceMotion ? 0 : 0.15 }}
                  />
                )}
              </motion.div>
            </div>
            <div className="relative z-10 mt-2">
              <AnimatedPrice
                monthlyPrice={plan.monthlyPrice}
                yearlyPrice={plan.yearlyPrice}
                billingCycle={billingCycle}
                reduceMotion={reduceMotion}
              />
            </div>
          </motion.button>
        );
      })}

      <motion.button
        type="button"
        className={cn(
          'h-11 w-full bg-[var(--component-accent-fill)] px-6 text-sm font-semibold text-white transition-opacity hover:opacity-90',
          innerRadiusClasses[outerRadius],
          FOCUS,
        )}
        whileTap={reduceMotion ? undefined : { scale: 0.97 }}
      >
        Get Started
      </motion.button>
    </div>
  );
}

function AnimatedPrice({ monthlyPrice, yearlyPrice, billingCycle, reduceMotion }) {
  const priceRef = useRef(monthlyPrice);
  const [displayPrice, setDisplayPrice] = useState(null);
  const animationRef = useRef(null);
  const price = displayPrice ?? priceRef.current;

  useEffect(() => {
    const targetPrice = billingCycle === 'Monthly' ? monthlyPrice : yearlyPrice;
    if (reduceMotion) {
      priceRef.current = targetPrice;
      setDisplayPrice(targetPrice);
      return;
    }

    const startValue = parseFloat(priceRef.current.replace(/[^0-9.-]+/g, '')) || 0;
    const endValue = parseFloat(targetPrice.replace(/[^0-9.-]+/g, '')) || 0;
    const duration = 120;
    const startTime = Date.now();

    const animatePrice = () => {
      const elapsedTime = Date.now() - startTime;
      const progress = Math.min(elapsedTime / duration, 1);
      const currentValue = startValue + (endValue - startValue) * progress;

      const formatted = `$${currentValue.toFixed(2)}`;
      setDisplayPrice(formatted);
      priceRef.current = formatted;

      if (progress < 1) {
        animationRef.current = requestAnimationFrame(animatePrice);
      } else {
        priceRef.current = targetPrice;
        setDisplayPrice(targetPrice);
      }
    };

    animatePrice();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [billingCycle, monthlyPrice, yearlyPrice, reduceMotion]);

  return (
    <div>
      <span className="text-xl font-semibold tabular-nums text-[var(--text-primary)]">{price}</span>
      <span className="text-sm text-[var(--text-secondary)]">
        /{billingCycle.toLowerCase().slice(0, -2)}
      </span>
    </div>
  );
}
