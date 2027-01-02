import React, { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export default function FancyDragElements({
  children,
  dragElastic = 0.35,
  dragConstraints,
  dragMomentum = true,
  dragTransition = { bounceStiffness: 200, bounceDamping: 30 },
  dragPropagation = true,
  selectedOnTop = true,
  className = '',
}) {
  const constraintsRef = useRef(null);
  const childCount = React.Children.count(children);
  const [order, setOrder] = useState(() => Array.from({ length: childCount }, (_, i) => i));
  const [draggingIndex, setDraggingIndex] = useState(null);
  const prefersReducedMotion = useReducedMotion();

  const bringToFront = (index) => {
    if (!selectedOnTop) return;
    setOrder((prev) => {
      const base = prev.length === childCount ? prev : Array.from({ length: childCount }, (_, i) => i);
      return [...base.filter((item) => item !== index), index];
    });
  };

  return (
    <div ref={constraintsRef} className={`relative h-full w-full ${className}`}>
      {React.Children.map(children, (child, index) => {
        const z = order.indexOf(index);
        return (
          <motion.div
            key={index}
            drag
            dragElastic={dragElastic}
            dragConstraints={dragConstraints || constraintsRef}
            dragMomentum={prefersReducedMotion ? false : dragMomentum}
            dragTransition={dragTransition}
            dragPropagation={dragPropagation}
            style={{
              zIndex: z === -1 ? index : z,
              cursor: draggingIndex === index ? 'grabbing' : 'grab',
            }}
            onDragStart={() => {
              bringToFront(index);
              setDraggingIndex(index);
            }}
            onDragEnd={() => setDraggingIndex(null)}
            className="absolute"
          >
            {child}
          </motion.div>
        );
      })}
    </div>
  );
}
