export function FilterBar({ options, active, onChange, ariaLabel = 'Filter options' }) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className="inline-flex flex-wrap items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface-subtle)] p-1"
    >
      {options.map((option) => {
        const isActive = option === active;
        return (
          <button
            key={option}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(option)}
            className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] sm:text-sm ${
              isActive
                ? 'border border-[var(--accent-border)] bg-[var(--accent-bg)] text-[var(--accent-text)]'
                : 'border border-transparent text-[var(--muted)] hover:bg-[var(--surface-subtle)] hover:text-[var(--text)]'
            }`}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}
