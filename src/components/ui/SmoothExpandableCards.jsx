import React, { useEffect, useRef, useState } from 'react';
import { Play } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

const EASE_OUT_QUINT = [0.23, 1, 0.32, 1];
const cn = (...args) => args.filter(Boolean).join(' ');

/**
 * SmoothExpandableCards — horizontal snap-scroll card strip where clicking
 * a card expands its detail panel smoothly.
 * Adapted from educlopez/smoothui (MIT).
 */
export default function SmoothExpandableCards({
  cards = [],
  selectedCard: controlledSelected,
  onSelect,
  className = '',
  cardClassName = '',
}) {
  const [internalSelected, setInternalSelected] = useState(null);
  const scrollRef = useRef(null);
  const shouldReduceMotion = Boolean(useReducedMotion());

  const selectedCard = controlledSelected === undefined ? internalSelected : controlledSelected;

  useEffect(() => {
    if (scrollRef.current) {
      const { scrollWidth, clientWidth } = scrollRef.current;
      scrollRef.current.scrollLeft = (scrollWidth - clientWidth) / 2;
    }
  }, []);

  const handleCardClick = (id) => {
    if (selectedCard === id) {
      setInternalSelected(null);
      onSelect?.(null);
    } else {
      setInternalSelected(id);
      onSelect?.(id);
      const cardElement = scrollRef.current?.querySelector(`[data-card-id="${id}"]`);
      if (cardElement) {
        cardElement.scrollIntoView({
          behavior: shouldReduceMotion ? 'auto' : 'smooth',
          block: 'nearest',
          inline: 'center',
        });
      }
    }
  };

  return (
    <div className={cn('flex w-full flex-col gap-4 overflow-hidden p-4', className)}>
      <div
        className="mx-auto flex max-w-full snap-x snap-mandatory gap-4 overflow-x-auto pt-2 pb-4"
        ref={scrollRef}
      >
        {cards.map((card) => {
          const isOpen = selectedCard === card.id;
          return (
            <motion.div
              key={card.id}
              layout={!shouldReduceMotion}
              data-card-id={card.id}
              className={cn(
                'relative flex h-[260px] shrink-0 cursor-pointer snap-start overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-sm',
                cardClassName,
              )}
              transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.25, ease: EASE_OUT_QUINT }}
            >
              <div className="relative h-full w-[190px] shrink-0">
                <img
                  alt={card.title}
                  className="h-full w-full object-cover"
                  draggable={false}
                  height={260}
                  src={card.image || '/images/cats/moon-cat.jpg'}
                  width={190}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/65 via-black/20 to-black/70"
                />
                <div className="absolute inset-0 flex flex-col justify-between p-5 text-white">
                  <h3 className="text-lg font-semibold leading-snug">
                    <button
                      aria-expanded={isOpen}
                      className="cursor-pointer rounded-sm text-left after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
                      onClick={() => handleCardClick(card.id)}
                      type="button"
                    >
                      {card.title}
                    </button>
                  </h3>
                  <div className="relative flex items-center gap-2">
                    <button
                      aria-label={`Preview ${card.title}`}
                      className="flex size-10 cursor-pointer items-center justify-center rounded-full bg-white/20 backdrop-blur-sm transition-transform duration-150 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleCardClick(card.id);
                      }}
                      type="button"
                    >
                      <Play className="size-4 text-white" aria-hidden="true" />
                    </button>
                    <span className="text-xs font-semibold">Inspect</span>
                  </div>
                </div>
              </div>

              <AnimatePresence mode="popLayout">
                {isOpen ? (
                  <motion.div
                    key="details"
                    initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: 16 }}
                    transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.22, ease: EASE_OUT_QUINT }}
                    className="flex w-[240px] shrink-0 flex-col justify-between bg-[var(--surface)] p-5"
                  >
                    <p className="text-sm leading-relaxed text-[var(--text-secondary)]">{card.content}</p>
                    {card.author ? (
                      <div className="mt-4 flex items-center gap-3">
                        <div className="size-10 overflow-hidden rounded-full border border-[var(--border)] bg-[var(--sunken)]">
                          <img
                            alt={card.author.name}
                            className="h-full w-full object-cover"
                            draggable={false}
                            height={40}
                            src={card.author.image || '/images/cats/moon-cat.jpg'}
                            width={40}
                          />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-[var(--text-primary)]">{card.author.name}</p>
                          <p className="text-xs text-[var(--text-subtle)]">{card.author.role}</p>
                        </div>
                      </div>
                    ) : null}
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
