import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  ExternalLink,
  Github,
  Lightbulb,
  Target,
  User,
  X,
} from 'lucide-react';
import { TechBadge } from './TechBadge';

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function ProjectModal({ project, onClose }) {
  const panelRef = useRef(null);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    if (!project) return;

    previousFocusRef.current = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const panel = panelRef.current;
    const focusables = panel ? [...panel.querySelectorAll(FOCUSABLE_SELECTOR)] : [];
    focusables[0]?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }

      if (event.key === 'Tab' && panel) {
        const nodes = [...panel.querySelectorAll(FOCUSABLE_SELECTOR)];
        if (!nodes.length) return;
        const first = nodes[0];
        const last = nodes[nodes.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      previousFocusRef.current?.focus?.();
    };
  }, [project, onClose]);

  const isContain = project?.imageFit === 'contain';

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--backdrop)] p-4 backdrop-blur-md sm:p-6"
        >
          <motion.div
            ref={panelRef}
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface-solid)] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] px-6 py-5">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-[var(--accent-border)] bg-[var(--accent-bg)] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[var(--accent-text)]">
                    {project.category}
                  </span>
                  <span className="font-mono text-xs text-[var(--faint)]">
                    {project.year}
                  </span>
                </div>
                <h3
                  id="project-modal-title"
                  className="mt-2 text-xl font-bold tracking-tight text-[var(--text)] sm:text-2xl"
                >
                  {project.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project overview"
                className="cursor-pointer rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] p-2 text-[var(--muted)] transition-colors duration-200 hover:border-[var(--border-strong)] hover:text-[var(--text)] focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable body */}
            <div className="overflow-y-auto px-6 py-6">
              {/* Preview image */}
              <div
                className={`aspect-[16/9] w-full overflow-hidden rounded-xl border border-[var(--border-subtle)] ${
                  isContain ? 'bg-[var(--surface-subtle)] p-6' : 'bg-[var(--bg)]'
                }`}
              >
                <img
                  src={project.image}
                  alt={`${project.title} preview`}
                  className={`h-full w-full ${
                    isContain ? 'object-contain' : 'object-cover'
                  }`}
                />
              </div>

              {/* Description */}
              <p className="mt-5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                {project.description}
              </p>

              {/* Role */}
              <div className="mt-5 flex items-center gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-4 py-3 text-sm">
                <User
                  className="h-4 w-4 shrink-0 text-[var(--accent)]"
                  aria-hidden="true"
                />
                <span className="text-[var(--muted)]">Role:</span>
                <span className="font-medium text-[var(--text)]">
                  {project.role}
                </span>
              </div>

              {/* Problem & Solution */}
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-4">
                  <h4 className="flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--muted)]">
                    <Target className="h-3.5 w-3.5 text-[var(--accent-2)]" aria-hidden="true" />
                    Problem
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {project.problem}
                  </p>
                </div>

                <div className="rounded-xl border border-[var(--accent-border)] bg-[var(--accent-bg)] p-4">
                  <h4 className="flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--accent-text)]">
                    <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
                    Solution
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {project.solution}
                  </p>
                </div>
              </div>

              {/* Key features */}
              {project.features?.length > 0 && (
                <div className="mt-6">
                  <h4 className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-[var(--muted)]">
                    Key Features
                  </h4>
                  <ul className="mt-2.5 space-y-2">
                    {project.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Tech stack */}
              <div className="mt-6">
                <h4 className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-[var(--muted)]">
                  Tech Stack
                </h4>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <TechBadge key={tech} name={tech} />
                  ))}
                </div>
              </div>
            </div>

            {/* Footer actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] bg-[var(--bg)] px-6 py-4">
              <div className="flex flex-wrap items-center gap-3">
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-[var(--accent-border)] bg-[var(--accent-bg)] px-4 py-2 text-sm font-medium text-[var(--accent-text)] transition-colors duration-200 hover:bg-[var(--accent-bg-hover)]"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Live Demo
                  </a>
                ) : (
                  <span className="inline-flex items-center rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-3.5 py-2 text-xs text-[var(--faint)]">
                    Live demo coming soon
                  </span>
                )}

                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] px-4 py-2 text-sm font-medium text-[var(--text)] transition-colors duration-200 hover:border-[var(--border-strong)]"
                  >
                    <Github className="h-4 w-4" />
                    GitHub
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer text-xs font-medium text-[var(--muted)] transition-colors hover:text-[var(--text)]"
              >
                Press Esc to close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
