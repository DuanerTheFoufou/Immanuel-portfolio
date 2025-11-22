import type { MouseEvent } from 'react';
import { motion, type Variants, useMotionValue, useMotionTemplate } from 'framer-motion';
import { HeroCanvas } from '@/components/three/HeroCanvas';
import { brand } from '@/content/brand';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { Magnetic } from '@/components/interactive/Magnetic';
import { CountUp } from '@/components/shared/CountUp';
import { EASE_OUT } from '@/lib/motion';

const containerVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: EASE_OUT,
      staggerChildren: 0.08,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE_OUT },
  },
};

export function HeroSection() {
  const spotlightX = useMotionValue(50);
  const spotlightY = useMotionValue(35);
  const spotlightGradient = useMotionTemplate`radial-gradient(circle at ${spotlightX}% ${spotlightY}%, rgba(255,255,255,0.65), rgba(247,245,240,0.2) 35%, transparent 65%)`;

  const handlePointerMove = (event: MouseEvent<HTMLDivElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width) * 100;
    const y = ((event.clientY - bounds.top) / bounds.height) * 100;
    spotlightX.set(Math.min(Math.max(x, 10), 90));
    spotlightY.set(Math.min(Math.max(y, 10), 90));
  };

  const resetSpotlight = () => {
    spotlightX.set(50);
    spotlightY.set(35);
  };

  return (
    <section
      className="relative overflow-hidden"
      onMouseMove={handlePointerMove}
      onMouseLeave={resetSpotlight}
    >
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(228,201,149,0.25),_rgba(247,245,240,0.95))]" />
      <motion.div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{ background: spotlightGradient }}
        transition={{ type: 'spring', stiffness: 80, damping: 20 }}
      />
      <div className="mx-auto flex w-full max-w-content flex-col gap-14 px-6 md:flex-row md:items-center md:px-12">
        <motion.div
          className="flex-1 space-y-9"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.p
            variants={itemVariants}
            className="text-sm uppercase tracking-[0.5em] text-ink/45"
          >
            Cinematic Visual Architect
          </motion.p>
          <motion.h1
            variants={itemVariants}
            className="font-display text-5xl leading-tight text-ink md:text-7xl"
          >
            {brand.name}
          </motion.h1>
          <motion.p
            variants={itemVariants}
            className="text-lg uppercase tracking-[0.55em] text-ink/40"
          >
            {brand.roles.join(' • ')}
          </motion.p>
          <motion.p
            variants={itemVariants}
            className="max-w-xl text-base leading-relaxed text-ink/60"
          >
            {brand.tagline}
          </motion.p>
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center gap-4"
          >
            <Magnetic>
              <ButtonLink to="/work" size="lg">
                View Work
              </ButtonLink>
            </Magnetic>
            <Magnetic strength={0.2}>
              <ButtonLink to="/contact" size="lg" variant="secondary">
                Book a Call
              </ButtonLink>
            </Magnetic>
          </motion.div>
          <motion.div
            variants={itemVariants}
            className="grid gap-6 pt-2 sm:grid-cols-2"
          >
            <div className="rounded-3xl border border-ink/10 bg-mist/80 p-7 shadow-veil">
              <p className="text-xs uppercase tracking-[0.45em] text-ink/40">
                Social Proof
              </p>
              <CountUp
                value={brand.socialProof.followers}
                suffix="+"
                className="mt-4 block font-display text-4xl text-ink"
              />
              <p className="mt-3 text-sm text-ink/55">
                Engaged audience across Instagram, TikTok, and YouTube.
              </p>
            </div>
            <div className="rounded-3xl border border-ink/10 bg-mist/80 p-7 shadow-veil">
              <p className="text-xs uppercase tracking-[0.45em] text-ink/40">
                Views
              </p>
              <CountUp
                value={brand.socialProof.views / 1_000_000}
                suffix="M+"
                decimals={1}
                className="mt-4 block font-display text-4xl text-ink"
              />
              <p className="mt-3 text-sm text-ink/55">
                Cross-platform story views and campaign impressions.
              </p>
            </div>
          </motion.div>
        </motion.div>

        <div className="flex-1">
          <HeroCanvas ariaLabel="Cinematic portrait visual with golden accents" />
        </div>
      </div>
    </section>
  );
}
