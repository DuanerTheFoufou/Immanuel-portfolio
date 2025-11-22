import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import Lenis, { type LenisOptions } from 'lenis';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

type LenisContextValue = {
  lenis: Lenis | null;
};

const LenisContext = createContext<LenisContextValue>({ lenis: null });

type SmoothScrollProviderProps = {
  children: ReactNode;
  options?: LenisOptions;
};

export function SmoothScrollProvider({
  children,
  options,
}: SmoothScrollProviderProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [lenisInstance, setLenisInstance] = useState<Lenis | null>(null);

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      gestureOrientation: 'vertical',
      touchMultiplier: 1.5,
      ...options,
    });

    setLenisInstance(lenis);

    let frame = 0;

    const raf = (time: number) => {
      frame = requestAnimationFrame(raf);
      lenis.raf(time);
    };

    frame = requestAnimationFrame(raf);

    const handleVisibility = () => {
      if (document.hidden) {
        lenis.stop();
      } else {
        lenis.start();
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
      document.removeEventListener('visibilitychange', handleVisibility);
      setLenisInstance(null);
    };
  }, [options, prefersReducedMotion]);

  const value = useMemo(
    () => ({
      lenis: lenisInstance,
    }),
    [lenisInstance],
  );

  return (
    <LenisContext.Provider value={value}>{children}</LenisContext.Provider>
  );
}

export function useLenis() {
  const context = useContext(LenisContext);

  if (context === undefined) {
    throw new Error('useLenis must be used within SmoothScrollProvider');
  }

  return context;
}
