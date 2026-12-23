import { useMemo, useState } from 'react';
import { Database, Layout, Smartphone, Wrench } from 'lucide-react';
import { CAPABILITY_GROUPS, SKILL_CATEGORIES } from '../../data/skills';
import { FilterBar } from '../ui/FilterBar';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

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
      className="mx-auto max-w-[1160px] border-t border-white/[0.06] px-6 py-20 sm:px-8 sm:py-28"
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
              <div className="flex h-full flex-col rounded-2xl border border-white/[0.08] bg-[#0e1420]/80 p-6 transition-colors duration-200 hover:border-sky-400/25">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-400/10 text-sky-300">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-semibold text-slate-100">
                    {group.category}
                  </h3>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-400">
                  {group.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill.name}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.07] bg-white/[0.025] px-2.5 py-1 text-xs font-medium text-slate-200"
                    >
                      {skill.name}
                      {skill.level === 'Certified' && (
                        <span
                          className="h-1.5 w-1.5 rounded-full bg-teal-400"
                          title="Certified"
                          aria-label="Certified"
                        />
                      )}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
