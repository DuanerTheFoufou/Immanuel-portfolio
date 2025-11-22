import { forwardRef, type ReactNode } from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';
import { cn } from '@/lib/utils';

type ButtonVariant = 'primary' | 'secondary' | 'ghost';

type ButtonSize = 'sm' | 'md' | 'lg';

type ButtonProps = HTMLMotionProps<'button'> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  children: ReactNode;
};

const variantMap: Record<ButtonVariant, string> = {
  primary:
    'bg-ink text-mist shadow-cinematic hover:bg-ink/90 focus-visible:ring-2 focus-visible:ring-ink/40',
  secondary:
    'border border-ink/15 text-ink hover:bg-parchment/70 focus-visible:ring-2 focus-visible:ring-ink/20',
  ghost: 'text-ink/60 hover:text-ink focus-visible:ring-2 focus-visible:ring-ink/15',
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      className,
      children,
      fullWidth,
      ...props
    },
    ref,
  ) => (
    <motion.button
      ref={ref}
      whileHover={{ y: -1.5 }}
      whileTap={{ y: 0 }}
        className={cn(
          'group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full text-sm font-medium uppercase tracking-[0.2em] transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-50',
        variantMap[variant],
        size === 'sm' && 'px-4 py-2 text-xs',
        size === 'md' && 'px-6 py-3',
        size === 'lg' && 'px-7 py-3.5',
        fullWidth && 'w-full',
        className,
      )}
      {...props}
    >
      <span className="relative z-10">{children}</span>
      <span aria-hidden className="absolute inset-0 rounded-full bg-white/30 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
    </motion.button>
  ),
);

Button.displayName = 'Button';
