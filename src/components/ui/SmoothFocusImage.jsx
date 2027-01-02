import React, { useRef } from 'react';
import { animate, motion, useMotionValue, useReducedMotion } from 'framer-motion';

const EASE_OUT = [0.23, 1, 0.32, 1];
const SPRING_SNAPPY = { bounce: 0, duration: 0.2, type: 'spring' };
const cn = (...args) => args.filter(Boolean).join(' ');

/**
 * SmoothFocusImage — thumbnail button that morphs into a draggable
 * lightbox dialog with swipe-to-dismiss.
 * Adapted from educlopez/smoothui (MIT).
 */
export default function SmoothFocusImage({
  className = '',
  src = '/images/cats/moon-cat.jpg',
  alt = 'Moonlight cat',
  onClick,
  ...props
}) {
  const reduced = Boolean(useReducedMotion());
  const dialog = useRef(null);
  const photo = useRef(null);
  const thumb = useRef(null);
  const closing = useRef(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  function morph(back) {
    const image = photo.current;
    const start = thumb.current?.getBoundingClientRect();
    if (!(image && start) || reduced) {
      if (back) dialog.current?.close();
      return;
    }
    for (const a of image.getAnimations()) a.cancel();
    const w = image.offsetWidth;
    const h = image.offsetHeight;
    if (!(w && h)) {
      if (back) dialog.current?.close();
      return;
    }
    const scale = Math.max(start.width / w, start.height / h);
    const cx = Math.max(0, (w - start.width / scale) / 2);
    const cy = Math.max(0, (h - start.height / scale) / 2);
    const button = thumb.current?.parentElement;
    const radius = button ? getComputedStyle(button).borderRadius : '0px';
    const pose = {
      clipPath: `inset(${cy}px ${cx}px round ${radius})`,
      transform: `translate(${start.left + (start.width - window.innerWidth) / 2}px,${start.top + (start.height - window.innerHeight) / 2}px) scale(${scale})`,
    };
    const open = {
      clipPath: 'inset(0px 0px round 0px)',
      transform: `translate(${x.get()}px,${y.get()}px) scale(1)`,
    };
    const a = image.animate(back ? [open, pose] : [pose, open], {
      duration: back ? 240 : 360,
      easing: `cubic-bezier(${EASE_OUT.join(',')})`,
    });
    if (back) a.onfinish = () => dialog.current?.close();
  }

  function close() {
    if (closing.current) return;
    closing.current = true;
    x.stop();
    y.stop();
    morph(true);
  }

  function show(e) {
    onClick?.(e);
    if (e.defaultPrevented) return;
    closing.current = false;
    x.jump(0);
    y.jump(0);
    dialog.current?.showModal();
    if (thumb.current) thumb.current.style.visibility = 'hidden';
    morph(false);
  }

  return (
    <>
      <button
        {...props}
        type="button"
        className={cn(
          'aspect-[2.1] w-full max-w-[340px] cursor-zoom-in overflow-hidden rounded-2xl border border-[var(--border)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] disabled:cursor-not-allowed disabled:opacity-50',
          className,
        )}
        onClick={show}
        aria-haspopup="dialog"
        aria-label={`Enlarge ${alt}`}
      >
        <img ref={thumb} src={src} alt="" draggable={false} className="size-full object-cover" />
      </button>
      <dialog
        ref={dialog}
        onClose={() => {
          if (thumb.current) thumb.current.style.visibility = '';
        }}
        aria-label={alt}
        onCancel={(e) => {
          e.preventDefault();
          close();
        }}
        className="m-auto max-h-none max-w-none overflow-hidden bg-transparent backdrop:bg-black/50 backdrop:backdrop-blur-md"
      >
        <div className="relative grid h-dvh w-screen place-items-center">
          <button
            type="button"
            aria-label="Close preview"
            onClick={close}
            className="absolute inset-0 cursor-zoom-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--component-accent,#007aff)]"
          />
          <motion.img
            ref={photo}
            src={src}
            alt={alt}
            className="relative max-h-[88dvh] max-w-none touch-none select-none rounded-xl object-contain"
            style={{ maxWidth: 'min(90vw, 900px)', width: 'auto', x, y }}
            draggable={false}
            drag
            dragMomentum={false}
            onTap={close}
            onDragEnd={(_, info) => {
              if (
                Math.hypot(info.offset.x, info.offset.y) > Math.min(window.innerWidth, window.innerHeight) * 0.18 ||
                Math.hypot(info.velocity.x, info.velocity.y) > 760
              ) {
                close();
                return;
              }
              if (reduced) {
                x.jump(0);
                y.jump(0);
              } else {
                animate(x, 0, SPRING_SNAPPY);
                animate(y, 0, SPRING_SNAPPY);
              }
            }}
          />
        </div>
      </dialog>
    </>
  );
}
