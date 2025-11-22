import { useCallback, useRef } from 'react';
import { useSpring, useMotionValue } from 'framer-motion';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

type MagneticOptions = {
  strength?: number;
};

export function useMagnetic({ strength = 0.3 }: MagneticOptions = {}) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { damping: 20, stiffness: 150 });
  const springY = useSpring(y, { damping: 20, stiffness: 150 });

  const handlePointerMove = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      if (prefersReducedMotion || !ref.current) return;

      const bounds = ref.current.getBoundingClientRect();
      const offsetX = event.clientX - (bounds.left + bounds.width / 2);
      const offsetY = event.clientY - (bounds.top + bounds.height / 2);

      x.set(offsetX * strength);
      y.set(offsetY * strength);
    },
    [prefersReducedMotion, strength, x, y],
  );

  const reset = useCallback(() => {
    x.set(0);
    y.set(0);
  }, [x, y]);

  return {
    ref,
    bind: {
      onPointerMove: handlePointerMove,
      onPointerLeave: reset,
    },
    motionStyle: prefersReducedMotion
      ? {}
      : {
          x: springX,
          y: springY,
        },
  };
}
