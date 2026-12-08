import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Layers,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import type { ProjectItem } from '../data/projects';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onInquire: (projectName: string) => void;
}

export function ProjectModal({
  project,
  onClose,
  onInquire,
}: ProjectModalProps) {
  const [selection, setSelection] = useState<{
    projectNumber: string;
    index: number;
  }>({ projectNumber: '', index: 0 });

  const activeIndex =
    project && selection.projectNumber === project.number ? selection.index : 0;

  const setActiveIndex = (updater: number | ((prev: number) => number)) => {
    if (!project) return;
    const current =
      selection.projectNumber === project.number ? selection.index : 0;
    const next = typeof updater === 'function' ? updater(current) : updater;
    setSelection({ projectNumber: project.number, index: next });
  };

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        setSelection((prev) => ({
          projectNumber: project.number,
          index:
            ((prev.projectNumber === project.number ? prev.index : 0) + 1) % 3,
        }));
      }
      if (e.key === 'ArrowLeft') {
        setSelection((prev) => ({
          projectNumber: project.number,
          index:
            ((prev.projectNumber === project.number ? prev.index : 0) + 2) % 3,
        }));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  const gallery = project
    ? [project.col2Image, project.col1Images[0], project.col1Images[1]]
    : [];

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 18 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl rounded-[36px] border-2 border-[#D7E2EA]/40 bg-[#0C0C0C] p-5 sm:p-8 text-[#D7E2EA] shadow-2xl max-h-[90vh] overflow-y-auto"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project preview"
              className="absolute top-5 right-5 sm:top-7 sm:right-7 z-10 w-10 h-10 rounded-full border border-[#D7E2EA]/30 bg-[#0C0C0C]/80 flex items-center justify-center text-[#D7E2EA] hover:bg-[#D7E2EA]/10 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex flex-wrap items-baseline gap-3 sm:gap-5 pr-12 mb-5">
              <span className="text-3xl sm:text-5xl font-black text-[#D7E2EA]">
                {project.number}
              </span>
              <div>
                <span className="block text-xs uppercase tracking-widest text-[#D7E2EA]/60">
                  {project.category} · {project.year}
                </span>
                <h3
                  id="project-modal-title"
                  className="text-xl sm:text-3xl font-medium uppercase tracking-wide text-white"
                >
                  {project.name}
                </h3>
              </div>
            </div>

            <div className="relative rounded-[28px] overflow-hidden bg-[#141414] mb-5">
              <img
                src={gallery[activeIndex]}
                alt={`${project.name} frame ${activeIndex + 1}`}
                className="w-full h-[260px] sm:h-[400px] object-cover"
              />
              <div className="absolute inset-x-3 top-1/2 -translate-y-1/2 flex justify-between pointer-events-none">
                <button
                  type="button"
                  onClick={() => setActiveIndex((prev) => (prev + 2) % 3)}
                  aria-label="Previous image"
                  className="pointer-events-auto w-9 h-9 rounded-full bg-black/60 border border-white/20 flex items-center justify-center text-white hover:bg-black/80 transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIndex((prev) => (prev + 1) % 3)}
                  aria-label="Next image"
                  className="pointer-events-auto w-9 h-9 rounded-full bg-black/60 border border-white/20 flex items-center justify-center text-white hover:bg-black/80 transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
                {gallery.map((imgUrl, idx) => (
                  <button
                    key={imgUrl}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`View image ${idx + 1}`}
                    className={`h-1.5 rounded-full transition-all cursor-pointer ${
                      idx === activeIndex
                        ? 'w-7 bg-white'
                        : 'w-2.5 bg-white/40 hover:bg-white/70'
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-xl">
                <p className="text-sm sm:text-base font-light text-[#D7E2EA]/80 leading-relaxed mb-4">
                  {project.summary}
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  <Layers className="w-4 h-4 text-[#D7E2EA]/50 mr-1" />
                  {project.deliverables.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-[#D7E2EA]/25 px-3 py-1 text-xs uppercase tracking-wider text-[#D7E2EA]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  const name = project.name;
                  onClose();
                  onInquire(name);
                }}
                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#D7E2EA] px-7 py-3 text-xs sm:text-sm font-medium uppercase tracking-widest text-[#D7E2EA] hover:bg-[#D7E2EA]/10 transition-colors shrink-0 cursor-pointer"
              >
                <span>Request Similar Project</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
