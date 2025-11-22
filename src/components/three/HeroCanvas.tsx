import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { HeroScene } from '@/components/three/HeroScene';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

type HeroCanvasProps = {
  ariaLabel?: string;
};

export function HeroCanvas({ ariaLabel = 'Cinematic portrait visual' }: HeroCanvasProps) {
  const prefersReducedMotion = usePrefersReducedMotion();

  const fallbackVisual = (
    <div
      role="img"
      aria-label={ariaLabel}
      className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_top,_rgba(228,201,149,0.35),_rgba(247,245,240,0.95))]"
    >
      <div className="h-[70%] w-[70%] rounded-[3rem] border border-ink/10 opacity-40" />
    </div>
  );

  if (prefersReducedMotion) {
    return <div className="h-[520px] overflow-hidden rounded-[3rem] border border-ink/10">{fallbackVisual}</div>;
  }

  return (
    <div className="h-[520px] w-full overflow-hidden rounded-[3rem] border border-ink/10 shadow-cinematic">
      <Suspense fallback={fallbackVisual}>
        <Canvas
          camera={{ position: [0, 0, 5.5], fov: 35 }}
          gl={{ antialias: true, alpha: true }}
          dpr={[1, 1.5]}
        >
          <HeroScene />
        </Canvas>
      </Suspense>
    </div>
  );
}
