import { ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

export function AboutHighlights() {
  return (
    <section
      id="about"
      className="mx-auto max-w-[1160px] border-t border-[var(--border-subtle)] px-6 py-20 sm:px-8 sm:py-28"
    >
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
        {/* Left: compact narrative */}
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

        {/* Right: scannable highlights & milestones strip */}
        <Reveal delay={80} className="lg:col-span-7">
          <div className="divide-y divide-[var(--border-subtle)] rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
            {PROFILE.about.highlights.map((item) => (
              <div
                key={item.title}
                className="flex flex-col gap-2 px-6 py-5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="font-mono text-xs text-[var(--accent)]">{item.period}</p>
                  <h3 className="mt-1 text-sm font-semibold text-[var(--text)] sm:text-base">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-sm text-[var(--muted)]">{item.subtitle}</p>
                </div>

                {item.href && (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex shrink-0 items-center gap-1 self-start rounded-full border border-[var(--border)] bg-[var(--surface-subtle)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors duration-200 hover:border-[var(--accent-border)] hover:text-[var(--accent)] sm:self-center"
                  >
                    Credential
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
