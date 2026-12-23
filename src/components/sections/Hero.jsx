import { ArrowDownRight, FileText, Mail, MapPin } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { Reveal } from '../ui/Reveal';

export function Hero() {
  return (
    <section
      id="top"
      className="relative mx-auto max-w-[1160px] px-6 pt-16 pb-20 sm:px-8 sm:pt-24 sm:pb-28 lg:pt-28 lg:pb-32"
    >
      <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
        {/* Left: editorial title-page typography & actions */}
        <Reveal className="lg:col-span-7">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-2-border)] bg-[var(--accent-2-bg)] px-3.5 py-1 text-xs font-medium text-[var(--accent-2-text)]">
              <span
                className="h-1.5 w-1.5 rounded-full bg-[var(--accent-2)]"
                aria-hidden="true"
              />
              {PROFILE.availability}
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--faint)]">
              Edition · 2025
            </span>
          </div>

          <h1 className="mt-7 text-4xl font-bold tracking-tight text-[var(--text)] sm:text-5xl lg:text-[3.6rem] lg:leading-[1.06]">
            Crafting digital products with{' '}
            <span className="font-editorial bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)] bg-clip-text text-[1.12em] font-normal italic text-transparent">
              clarity
            </span>{' '}
            &amp;{' '}
            <span className="font-editorial bg-gradient-to-r from-[var(--accent-2)] to-[var(--accent)] bg-clip-text text-[1.12em] font-normal italic text-transparent">
              restraint
            </span>
            .
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[var(--muted)] sm:text-lg">
            {PROFILE.valueProposition}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-border)] bg-[var(--accent-bg)] px-6 py-3 text-sm font-semibold text-[var(--accent-text)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--accent-bg-hover)]"
            >
              View Projects
              <ArrowDownRight className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface-subtle)] px-6 py-3 text-sm font-medium text-[var(--text)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--border-strong)]"
            >
              <Mail className="h-4 w-4 text-[var(--muted)]" aria-hidden="true" />
              Contact
            </a>

            {PROFILE.resumeUrl && (
              <a
                href={PROFILE.resumeUrl}
                target={PROFILE.resumeUrl.startsWith('mailto:') ? undefined : '_blank'}
                rel={PROFILE.resumeUrl.startsWith('mailto:') ? undefined : 'noreferrer'}
                className="inline-flex items-center gap-1.5 px-2.5 py-2 text-sm font-medium text-[var(--muted)] transition-colors duration-200 hover:text-[var(--accent)]"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                Resume
              </a>
            )}
          </div>

          {/* Quiet editorial signature line */}
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[var(--border-subtle)] pt-6 font-mono text-xs text-[var(--faint)]">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
              {PROFILE.location}
            </span>
            <span>BSIT · Mobile &amp; Web Applications</span>
          </div>
        </Reveal>

        {/* Right: signature architectural portrait frame */}
        <Reveal delay={100} className="lg:col-span-5">
          <div className="relative mx-auto max-w-[350px] lg:ml-auto lg:mr-0">
            {/* Subtle offset architectural ghost frame */}
            <div
              className="pointer-events-none absolute -right-3 -bottom-3 h-full w-full rounded-[26px] border border-[var(--accent-border)] opacity-55"
              aria-hidden="true"
            />

            {/* Delicate corner registration marks */}
            <span
              className="pointer-events-none absolute -top-5 -left-5 font-mono text-xs text-[var(--faint)] select-none"
              aria-hidden="true"
            >
              +
            </span>
            <span
              className="pointer-events-none absolute -right-6 -bottom-6 font-mono text-xs text-[var(--accent)] select-none"
              aria-hidden="true"
            >
              +
            </span>

            {/* Soft static ambient glow behind portrait */}
            <div
              className="pointer-events-none absolute -inset-6 -z-10 rounded-full blur-3xl"
              style={{
                background:
                  'radial-gradient(circle, var(--aura-primary) 0%, var(--aura-secondary) 55%, transparent 75%)',
              }}
              aria-hidden="true"
            />

            {/* Main gallery mat card */}
            <div className="relative overflow-hidden rounded-[26px] border border-[var(--border)] bg-[var(--surface)] p-3 backdrop-blur-md">
              <div className="relative aspect-[4/4.5] overflow-hidden rounded-[18px] border border-[var(--border-subtle)] bg-[var(--surface-solid)]">
                <img
                  src={PROFILE.portrait}
                  alt={PROFILE.name}
                  className="h-full w-full object-cover object-center transition-transform duration-500 ease-out hover:scale-[1.02]"
                />
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/55 via-black/15 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute right-3 bottom-3 left-3 flex items-end justify-between rounded-xl border border-white/15 bg-black/45 px-3.5 py-2.5 backdrop-blur-md">
                  <div>
                    <p className="text-sm font-semibold text-white">
                      {PROFILE.shortName}
                    </p>
                    <p className="font-mono text-[11px] text-slate-200/85">
                      {PROFILE.role}
                    </p>
                  </div>
                  <span className="h-2 w-2 rounded-full bg-teal-400" aria-hidden="true" />
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
