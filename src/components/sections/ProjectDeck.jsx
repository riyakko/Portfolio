import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Layers, RotateCcw, Sparkles } from 'lucide-react';
import { PROJECTS } from '../../data/projects';
import { ProjectModal } from '../ui/ProjectModal';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

const SPRING_TRANSITION = {
  type: 'spring',
  stiffness: 240,
  damping: 26,
  mass: 0.9,
};

export function ProjectDeck() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [hoveredId, setHoveredId] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const prefersReduced = useReducedMotion();

  const transition = prefersReduced ? { duration: 0.01 } : SPRING_TRANSITION;

  return (
    <section
      id="projects"
      className="mx-auto max-w-[1160px] border-t border-[var(--border-subtle)] px-6 py-20 sm:px-8 sm:py-28"
    >
      <Reveal>
        <SectionHeading
          eyebrow="Projects"
          title="Featured Work"
          description={
            isExpanded
              ? 'Hover a card to preview, or click any project for the full breakdown.'
              : 'An interactive deck of recent web, mobile, and 3D builds.'
          }
          action={
            isExpanded ? (
              <button
                type="button"
                onClick={() => {
                  setIsExpanded(false);
                  setHoveredId(null);
                }}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-xs font-medium text-[var(--text-secondary)] transition-colors duration-200 hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Restack / Scatter
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setIsExpanded(true)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[var(--accent-border)] bg-[var(--accent-bg)] px-4 py-2 text-xs font-medium text-[var(--accent-text)] transition-colors duration-200 hover:bg-[var(--accent-bg-hover)]"
              >
                <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                Spread Cards
              </button>
            )
          }
        />
      </Reveal>

      {/* Interactive Deck Stage */}
      <div className="mt-14">
        {!isExpanded ? (
          /* ── SCATTERED TAROT-STYLE PILE ─────────────────────── */
          <div className="flex flex-col items-center">
            <div
              role="button"
              tabIndex={0}
              aria-label="Click the scattered project deck to spread and explore projects"
              onClick={() => setIsExpanded(true)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  setIsExpanded(true);
                }
              }}
              className="group relative flex h-[370px] w-full max-w-[540px] cursor-pointer items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] sm:h-[410px]"
            >
              {PROJECTS.map((project, index) => {
                const isContain = project.imageFit === 'contain';
                return (
                  <motion.div
                    key={project.id}
                    layoutId={`project-card-${project.id}`}
                    initial={false}
                    animate={{
                      rotate: prefersReduced ? 0 : project.scatter.rotate,
                      x: prefersReduced ? index * 10 - 15 : project.scatter.x,
                      y: prefersReduced ? 0 : project.scatter.y,
                    }}
                    whileHover={
                      prefersReduced
                        ? undefined
                        : {
                            y: project.scatter.y - 10,
                            rotate: project.scatter.rotate * 1.12,
                          }
                    }
                    transition={transition}
                    style={{ zIndex: index + 1 }}
                    className="absolute w-[235px] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface-solid)] shadow-[0_14px_34px_rgba(15,23,42,0.12)] sm:w-[265px]"
                  >
                    {/* Tarot-inspired top rail */}
                    <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--faint)]">
                      <span>{project.cardNumber}</span>
                      <span className="truncate text-[var(--accent)]">
                        {project.category}
                      </span>
                    </div>

                    {/* Preview image */}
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

                    {/* Card face title */}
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

            {/* Subtle click hint */}
            <button
              type="button"
              onClick={() => setIsExpanded(true)}
              className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 font-mono text-xs text-[var(--muted)] transition-colors duration-200 hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
            >
              <Sparkles className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
              Click the deck to explore ({PROJECTS.length} projects)
            </button>
          </div>
        ) : (
          /* ── NEAT ALIGNED HORIZONTAL ROW / RESPONSIVE GRID ──── */
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PROJECTS.map((project, index) => {
              const isContain = project.imageFit === 'contain';
              const isHovered = hoveredId === project.id;

              return (
                <motion.article
                  key={project.id}
                  layoutId={`project-card-${project.id}`}
                  initial={false}
                  animate={{
                    rotate: 0,
                    x: 0,
                    y: isHovered && !prefersReduced ? -12 : 0,
                    scale: isHovered && !prefersReduced ? 1.02 : 1,
                  }}
                  transition={{
                    ...transition,
                    delay: prefersReduced ? 0 : index * 0.03,
                  }}
                  style={{ zIndex: isHovered ? 20 : 1 }}
                  onMouseEnter={() => setHoveredId(project.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  className="relative h-full"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className={`group flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-2xl border bg-[var(--surface-solid)] text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                      isHovered
                        ? 'border-[var(--accent-border)] shadow-[0_20px_42px_rgba(13,148,136,0.14)]'
                        : 'border-[var(--border)] shadow-[0_6px_18px_rgba(15,23,42,0.05)]'
                    }`}
                  >
                    {/* Top rail */}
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

                    {/* Clean resting body */}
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
        )}
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
