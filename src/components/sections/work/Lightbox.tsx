import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useScrollLock } from '@/hooks/useScrollLock';
import { photographyProjects } from '@/content/photography';
import { EASE_OUT } from '@/lib/motion';

type LightboxProps = {
  activeId: string | null;
  onClose: () => void;
  onNavigate: (direction: 'next' | 'previous') => void;
};

export function Lightbox({ activeId, onClose, onNavigate }: LightboxProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const activeIndex = photographyProjects.findIndex((project) => project.id === activeId);
  const activeProject = activeIndex >= 0 ? photographyProjects[activeIndex] : null;
  useScrollLock(Boolean(activeProject));

  useEffect(() => {
    if (!activeProject) {
      return undefined;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        onNavigate('next');
      } else if (event.key === 'ArrowLeft') {
        onNavigate('previous');
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [activeProject, onClose, onNavigate]);

  useEffect(() => {
    if (!activeProject) return;

    requestAnimationFrame(() => dialogRef.current?.focus());

    const preload = (index: number) => {
      const project = photographyProjects[index];
      if (!project) return;
      const image = new Image();
      image.src = project.thumbnail;
    };

    preload((activeIndex + 1) % photographyProjects.length);
    preload(
      (activeIndex - 1 + photographyProjects.length) % photographyProjects.length,
    );
  }, [activeIndex, activeProject]);

  return (
    <AnimatePresence>
      {activeProject && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-ink/35 px-6 py-10 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label={`${activeProject.title} gallery item`}
            tabIndex={-1}
            className="relative flex w-full max-w-5xl flex-col gap-6 rounded-[3rem] border border-ink/10 bg-mist p-10 shadow-cinematic outline-none"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.4, ease: EASE_OUT }}
          >
            <div
              className="relative h-[60vh] overflow-hidden rounded-[2.5rem] border border-ink/10 bg-[radial-gradient(circle_at_top,_rgba(228,201,149,0.35),_rgba(247,245,240,0.92))]"
              style={{
                backgroundImage: `url(${activeProject.thumbnail})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            >
              <div className="absolute inset-0 flex flex-col justify-between p-8">
                <div className="flex justify-between">
                  <span className="rounded-full border border-ink/10 bg-mist/70 px-4 py-1 text-xs uppercase tracking-[0.35em] text-ink/60">
                    {activeProject.categories.join(' / ')}
                  </span>
                  <span className="text-xs uppercase tracking-[0.35em] text-ink/50">
                    {activeProject.location}
                  </span>
                </div>
                <div>
                  <h2 className="font-display text-3xl text-ink">{activeProject.title}</h2>
                  <p className="mt-3 max-w-xl text-sm text-ink/60">
                    {activeProject.description}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 text-xs uppercase tracking-[0.35em] text-ink/50">
              <span>
                {activeProject.camera} • {activeProject.year}
              </span>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('previous')}
                  className="rounded-full border border-ink/15 px-4 py-2 hover:border-ink/30 hover:text-ink"
                >
                  Previous
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('next')}
                  className="rounded-full border border-ink/15 px-4 py-2 hover:border-ink/30 hover:text-ink"
                >
                  Next
                </button>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-full border border-ink/15 px-4 py-2 hover:border-ink/30 hover:text-ink"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
