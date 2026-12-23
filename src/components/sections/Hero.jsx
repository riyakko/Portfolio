import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, FileText, Mail, MapPin } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { Reveal } from '../ui/Reveal';

export function Hero() {
  const sectionRef = useRef(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Subtle opposing scroll-linked architectural depth
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, -22]);
  const ghostFrameY = useTransform(scrollYProgress, [0, 1], [0, 14]);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative mx-auto max-w-[1160px] px-6 pt-16 pb-20 sm:px-8 sm:pt-24 sm:pb-28 lg:pt-28 lg:pb-32"
    >
      <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
        {/* Left: Full name, role, editorial headline & actions */}
        <Reveal className="lg:col-span-7">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-border)] bg-[var(--accent-bg)] px-3.5 py-1 text-xs font-medium text-[var(--accent-text)]">
              <span
                className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
                aria-hidden="true"
              />
              {PROFILE.availability}
            </span>
          </div>

          <p className="mt-6 font-mono text-xs font-medium uppercase tracking-[0.14em] text-[var(--accent-text)] sm:text-[13px]">
            {PROFILE.role}
          </p>

          <h1 className="mt-3 text-4xl font-bold tracking-tight text-[var(--text)] sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
            {PROFILE.fullName}
          </h1>

          <p className="mt-4 font-editorial text-2xl italic text-[var(--text-secondary)] sm:text-[1.75rem]">
            Crafting digital products with{' '}
            <span className="bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)] bg-clip-text text-transparent">
              clarity
            </span>{' '}
            &amp;{' '}
            <span className="bg-gradient-to-r from-[var(--accent-2)] to-[var(--accent)] bg-clip-text text-transparent">
              restraint
            </span>
            .
          </p>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-[var(--muted)] sm:text-lg">
            {PROFILE.valueProposition}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-border)] bg-[var(--accent-bg)] px-6 py-3 text-sm font-semibold text-[var(--accent-text)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--accent-bg-hover)]"
            >
              Explore Projects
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

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[var(--border-subtle)] pt-6 font-mono text-xs text-[var(--faint)]">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
              {PROFILE.location}
            </span>
            <span>National University Dasmariñas · BSIT</span>
          </div>
        </Reveal>

        {/* Right: Signature portrait card with subtle scroll-linked depth */}
        <Reveal delay={110} className="lg:col-span-5">
          <div className="relative mx-auto max-w-[350px] lg:ml-auto lg:mr-0">
            <motion.div
              style={prefersReduced ? undefined : { y: ghostFrameY }}
              className="pointer-events-none absolute -right-3 -bottom-3 h-full w-full rounded-[26px] border border-[var(--accent-border)] opacity-55"
              aria-hidden="true"
            />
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

            <div
              className="pointer-events-none absolute -inset-6 -z-10 rounded-full blur-3xl"
              style={{
                background:
                  'radial-gradient(circle, var(--aura-primary) 0%, var(--aura-secondary) 55%, transparent 75%)',
              }}
              aria-hidden="true"
            />

            <motion.div
              style={prefersReduced ? undefined : { y: portraitY }}
              className="relative overflow-hidden rounded-[26px] border border-[var(--border)] bg-[var(--surface)] p-3 backdrop-blur-md"
            >
              <div className="relative aspect-[4/4.5] overflow-hidden rounded-[18px] border border-[var(--border-subtle)] bg-[var(--surface-solid)]">
                <img
                  src={PROFILE.portrait}
                  alt={PROFILE.fullName}
                  className="h-full w-full object-cover object-center transition-transform duration-500 ease-out hover:scale-[1.02]"
                />
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/60 via-black/15 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute right-3 bottom-3 left-3 flex items-end justify-between rounded-xl border border-white/15 bg-black/45 px-3.5 py-2.5 backdrop-blur-md">
                  <div>
                    <p className="text-xs font-semibold text-white sm:text-sm">
                      {PROFILE.fullName}
                    </p>
                    <p className="font-mono text-[10px] text-slate-200/90 sm:text-[11px]">
                      {PROFILE.role}
                    </p>
                  </div>
                  <span className="h-2 w-2 shrink-0 rounded-full bg-teal-400" aria-hidden="true" />
                </div>
              </div>
            </motion.div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
