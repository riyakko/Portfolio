import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FolderGit2, X } from 'lucide-react';

const INVERT_IN_DARK = new Set(['threejs', 'vercel']);

export function SkillModal({ skill, onClose }) {
  const closeBtnRef = useRef(null);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    if (!skill) return;

    previousFocusRef.current = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      previousFocusRef.current?.focus?.();
    };
  }, [skill, onClose]);

  return (
    <AnimatePresence>
      {skill && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="skill-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--backdrop)] p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-md overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface-solid)] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-4 border-b border-[var(--border-subtle)] px-6 py-5">
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] p-2">
                  <img
                    src={skill.icon}
                    alt={skill.name}
                    className={`h-full w-full object-contain ${
                      INVERT_IN_DARK.has(skill.id)
                        ? '[html[data-theme=dark]_&]:invert'
                        : ''
                    }`}
                  />
                </div>
                <div>
                  <h3
                    id="skill-modal-title"
                    className="text-lg font-bold tracking-tight text-[var(--text)]"
                  >
                    {skill.name}
                  </h3>
                  <div className="mt-1 flex flex-wrap gap-1.5">
                    {skill.usedFor.map((cat) => (
                      <span
                        key={cat}
                        className="rounded-full border border-[var(--accent-border)] bg-[var(--accent-bg)] px-2 py-0.5 font-mono text-[10px] font-medium text-[var(--accent-text)]"
                      >
                        {cat}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close skill breakdown"
                className="cursor-pointer rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] p-2 text-[var(--muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text)] focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="space-y-5 px-6 py-5">
              {/* Proficiency bar */}
              <div>
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="text-[var(--faint)]">Proficiency Level</span>
                  <span className="font-semibold text-[var(--accent-text)]">
                    {skill.proficiency} ({skill.levelPct}%)
                  </span>
                </div>
                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[var(--surface-subtle)] ring-1 ring-[var(--border-subtle)]">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${skill.levelPct}%` }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full rounded-full bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)]"
                  />
                </div>
              </div>

              {/* Usage breakdown */}
              <div>
                <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--faint)]">
                  How I Use It
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {skill.summary}
                </p>
              </div>

              {/* Linked projects */}
              {skill.projects?.length > 0 && (
                <div>
                  <h4 className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--faint)]">
                    <FolderGit2 className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                    Used In Projects
                  </h4>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {skill.projects.map((proj) => (
                      <span
                        key={proj}
                        className="rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] px-2.5 py-1 text-xs font-medium text-[var(--text)]"
                      >
                        {proj}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
