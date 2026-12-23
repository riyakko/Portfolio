import { ArrowUpRight } from 'lucide-react';

/**
 * ProjectCard intentionally surfaces at most 3 data points at rest:
 * 1. Title
 * 2. 1-line summary
 * 3. Up to 3 key tags + inspect cue
 * All deep details (role, architecture, links) are revealed in ProjectModal.
 */
export function ProjectCard({ project, onSelect }) {
  const isContain = project.imageFit === 'contain';

  return (
    <article className="group h-full">
      <button
        type="button"
        onClick={() => onSelect(project)}
        className="flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0e1420]/90 text-left transition-all duration-200 ease-out hover:-translate-y-1 hover:border-sky-400/35 hover:bg-[#111928] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
      >
        {/* Clean visual thumbnail */}
        <div
          className={`relative aspect-[16/10] w-full overflow-hidden border-b border-white/[0.06] ${
            isContain ? 'bg-slate-900/90 p-6' : 'bg-slate-900'
          }`}
        >
          <img
            src={project.image}
            alt={`${project.title} preview`}
            loading="lazy"
            className={`h-full w-full transition-transform duration-300 ease-out group-hover:scale-[1.03] ${
              isContain ? 'object-contain' : 'object-cover'
            }`}
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0e1420]/70 via-transparent to-transparent"
            aria-hidden="true"
          />
        </div>

        {/* Minimal resting body: max 3 data points */}
        <div className="flex flex-1 flex-col justify-between gap-5 p-6">
          <div>
            {/* 1. Title */}
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-lg font-semibold tracking-tight text-slate-50 transition-colors duration-200 group-hover:text-sky-300">
                {project.title}
              </h3>
              <ArrowUpRight
                className="h-4 w-4 shrink-0 text-slate-500 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-sky-400"
                aria-hidden="true"
              />
            </div>

            {/* 2. 1-line summary */}
            <p className="mt-2 line-clamp-1 text-sm text-slate-400">
              {project.summary}
            </p>
          </div>

          {/* 3. Key tags + inspect cue */}
          <div className="flex items-center justify-between gap-3 pt-1">
            <div className="flex flex-wrap gap-1.5">
              {project.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-slate-300"
                >
                  {tag}
                </span>
              ))}
            </div>
            <span className="shrink-0 text-xs font-medium text-sky-400/90 opacity-80 transition-opacity duration-200 group-hover:opacity-100">
              Details
            </span>
          </div>
        </div>
      </button>
    </article>
  );
}
