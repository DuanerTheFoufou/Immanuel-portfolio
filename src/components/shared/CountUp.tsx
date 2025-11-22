import { useEffect, useRef, useState } from 'react';
import { animate, useMotionValue, useTransform } from 'framer-motion';

type CountUpProps = {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  className?: string;
};

export function CountUp({ value, prefix = '', suffix = '', decimals = 0, className }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const motionValue = useMotionValue(0);
  const rounded = useTransform(motionValue, (current) =>
    Number(current).toLocaleString('en-US', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    }),
  );
  const [display, setDisplay] = useState('0');

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animate(motionValue, value, {
              duration: 1.4,
              ease: [0.12, 0.77, 0.24, 0.99],
            });
            observer.disconnect();
          }
        });
      },
      { threshold: 0.4 },
    );

    observer.observe(element);

    const unsubscribe = rounded.on('change', (latest) => {
      setDisplay(latest);
    });

    return () => {
      observer.disconnect();
      unsubscribe();
    };
  }, [motionValue, rounded, value]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      <span>{display}</span>
      {suffix}
    </span>
  );
}
