import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { directionPanels } from '@/content/direction';
import { EASE_OUT } from '@/lib/motion';

export function HorizontalPanels() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const panels = Array.from(container.querySelectorAll('[data-panel]')) as HTMLElement[];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = panels.indexOf(entry.target as HTMLElement);
            if (index >= 0) {
              setActiveIndex(index);
            }
          }
        });
      },
      {
        root: container,
        threshold: 0.6,
      },
    );

    panels.forEach((panel) => observer.observe(panel));

    return () => observer.disconnect();
  }, []);

  const scrollToIndex = (index: number) => {
    const container = containerRef.current;
    if (!container) return;
    const panel = container.querySelector<HTMLElement>(`[data-panel-index="${index}"]`);
    panel?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  };

  return (
    <div className="mt-16">
      <div
        ref={containerRef}
        className="flex snap-x snap-mandatory gap-8 overflow-x-auto px-6 pb-10 md:px-10"
      >
        {directionPanels.map((panel, index) => (
          <motion.article
            key={panel.id}
            data-panel
            data-panel-index={index}
            className="flex w-[85vw] snap-center flex-col gap-6 rounded-[3rem] border border-ink/10 bg-mist/85 p-8 shadow-veil backdrop-blur-lg md:w-[65vw] lg:w-[720px]"
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.6, ease: EASE_OUT }}
          >
            <div
              className="h-64 rounded-[2rem] border border-ink/10 bg-[radial-gradient(circle_at_top,_rgba(228,201,149,0.35),_rgba(247,245,240,0.92))]"
              style={{
                backgroundImage: `url(${panel.media.src})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                mixBlendMode: 'screen',
                opacity: 0.9,
              }}
            />
            <div className="flex flex-col gap-4">
              <p className="text-xs uppercase tracking-[0.4em] text-ink/50">{panel.subtitle}</p>
              <h3 className="font-display text-3xl text-ink">{panel.title}</h3>
              <p className="text-sm leading-relaxed text-ink/60">{panel.narrative}</p>
            </div>
            <div className="grid gap-4 rounded-2xl border border-ink/10 bg-mist p-6 text-xs uppercase tracking-[0.35em] text-ink/50 md:grid-cols-2">
              {panel.metrics.map((metric) => (
                <div key={metric.label} className="flex justify-between">
                  <span>{metric.label}</span>
                  <span className="text-ink">{metric.value}</span>
                </div>
              ))}
            </div>
          </motion.article>
        ))}
      </div>

      <div className="flex justify-center gap-3 pt-4">
        {directionPanels.map((panel, index) => (
          <button
            key={panel.id}
            type="button"
            onClick={() => scrollToIndex(index)}
            className="group relative h-3 w-3 rounded-full border border-ink/20"
            aria-label={`Go to ${panel.title}`}
          >
            {activeIndex === index && (
              <motion.span
                layoutId="direction-dot"
                className="absolute inset-[-4px] rounded-full border-2 border-amber/60"
                transition={{ type: 'spring', stiffness: 320, damping: 26 }}
              />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
