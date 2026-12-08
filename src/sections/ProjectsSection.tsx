import { motion, useScroll, useTransform } from 'framer-motion';
import type { MotionValue } from 'framer-motion';
import { useRef } from 'react';
import { FadeIn } from '../components/FadeIn';
import { LiveProjectButton } from '../components/LiveProjectButton';
import { PROJECTS } from '../data/projects';
import type { ProjectItem } from '../data/projects';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

interface StickyProjectCardProps {
  project: ProjectItem;
  index: number;
  totalCards: number;
  progress: MotionValue<number>;
  onSelectProject: (project: ProjectItem) => void;
}

function StickyProjectCard({
  project,
  index,
  totalCards,
  progress,
  onSelectProject,
}: StickyProjectCardProps) {
  const targetScale = 1 - (totalCards - 1 - index) * 0.03;
  const rangeStart = index / totalCards;
  const scale = useTransform(progress, [rangeStart, 1], [1, targetScale]);

  return (
    <div className="h-[85vh] sticky top-24 md:top-32 flex items-start justify-center">
      <div className="w-full max-w-6xl">
        <motion.article
          style={{
            scale,
            top: `${index * 28}px`,
            transformOrigin: 'top center',
          }}
          className="relative rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:p-6 md:p-8 shadow-2xl"
        >
          {/* Top Row */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-3 sm:mb-4">
            <div className="flex items-center gap-4 sm:gap-8 md:gap-10">
              <span
                className="font-black leading-[0.8] text-[#D7E2EA] tabular-nums"
                style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
              >
                {project.number}
              </span>
              <div className="flex flex-col gap-0.5 sm:gap-1">
                <span className="text-xs sm:text-sm md:text-base uppercase tracking-widest text-[#D7E2EA]/60 font-light">
                  {project.category}
                </span>
                <h3 className="text-lg sm:text-2xl md:text-3xl font-medium uppercase tracking-wide text-[#D7E2EA] leading-tight">
                  {project.name}
                </h3>
              </div>
            </div>

            <LiveProjectButton onClick={() => onSelectProject(project)} />
          </div>

          {/* Bottom Row: Two-Column Image Grid (40% / 60%) */}
          <div className="grid grid-cols-1 sm:grid-cols-[2fr_3fr] gap-3 sm:gap-4">
            {/* Left Column (40%): 2 stacked images */}
            <div className="flex flex-col gap-3 sm:gap-4">
              <img
                src={project.col1Images[0]}
                alt={`${project.name} render 1`}
                loading="lazy"
                style={{ height: 'clamp(130px, 16vw, 230px)' }}
                className="w-full object-cover rounded-[40px] sm:rounded-[50px] md:rounded-[60px] bg-[#141414]"
              />
              <img
                src={project.col1Images[1]}
                alt={`${project.name} render 2`}
                loading="lazy"
                style={{ height: 'clamp(160px, 22vw, 340px)' }}
                className="w-full object-cover rounded-[40px] sm:rounded-[50px] md:rounded-[60px] bg-[#141414]"
              />
            </div>

            {/* Right Column (60%): 1 tall image */}
            <div className="h-[220px] sm:h-full">
              <img
                src={project.col2Image}
                alt={`${project.name} showcase render`}
                loading="lazy"
                className="w-full h-full object-cover rounded-[40px] sm:rounded-[50px] md:rounded-[60px] bg-[#141414]"
              />
            </div>
          </div>
        </motion.article>
      </div>
    </div>
  );
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  return (
    <section
      id="projects"
      className="relative z-10 bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 px-5 sm:px-8 md:px-10 pt-20 sm:pt-24 md:pt-32 pb-28 sm:pb-36 md:pb-44"
    >
      <FadeIn delay={0} y={40}>
        <h2
          className="hero-heading font-black uppercase leading-none tracking-tight text-center mb-16 sm:mb-20 md:mb-28"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Project
        </h2>
      </FadeIn>

      <div ref={containerRef} className="relative">
        {PROJECTS.map((project, index) => (
          <StickyProjectCard
            key={project.number}
            project={project}
            index={index}
            totalCards={PROJECTS.length}
            progress={scrollYProgress}
            onSelectProject={onSelectProject}
          />
        ))}
      </div>
    </section>
  );
}
