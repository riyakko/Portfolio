import { PROFILE } from '../../data/profile';
import { Reveal, StaggerGroup, StaggerItem } from '../ui/Reveal';
import { SectionDivider } from '../ui/SectionDivider';
import { SectionHeading } from '../ui/SectionHeading';

export function About() {
  return (
    <>
      <SectionDivider />
      <section
        id="about"
        className="mx-auto max-w-[1160px] px-6 py-20 sm:px-8 sm:py-28"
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

          <div className="lg:col-span-7">
            <StaggerGroup className="divide-y divide-[var(--border-subtle)] rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
              {PROFILE.about.highlights.map((item) => (
                <StaggerItem key={item.title} className="px-6 py-5">
                  <p className="font-mono text-xs text-[var(--accent)]">{item.period}</p>
                  <h3 className="mt-1 text-sm font-semibold text-[var(--text)] sm:text-base">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-sm text-[var(--muted)]">{item.subtitle}</p>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </div>
      </section>
    </>
  );
}
