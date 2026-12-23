import { ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

export function AboutHighlights() {
  return (
    <section
      id="about"
      className="mx-auto max-w-[1160px] border-t border-white/[0.06] px-6 py-20 sm:px-8 sm:py-28"
    >
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
        {/* Left: compact narrative */}
        <Reveal className="lg:col-span-5">
          <SectionHeading
            eyebrow="About"
            title="Design clarity meets practical engineering."
          />
          <p className="mt-5 text-sm leading-relaxed text-slate-400 sm:text-base">
            {PROFILE.about.narrative}
          </p>
          <p className="mt-5 font-mono text-xs text-slate-500">
            Based in {PROFILE.location}
          </p>
        </Reveal>

        {/* Right: scannable highlights & milestones strip */}
        <Reveal delay={80} className="lg:col-span-7">
          <div className="divide-y divide-white/[0.07] rounded-2xl border border-white/[0.08] bg-[#0e1420]/70">
            {PROFILE.about.highlights.map((item) => (
              <div
                key={item.title}
                className="flex flex-col gap-2 px-6 py-5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="font-mono text-xs text-sky-400/90">{item.period}</p>
                  <h3 className="mt-1 text-sm font-semibold text-slate-100 sm:text-base">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-sm text-slate-400">{item.subtitle}</p>
                </div>

                {item.href && (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex shrink-0 items-center gap-1 self-start rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors duration-200 hover:border-sky-400/35 hover:text-sky-200 sm:self-center"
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
