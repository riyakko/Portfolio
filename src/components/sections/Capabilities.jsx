import { useMemo, useState } from 'react';
import { Database, Layout, Smartphone, Wrench } from 'lucide-react';
import { CAPABILITY_GROUPS, SKILL_CATEGORIES } from '../../data/skills';
import { FilterBar } from '../ui/FilterBar';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';
import { TechBadge } from '../ui/TechBadge';

const CATEGORY_ICONS = {
  Frontend: Layout,
  'Backend & Data': Database,
  Mobile: Smartphone,
  Tools: Wrench,
};

export function Capabilities() {
  const [activeCategory, setActiveCategory] = useState('All');

  const visibleGroups = useMemo(() => {
    if (activeCategory === 'All') return CAPABILITY_GROUPS;
    return CAPABILITY_GROUPS.filter((group) => group.category === activeCategory);
  }, [activeCategory]);

  return (
    <section
      id="capabilities"
      className="mx-auto max-w-[1160px] border-t border-[var(--border-subtle)] px-6 py-20 sm:px-8 sm:py-28"
    >
      <Reveal>
        <SectionHeading
          eyebrow="Capabilities"
          title="Stack & Core Skills"
          description="Focused tools across frontend, backend data, mobile, and product design."
          action={
            <FilterBar
              options={SKILL_CATEGORIES}
              active={activeCategory}
              onChange={setActiveCategory}
              ariaLabel="Filter capabilities by domain"
            />
          }
        />
      </Reveal>

      <div
        key={activeCategory}
        className={`mt-12 grid gap-5 ${
          visibleGroups.length === 1
            ? 'grid-cols-1 md:max-w-2xl'
            : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
        }`}
      >
        {visibleGroups.map((group, index) => {
          const Icon = CATEGORY_ICONS[group.category] || Layout;

          return (
            <Reveal key={group.id} delay={Math.min(index * 50, 150)}>
              <div className="flex h-full flex-col rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-border)]">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--accent-bg)] text-[var(--accent)]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <h3 className="text-base font-semibold text-[var(--text)]">
                      {group.category}
                    </h3>
                  </div>
                  <span className="font-mono text-[11px] text-[var(--faint)]">
                    {group.skills.length}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
                  {group.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <TechBadge
                      key={skill.name}
                      name={skill.name}
                      certified={skill.level === 'Certified'}
                    />
                  ))}
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>

      <p className="mt-6 flex items-center gap-2 font-mono text-xs text-[var(--faint)]">
        <span
          className="h-1.5 w-1.5 rounded-full bg-[var(--accent-2)]"
          aria-hidden="true"
        />
        Indicates verified certification
      </p>
    </section>
  );
}
