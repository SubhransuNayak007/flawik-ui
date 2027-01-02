import React, { useEffect, useId, useRef } from 'react';
import { useReducedMotion, useScroll, useTransform } from 'framer-motion';

export default function FancyTextAlongPath({
  path,
  pathId,
  pathClassName = '',
  preserveAspectRatio = 'xMidYMid meet',
  showPath = true,
  width = '100%',
  height = '100%',
  viewBox = '0 0 320 120',
  svgClassName = '',
  text,
  textClassName = '',
  textAnchor = 'start',
  animationType = 'auto',
  duration = 6,
  repeatCount = 'indefinite',
  scrollContainer,
  scrollOffset = ['start end', 'end end'],
  scrollTransformValues = [0, 100],
}) {
  const textPathRefs = useRef([]);
  const generatedId = useId();
  const id = pathId || `fancy-text-path-${generatedId}`;
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    ...(scrollContainer && { container: scrollContainer }),
    offset: scrollOffset,
  });

  const t = useTransform(scrollYProgress, [0, 1], scrollTransformValues);

  useEffect(() => {
    if (animationType !== 'scroll') return undefined;
    const unsubscribe = t.on('change', (val) => {
      textPathRefs.current.forEach((tp) => {
        if (tp) tp.setAttribute('startOffset', `${val}%`);
      });
    });
    return unsubscribe;
  }, [animationType, t]);

  const animateAuto = animationType === 'auto' && !prefersReducedMotion;

  return (
    <svg
      className={svgClassName}
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      viewBox={viewBox}
      preserveAspectRatio={preserveAspectRatio}
    >
      <path
        id={id}
        className={pathClassName}
        d={path}
        stroke={showPath ? 'var(--border-strong)' : 'none'}
        strokeWidth="1"
        strokeDasharray="3 3"
        fill="none"
      />

      <text textAnchor={textAnchor} fill="currentColor">
        <textPath
          className={textClassName}
          href={`#${id}`}
          startOffset="0%"
          ref={(el) => {
            if (el) textPathRefs.current[0] = el;
          }}
        >
          {animateAuto && (
            <animate
              attributeName="startOffset"
              from="0%"
              to="100%"
              begin="0s"
              dur={`${duration}s`}
              repeatCount={repeatCount}
            />
          )}
          {text}
        </textPath>
      </text>

      {animateAuto && (
        <text textAnchor={textAnchor} fill="currentColor">
          <textPath
            className={textClassName}
            href={`#${id}`}
            startOffset="-100%"
            ref={(el) => {
              if (el) textPathRefs.current[1] = el;
            }}
          >
            <animate
              attributeName="startOffset"
              from="-100%"
              to="0%"
              begin="0s"
              dur={`${duration}s`}
              repeatCount={repeatCount}
            />
            {text}
          </textPath>
        </text>
      )}
    </svg>
  );
}
