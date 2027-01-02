import React, { forwardRef, useImperativeHandle, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';

const FancyMediaBetweenText = forwardRef(function FancyMediaBetweenText(
  {
    firstText,
    secondText,
    mediaUrl,
    mediaType = 'image',
    mediaContainerClassName = '',
    fallbackUrl,
    as = 'p',
    autoPlay = true,
    loop = true,
    muted = true,
    playsInline = true,
    alt,
    triggerType = 'hover',
    containerRef,
    useInViewOptionsProp = { once: true, amount: 0.5 },
    className = '',
    leftTextClassName = '',
    rightTextClassName = '',
  },
  ref
) {
  const componentRef = useRef(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const inViewResult = useInView(containerRef || componentRef, useInViewOptionsProp);
  const isInView = triggerType === 'inView' ? inViewResult : false;

  useImperativeHandle(ref, () => ({
    animate: () => setIsAnimating(true),
    reset: () => setIsAnimating(false),
  }));

  const shouldAnimate =
    triggerType === 'hover'
      ? isHovered
      : triggerType === 'inView'
        ? isInView
        : triggerType === 'ref'
          ? isAnimating
          : false;

  const TextTag = as;

  return (
    <div
      ref={componentRef}
      className={`inline-flex items-center gap-0 ${className}`}
      onMouseEnter={() => triggerType === 'hover' && setIsHovered(true)}
      onMouseLeave={() => triggerType === 'hover' && setIsHovered(false)}
    >
      <TextTag className={leftTextClassName}>{firstText}</TextTag>
      <motion.div
        className="grid overflow-hidden"
        initial={false}
        animate={{
          gridTemplateColumns: shouldAnimate ? '1fr' : '0fr',
          opacity: shouldAnimate ? 1 : 0,
          marginLeft: shouldAnimate ? 10 : 0,
          marginRight: shouldAnimate ? 10 : 0,
        }}
        transition={
          prefersReducedMotion
            ? { duration: 0 }
            : { duration: 0.35, ease: [0.22, 1, 0.36, 1] }
        }
      >
        <div className={`min-w-0 overflow-hidden ${mediaContainerClassName}`}>
          {mediaType === 'video' ? (
            <video
              className="h-full w-full object-cover"
              autoPlay={autoPlay}
              loop={loop}
              muted={muted}
              playsInline={playsInline}
              poster={fallbackUrl}
            >
              <source src={mediaUrl} type="video/mp4" />
            </video>
          ) : (
            <img
              src={mediaUrl}
              alt={alt || `${firstText} ${secondText}`}
              className="h-full w-full object-cover grayscale"
            />
          )}
        </div>
      </motion.div>
      <TextTag className={rightTextClassName}>{secondText}</TextTag>
    </div>
  );
});

export default FancyMediaBetweenText;
