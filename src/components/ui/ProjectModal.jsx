import { useEffect } from 'react';
import { ExternalLink, Github, Layers, User, X } from 'lucide-react';

export function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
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
      className="animate-modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-[#04070d]/80 p-4 backdrop-blur-md sm:p-6"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="animate-modal-panel flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0d1320]"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-white/[0.07] px-6 py-5">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-sky-400/30 bg-sky-400/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-sky-300">
                {project.primaryCategory}
              </span>
              <span className="font-mono text-xs text-slate-500">{project.year}</span>
            </div>
            <h3
              id="project-modal-title"
              className="mt-2 text-xl font-bold tracking-tight text-slate-50 sm:text-2xl"
            >
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="cursor-pointer rounded-lg border border-white/[0.08] bg-white/[0.03] p-2 text-slate-400 transition-colors duration-200 hover:border-white/[0.16] hover:text-slate-100 focus-visible:outline-2 focus-visible:outline-sky-400"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="overflow-y-auto px-6 py-6">
          {/* Preview media */}
          <div
            className={`aspect-[16/9] w-full overflow-hidden rounded-xl border border-white/[0.07] ${
              isContain ? 'bg-slate-900/90 p-6' : 'bg-slate-900'
            }`}
          >
            <img
              src={project.image}
              alt={`${project.title} preview`}
              className={`h-full w-full ${isContain ? 'object-contain' : 'object-cover'}`}
            />
          </div>

          <p className="mt-5 text-sm leading-relaxed text-slate-300 sm:text-base">
            {project.summary}
          </p>

          {/* Role strip */}
          <div className="mt-5 flex items-center gap-2.5 rounded-xl border border-white/[0.07] bg-white/[0.02] px-4 py-3 text-sm">
            <User className="h-4 w-4 shrink-0 text-teal-400" aria-hidden="true" />
            <span className="text-slate-400">Role:</span>
            <span className="font-medium text-slate-100">{project.role}</span>
          </div>

          {/* Architecture notes */}
          <div className="mt-6">
            <h4 className="flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.14em] text-sky-400">
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              Architecture Notes
            </h4>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
              {project.architecture}
            </p>
          </div>

          {/* Highlights */}
          {project.highlights?.length > 0 && (
            <div className="mt-6">
              <h4 className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-slate-400">
                Key Highlights
              </h4>
              <ul className="mt-2.5 space-y-2">
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300"
                  >
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-400"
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
            <h4 className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-slate-400">
              Tech Stack
            </h4>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-xs text-slate-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] bg-[#0a0f1a] px-6 py-4">
          <div className="flex flex-wrap items-center gap-3">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-sky-400/40 bg-sky-400/15 px-4 py-2 text-sm font-medium text-sky-200 transition-colors duration-200 hover:bg-sky-400/25"
              >
                <ExternalLink className="h-4 w-4" />
                Live Site
              </a>
            ) : (
              <span className="inline-flex items-center rounded-lg border border-white/[0.06] bg-white/[0.02] px-3.5 py-2 text-xs text-slate-500">
                Live demo link coming soon
              </span>
            )}

            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/[0.1] bg-white/[0.03] px-4 py-2 text-sm font-medium text-slate-200 transition-colors duration-200 hover:border-white/[0.2] hover:bg-white/[0.06]"
              >
                <Github className="h-4 w-4" />
                Repository
              </a>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer text-xs font-medium text-slate-400 transition-colors hover:text-slate-200"
          >
            Press Esc to close
          </button>
        </div>
      </div>
    </div>
  );
}
