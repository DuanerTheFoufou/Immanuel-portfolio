import { useCallback, useState } from 'react';
import { motion } from 'framer-motion';
import { PageMeta } from '@/components/shared/PageMeta';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { Gallery } from '@/components/sections/work/Gallery';
import { Lightbox } from '@/components/sections/work/Lightbox';
import { photographyProjects } from '@/content/photography';
import { EASE_OUT } from '@/lib/motion';

export function Work() {
  const [activeId, setActiveId] = useState<string | null>(null);

  const handleNavigate = useCallback(
    (direction: 'next' | 'previous') => {
      if (!activeId) return;
      const currentIndex = photographyProjects.findIndex((project) => project.id === activeId);
      if (currentIndex === -1) return;
      const nextIndex =
        direction === 'next'
          ? (currentIndex + 1) % photographyProjects.length
          : (currentIndex - 1 + photographyProjects.length) % photographyProjects.length;
      setActiveId(photographyProjects[nextIndex].id);
    },
    [activeId],
  );

  return (
    <>
      <PageMeta
        title="Photography"
        description="Photography portfolio featuring editorial, portrait, fashion, product, and event work."
      />
      <section className="mx-auto w-full max-w-content px-6 pt-24 md:px-12 md:pt-40">
        <SectionHeading
          eyebrow="Photography Portfolio"
          title="Cinematic series engineered for impact."
          description="Editorial, portrait, product, and event coverage for brands, artists, and cultural institutions. Filter by category or open a project to explore details."
        />
        <motion.p
          className="mt-8 max-w-3xl text-sm text-ink/60"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE_OUT }}
        >
          Each gallery entry is color managed and delivered in ready-to-deploy formats across web,
          social, and print. Hover to reveal production notes; open items to view technical specs and
          narrative context.
        </motion.p>

        <Gallery onSelect={setActiveId} />
      </section>

      <Lightbox
        activeId={activeId}
        onClose={() => setActiveId(null)}
        onNavigate={handleNavigate}
      />
    </>
  );
}
