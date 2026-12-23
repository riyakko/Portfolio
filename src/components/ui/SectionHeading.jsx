export function SectionHeading({ eyebrow, title, description, action }) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl">
        {eyebrow && (
          <p className="mb-3 inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.16em] text-[var(--accent)]">
            <span
              className="h-1.5 w-1.5 rounded-full bg-[var(--accent-2)]"
              aria-hidden="true"
            />
            {eyebrow}
          </p>
        )}
        <h2 className="text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl">
          {title}
        </h2>
        {description && (
          <p className="mt-2.5 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
