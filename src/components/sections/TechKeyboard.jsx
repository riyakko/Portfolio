import { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Keyboard } from 'lucide-react';
import { SKILLS } from '../../data/skills';
import { Reveal } from '../ui/Reveal';
import { SectionDivider } from '../ui/SectionDivider';
import { SectionHeading } from '../ui/SectionHeading';
import { SkillModal } from '../ui/SkillModal';

const INVERT_IN_DARK = new Set(['threejs', 'vercel']);

export function TechKeyboard() {
  const [activeSkill, setActiveSkill] = useState(SKILLS[3]); // Default: React.js
  const [selectedSkill, setSelectedSkill] = useState(null);
  const boardRef = useRef(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: boardRef,
    offset: ['start end', 'center center'],
  });

  // Subtle scroll-linked settle as the 3D keyboard enters center view
  const boardY = useTransform(scrollYProgress, [0, 1], [22, 0]);
  const boardScale = useTransform(scrollYProgress, [0, 1], [0.965, 1]);

  return (
    <>
      <SectionDivider />
      <section
        id="skills"
        className="mx-auto max-w-[1160px] px-6 py-20 sm:px-8 sm:py-28"
      >
        <Reveal>
          <SectionHeading
            eyebrow="Skills & Stack"
            title="Interactive Tech Keyboard"
            description="Hover any sculpted keycap to inspect its focus and proficiency. Press a key for project details."
          />
        </Reveal>

        {/* Dynamic Readout Bar above the keyboard */}
        <Reveal delay={60} className="mt-10">
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface-solid)] p-2.5">
                  <img
                    src={activeSkill.icon}
                    alt={activeSkill.name}
                    className={`h-full w-full object-contain ${
                      INVERT_IN_DARK.has(activeSkill.id)
                        ? '[html[data-theme=dark]_&]:invert'
                        : ''
                    }`}
                  />
                </div>

                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-lg font-bold tracking-tight text-[var(--text)]">
                      {activeSkill.name}
                    </h3>
                    <div className="flex flex-wrap gap-1.5">
                      {activeSkill.usedFor.map((domain) => (
                        <span
                          key={domain}
                          className="rounded-full border border-[var(--accent-border)] bg-[var(--accent-bg)] px-2.5 py-0.5 font-mono text-[10px] font-medium text-[var(--accent-text)]"
                        >
                          {domain}
                        </span>
                      ))}
                    </div>
                  </div>
                  <p className="mt-1 line-clamp-1 text-xs text-[var(--muted)] sm:text-sm">
                    {activeSkill.summary}
                  </p>
                </div>
              </div>

              {/* Animated proficiency bar */}
              <div className="w-full shrink-0 sm:w-56">
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="text-[var(--faint)]">Proficiency</span>
                  <span className="font-semibold text-[var(--accent-text)]">
                    {activeSkill.proficiency}
                  </span>
                </div>
                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[var(--surface-subtle)] ring-1 ring-[var(--border-subtle)]">
                  <motion.div
                    key={activeSkill.id}
                    initial={{ width: 0 }}
                    animate={{ width: `${activeSkill.levelPct}%` }}
                    transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full rounded-full bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)]"
                  />
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* 3D Isometric Mechanical Keyboard Stage */}
        <div ref={boardRef} className="mt-6">
          <motion.div
            style={
              prefersReduced ? undefined : { y: boardY, scale: boardScale }
            }
            className="kb-stage flex justify-center px-2 py-8 sm:px-6 sm:py-14"
          >
            <div className="kb-chassis w-full max-w-[780px] rounded-[28px] p-4 sm:p-6">
              {/* Dark chassis top bezel */}
              <div className="mb-4 flex items-center justify-between px-1.5 font-mono text-[10px] tracking-[0.14em] text-slate-400 sm:text-[11px]">
                <span className="inline-flex items-center gap-2">
                  <Keyboard className="h-3.5 w-3.5 text-teal-400" aria-hidden="true" />
                  SRM-18 • MECHANICAL STACK BOARD
                </span>
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-1.5 w-1.5 rounded-full bg-teal-400 shadow-[0_0_6px_rgba(45,212,191,0.85)]" />
                  <span className="h-1.5 w-1.5 rounded-full bg-sky-400/70" />
                  <span className="h-1.5 w-1.5 rounded-full bg-slate-600" />
                </div>
              </div>

              {/* Recessed keycap well (6x3 diagonal wave stagger) */}
              <div className="kb-well rounded-[20px] p-3 sm:p-4">
                <div className="grid grid-cols-3 gap-x-2.5 gap-y-4 sm:grid-cols-6 sm:gap-x-3 sm:gap-y-4">
                  {SKILLS.map((skill, index) => {
                    const isSelected = selectedSkill?.id === skill.id;
                    const kc = skill.keycap;
                    const row = Math.floor(index / 6);
                    const col = index % 6;
                    const waveDelay = (row + col) * 0.032;

                    return (
                      <motion.div
                        key={skill.id}
                        initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: false, amount: 0.15 }}
                        transition={
                          prefersReduced
                            ? { duration: 0.01 }
                            : {
                                duration: 0.34,
                                delay: waveDelay,
                                ease: [0.22, 1, 0.36, 1],
                              }
                        }
                      >
                        <button
                          type="button"
                          data-pressed={isSelected ? 'true' : 'false'}
                          style={{
                            '--kc-top': kc.top,
                            '--kc-side': kc.side,
                            '--kc-text': kc.text,
                          }}
                          onMouseEnter={() => setActiveSkill(skill)}
                          onFocus={() => setActiveSkill(skill)}
                          onClick={() => {
                            setActiveSkill(skill);
                            setSelectedSkill(skill);
                          }}
                          aria-label={`${skill.name} — ${skill.proficiency}. Click for details.`}
                          className="keycap-3d group relative flex aspect-square w-full cursor-pointer flex-col items-center justify-between rounded-[14px] p-2.5 text-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-300 sm:p-3"
                        >
                          <span
                            className="pointer-events-none absolute inset-[4px] rounded-[10px] border border-white/15"
                            aria-hidden="true"
                          />

                          <div
                            className="relative z-10 mt-0.5 flex h-9 w-9 items-center justify-center rounded-lg p-1.5 shadow-sm sm:h-10 sm:w-10"
                            style={{ backgroundColor: kc.badgeBg }}
                          >
                            <img
                              src={skill.icon}
                              alt=""
                              aria-hidden="true"
                              loading="lazy"
                              className={`h-full w-full object-contain ${
                                kc.invertIcon ? 'invert' : ''
                              }`}
                            />
                          </div>

                          <span className="relative z-10 w-full truncate font-mono text-[10px] font-semibold tracking-tight sm:text-[11px]">
                            {skill.shortLabel}
                          </span>
                        </button>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <SkillModal
          skill={selectedSkill}
          onClose={() => setSelectedSkill(null)}
        />
      </section>
    </>
  );
}
