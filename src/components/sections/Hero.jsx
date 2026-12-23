import { ArrowDownRight, Mail } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { Reveal } from '../ui/Reveal';

export function Hero() {
  return (
    <section
      id="top"
      className="mx-auto max-w-[1160px] px-6 pt-16 pb-20 sm:px-8 sm:pt-24 sm:pb-28"
    >
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left: concise copy & actions */}
        <Reveal className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-teal-400/25 bg-teal-400/[0.08] px-3.5 py-1 text-xs font-medium text-teal-300">
            <span className="h-1.5 w-1.5 rounded-full bg-teal-400" aria-hidden="true" />
            {PROFILE.availability}
          </div>

          <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-50 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
            {PROFILE.headline}
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
            {PROFILE.valueProposition}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-full border border-sky-400/45 bg-sky-400/15 px-6 py-3 text-sm font-semibold text-sky-100 transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-400/70 hover:bg-sky-400/25"
            >
              View Projects
              <ArrowDownRight className="h-4 w-4 text-sky-300" aria-hidden="true" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-white/[0.03] px-6 py-3 text-sm font-medium text-slate-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-white/[0.2] hover:bg-white/[0.06]"
            >
              <Mail className="h-4 w-4 text-slate-400" aria-hidden="true" />
              Contact
            </a>
          </div>
        </Reveal>

        {/* Right: clean focal portrait element */}
        <Reveal delay={100} className="lg:col-span-5">
          <div className="relative mx-auto max-w-[340px] lg:ml-auto lg:mr-0">
            {/* Subtle restrained accent halo */}
            <div
              className="pointer-events-none absolute -inset-px rounded-3xl bg-gradient-to-br from-sky-400/30 via-white/[0.06] to-teal-400/25 opacity-70"
              aria-hidden="true"
            />
            <div className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-[#0e1420] p-3">
              <div className="aspect-[4/4.3] overflow-hidden rounded-2xl border border-white/[0.06] bg-slate-900">
                <img
                  src={PROFILE.portrait}
                  alt={PROFILE.name}
                  className="h-full w-full object-cover object-center"
                />
              </div>

              <div className="mt-3 flex items-center justify-between px-1.5 py-1">
                <div>
                  <p className="text-sm font-semibold text-slate-100">
                    {PROFILE.shortName}
                  </p>
                  <p className="font-mono text-xs text-slate-400">{PROFILE.role}</p>
                </div>
                <span className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-1 font-mono text-[11px] text-slate-400">
                  PH
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
