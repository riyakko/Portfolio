export function FilterBar({ options, active, onChange, ariaLabel = 'Filter options' }) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className="inline-flex flex-wrap items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.02] p-1"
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
            className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 sm:text-sm ${
              isActive
                ? 'border border-sky-400/35 bg-sky-400/15 text-sky-200'
                : 'border border-transparent text-slate-400 hover:bg-white/[0.04] hover:text-slate-200'
            }`}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}
