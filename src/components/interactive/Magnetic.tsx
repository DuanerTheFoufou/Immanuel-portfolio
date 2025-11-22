import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { useMagnetic } from '@/hooks/useMagnetic';

type MagneticProps = {
  children: ReactNode;
  className?: string;
  strength?: number;
};

export function Magnetic({ children, className, strength }: MagneticProps) {
  const { ref, bind, motionStyle } = useMagnetic({ strength });

  return (
    <motion.div
      ref={ref}
      style={motionStyle}
      className={cn('inline-flex', className)}
      {...bind}
      data-cursor="magnetic"
    >
      {children}
    </motion.div>
  );
}
