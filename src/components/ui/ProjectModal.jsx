import { useEffect, useRef } from 'react';
import { ExternalLink, Github, Layers, Sparkles, User, X } from 'lucide-react';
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

  if (!project) return null;

  const isContain = project.imageFit === 'contain';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
      className="animate-modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-[var(--backdrop)] p-4 backdrop-blur-md sm:p-6"
    >
      <div
        ref={panelRef}
        onClick={(event) => event.stopPropagation()}
        className="animate-modal-panel flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface-solid)]"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] px-6 py-5">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-[var(--accent-border)] bg-[var(--accent-bg)] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[var(--accent-text)]">
                {project.primaryCategory}
              </span>
              <span className="font-mono text-xs text-[var(--faint)]">{project.year}</span>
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
            aria-label="Close project details"
            className="cursor-pointer rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] p-2 text-[var(--muted)] transition-colors duration-200 hover:border-[var(--border-strong)] hover:text-[var(--text)] focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="overflow-y-auto px-6 py-6">
          {/* Preview media */}
          <div
            className={`aspect-[16/9] w-full overflow-hidden rounded-xl border border-[var(--border-subtle)] ${
              isContain ? 'bg-[var(--surface-subtle)] p-6' : 'bg-[var(--bg)]'
            }`}
          >
            <img
              src={project.image}
              alt={`${project.title} preview`}
              className={`h-full w-full ${isContain ? 'object-contain' : 'object-cover'}`}
            />
          </div>

          <p className="mt-5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            {project.summary}
          </p>

          {/* Role & Outcome strip */}
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <div className="flex items-start gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-4 py-3 text-sm">
              <User className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--faint)]">
                  Role
                </p>
                <p className="mt-0.5 font-medium text-[var(--text)]">{project.role}</p>
              </div>
            </div>

            {project.impact && (
              <div className="flex items-start gap-2.5 rounded-xl border border-[var(--accent-2-border)] bg-[var(--accent-2-bg)] px-4 py-3 text-sm">
                <Sparkles
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-2)]"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent-2-text)]">
                    Outcome
                  </p>
                  <p className="mt-0.5 text-[var(--text-secondary)]">{project.impact}</p>
                </div>
              </div>
            )}
          </div>

          {/* Architecture notes */}
          <div className="mt-6">
            <h4 className="flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.14em] text-[var(--accent)]">
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              Architecture Notes
            </h4>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
              {project.architecture}
            </p>
          </div>

          {/* Highlights */}
          {project.highlights?.length > 0 && (
            <div className="mt-6">
              <h4 className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-[var(--muted)]">
                Key Highlights
              </h4>
              <ul className="mt-2.5 space-y-2">
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                  >
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-2)]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Stack badges */}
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
                Live Site
              </a>
            ) : (
              <span className="inline-flex items-center rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-3.5 py-2 text-xs text-[var(--faint)]">
                Live demo link coming soon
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
                Repository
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
      </div>
    </div>
  );
}
