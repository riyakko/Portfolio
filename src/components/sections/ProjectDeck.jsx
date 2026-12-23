import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Layers, RotateCcw, Sparkles } from 'lucide-react';
import { PROJECTS } from '../../data/projects';
import { ProjectModal } from '../ui/ProjectModal';
import { Reveal } from '../ui/Reveal';
import { SectionDivider } from '../ui/SectionDivider';
import { SectionHeading } from '../ui/SectionHeading';

const SPRING_TRANSITION = {
  type: 'spring',
  stiffness: 240,
  damping: 25,
  mass: 0.9,
};

// Gentle tarot-hand fan angles & subtle vertical arc for the 4-card overlapping row
const FAN_ANGLES = [-4.5, -1.5, 1.5, 4.5];
const FAN_ARC_Y = [10, 0, 0, 10];

export function ProjectDeck() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const prefersReduced = useReducedMotion();

  const transition = prefersReduced ? { duration: 0.01 } : SPRING_TRANSITION;

  return (
    <>
      <SectionDivider />
      <section
        id="projects"
        className="mx-auto max-w-[1160px] px-6 py-20 sm:px-8 sm:py-28"
      >
      <Reveal>
        <SectionHeading
          eyebrow="Projects"
          title="Featured Work"
          description={
            isExpanded
              ? 'Hover any card in the fanned row to pull it forward, or click to inspect.'
              : 'An interactive deck of recent web, mobile, and 3D builds.'
          }
          action={
            isExpanded ? (
              <button
                type="button"
                onClick={() => {
                  setIsExpanded(false);
                  setHoveredIndex(null);
                }}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-xs font-medium text-[var(--text-secondary)] transition-colors duration-200 hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Restack
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setIsExpanded(true)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[var(--accent-border)] bg-[var(--accent-bg)] px-4 py-2 text-xs font-medium text-[var(--accent-text)] transition-colors duration-200 hover:bg-[var(--accent-bg-hover)]"
              >
                <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                Spread Deck
              </button>
            )
          }
        />
      </Reveal>

      {/* Interactive Deck Stage */}
      <div className="mt-14">
        {!isExpanded ? (
          /* ── STATE 1: TIGHT SCATTERED PILE ──────────────────── */
          <div className="flex flex-col items-center">
            <div
              role="button"
              tabIndex={0}
              aria-label="Click deck to spread and explore projects"
              onClick={() => setIsExpanded(true)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  setIsExpanded(true);
                }
              }}
              className="group relative flex h-[370px] w-full max-w-[460px] cursor-pointer items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] sm:h-[410px]"
            >
              {PROJECTS.map((project, index) => {
                const isContain = project.imageFit === 'contain';
                const targetRotate = prefersReduced ? 0 : project.scatter.rotate;
                const targetX = prefersReduced
                  ? index * 8 - 12
                  : project.scatter.x * 0.55;
                const targetY = prefersReduced ? 0 : project.scatter.y;

                return (
                  <motion.div
                    key={project.id}
                    layoutId={`project-card-${project.id}`}
                    initial={
                      prefersReduced
                        ? false
                        : { opacity: 0, x: 0, y: 72, rotate: 0, scale: 0.88 }
                    }
                    whileInView={{
                      opacity: 1,
                      rotate: targetRotate,
                      x: targetX,
                      y: targetY,
                      scale: 1,
                    }}
                    viewport={{ once: false, amount: 0.25 }}
                    whileHover={
                      prefersReduced
                        ? undefined
                        : {
                            y: targetY - 10,
                            rotate: targetRotate * 1.15,
                          }
                    }
                    transition={{
                      ...transition,
                      delay: prefersReduced ? 0 : index * 0.085,
                    }}
                    style={{ zIndex: index + 1 }}
                    className="absolute w-[240px] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface-solid)] shadow-[0_14px_34px_rgba(15,23,42,0.14)] sm:w-[270px]"
                  >
                    <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--faint)]">
                      <span>{project.cardNumber}</span>
                      <span className="truncate text-[var(--accent)]">
                        {project.category}
                      </span>
                    </div>

                    <div
                      className={`aspect-[16/10] w-full overflow-hidden border-b border-[var(--border-subtle)] ${
                        isContain
                          ? 'bg-[var(--surface-subtle)] p-4'
                          : 'bg-[var(--bg)]'
                      }`}
                    >
                      <img
                        src={project.image}
                        alt={project.title}
                        className={`h-full w-full ${
                          isContain ? 'object-contain' : 'object-cover'
                        }`}
                      />
                    </div>

                    <div className="p-4">
                      <h3 className="text-base font-bold tracking-tight text-[var(--text)]">
                        {project.title}
                      </h3>
                      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[var(--muted)]">
                        {project.summary}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setIsExpanded(true)}
              className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 font-mono text-xs text-[var(--muted)] transition-colors duration-200 hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
            >
              <Sparkles className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
              Click deck to spread ({PROJECTS.length} projects)
            </button>
          </div>
        ) : (
          /* ── STATE 2: OVERLAPPING FANNED ROW WITH PEEK HOVER ── */
          <div className="flex flex-col items-center py-6 sm:py-10">
            <div className="flex w-full flex-col items-center md:flex-row md:items-stretch md:justify-center">
              {PROJECTS.map((project, index) => {
                const isContain = project.imageFit === 'contain';
                const isHovered = hoveredIndex === index;

                // Gently nudge neighbor cards aside so hovered card breathes cleanly
                let nudgeX = 0;
                if (hoveredIndex !== null && !isHovered && !prefersReduced) {
                  nudgeX = index < hoveredIndex ? -22 : 22;
                }

                const baseRotate = prefersReduced ? 0 : FAN_ANGLES[index] ?? 0;
                const baseY = prefersReduced ? 0 : FAN_ARC_Y[index] ?? 0;

                return (
                  <motion.article
                    key={project.id}
                    layoutId={`project-card-${project.id}`}
                    initial={false}
                    animate={{
                      rotate: isHovered ? 0 : baseRotate,
                      x: nudgeX,
                      y: isHovered && !prefersReduced ? -30 : baseY,
                      scale: isHovered && !prefersReduced ? 1.05 : 1,
                    }}
                    transition={transition}
                    style={{ zIndex: isHovered ? 50 : index + 1 }}
                    onMouseEnter={() => setHoveredIndex(index)}
                    onMouseLeave={() => setHoveredIndex(null)}
                    className={`relative w-full max-w-[300px] shrink-0 md:w-[285px] lg:w-[305px] ${
                      index > 0 ? '-mt-16 md:mt-0 md:-ml-20 lg:-ml-24' : ''
                    }`}
                  >
                    <button
                      type="button"
                      onFocus={() => setHoveredIndex(index)}
                      onBlur={() => setHoveredIndex(null)}
                      onClick={() => setSelectedProject(project)}
                      className={`group flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-2xl border bg-[var(--surface-solid)] text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                        isHovered
                          ? 'border-[var(--accent-border)] shadow-[0_26px_54px_rgba(15,23,42,0.26)]'
                          : 'border-[var(--border)] shadow-[0_12px_28px_rgba(15,23,42,0.12)]'
                      }`}
                    >
                      {/* Tarot card top rail */}
                      <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--faint)]">
                        <span>{project.cardNumber}</span>
                        <span className="truncate text-[var(--accent)]">
                          {project.category}
                        </span>
                      </div>

                      {/* Thumbnail */}
                      <div
                        className={`aspect-[16/10] w-full overflow-hidden border-b border-[var(--border-subtle)] ${
                          isContain
                            ? 'bg-[var(--surface-subtle)] p-5'
                            : 'bg-[var(--bg)]'
                        }`}
                      >
                        <img
                          src={project.image}
                          alt={`${project.title} preview`}
                          loading="lazy"
                          className={`h-full w-full transition-transform duration-300 ease-out group-hover:scale-[1.04] ${
                            isContain ? 'object-contain' : 'object-cover'
                          }`}
                        />
                      </div>

                      {/* Card body */}
                      <div className="flex flex-1 flex-col justify-between gap-4 p-5">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="text-base font-bold tracking-tight text-[var(--text)] transition-colors group-hover:text-[var(--accent)]">
                              {project.title}
                            </h3>
                            <ArrowUpRight
                              className="mt-0.5 h-4 w-4 shrink-0 text-[var(--faint)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]"
                              aria-hidden="true"
                            />
                          </div>
                          <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[var(--muted)]">
                            {project.summary}
                          </p>
                        </div>

                        <div className="flex items-center justify-between gap-2 pt-1">
                          <div className="flex flex-wrap gap-1">
                            {project.stack.slice(0, 2).map((tech) => (
                              <span
                                key={tech}
                                className="rounded-md border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-secondary)]"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                          <span className="shrink-0 font-mono text-[11px] font-medium text-[var(--accent)]">
                            Inspect
                          </span>
                        </div>
                      </div>
                    </button>
                  </motion.article>
                );
              })}
            </div>
          </div>
        )}
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
      </section>
    </>
  );
}
