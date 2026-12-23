import { PROFILE } from '../../data/profile';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

export function About() {
  return (
    <section
      id="about"
      className="mx-auto max-w-[1160px] border-t border-[var(--border-subtle)] px-6 py-20 sm:px-8 sm:py-28"
    >
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
        <Reveal className="lg:col-span-5">
          <SectionHeading
            eyebrow="About"
            title="Design clarity meets practical engineering."
          />
          <p className="mt-5 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
            {PROFILE.about.narrative}
          </p>
          <p className="mt-5 font-mono text-xs text-[var(--faint)]">
            Based in {PROFILE.location}
          </p>
        </Reveal>

        <Reveal delay={80} className="lg:col-span-7">
          <div className="divide-y divide-[var(--border-subtle)] rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
            {PROFILE.about.highlights.map((item) => (
              <div key={item.title} className="px-6 py-5">
                <p className="font-mono text-xs text-[var(--accent)]">{item.period}</p>
                <h3 className="mt-1 text-sm font-semibold text-[var(--text)] sm:text-base">
                  {item.title}
                </h3>
                <p className="mt-0.5 text-sm text-[var(--muted)]">{item.subtitle}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
