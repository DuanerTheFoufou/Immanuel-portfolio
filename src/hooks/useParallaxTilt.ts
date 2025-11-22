import { useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useCallback, useRef } from 'react';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

type Options = {
  maxAngle?: number;
  perspective?: number;
};

export function useParallaxTilt({ maxAngle = 6, perspective = 900 }: Options = {}) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { stiffness: 200, damping: 18, mass: 0.1 };
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [maxAngle, -maxAngle]), springConfig);
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-maxAngle, maxAngle]), springConfig);
  const translateZ = useSpring(useTransform(x, () => perspective * 0.05), springConfig);

  const handlePointerMove = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      if (prefersReducedMotion || !ref.current) return;
      const bounds = ref.current.getBoundingClientRect();

      const offsetX = event.clientX - bounds.left;
      const offsetY = event.clientY - bounds.top;
      const normalizedX = offsetX / bounds.width - 0.5;
      const normalizedY = offsetY / bounds.height - 0.5;

      x.set(normalizedX);
      y.set(normalizedY);
    },
    [prefersReducedMotion, x, y],
  );

  const handlePointerLeave = useCallback(() => {
    x.set(0);
    y.set(0);
  }, [x, y]);

  return {
    ref,
    bind: {
      onPointerMove: handlePointerMove,
      onPointerLeave: handlePointerLeave,
    },
    motionStyle: prefersReducedMotion
      ? {}
      : {
          rotateX,
          rotateY,
          transformPerspective: perspective,
          transformOrigin: 'center',
        },
    translateZ,
  };
}
