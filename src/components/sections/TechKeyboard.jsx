import { useState } from 'react';
import { motion } from 'framer-motion';
import { Keyboard } from 'lucide-react';
import { SKILLS } from '../../data/skills';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';
import { SkillModal } from '../ui/SkillModal';

const INVERT_IN_DARK = new Set(['threejs', 'vercel']);

export function TechKeyboard() {
  const [activeSkill, setActiveSkill] = useState(SKILLS[3]); // Default highlight: React.js
  const [selectedSkill, setSelectedSkill] = useState(null);

  return (
    <section
      id="skills"
      className="mx-auto max-w-[1160px] border-t border-[var(--border-subtle)] px-6 py-20 sm:px-8 sm:py-28"
    >
      <Reveal>
        <SectionHeading
          eyebrow="Skills & Stack"
          title="Interactive Tech Keyboard"
          description="Hover any keycap to inspect its focus and proficiency. Click a key for project usage."
        />
      </Reveal>

      {/* Dynamic Readout Display above the keyboard */}
      <Reveal delay={60} className="mt-10">
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            {/* Left: Active tech name & usedFor */}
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

            {/* Right: Animated proficiency indicator */}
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

      {/* Tactile Mechanical Keyboard Chassis */}
      <Reveal delay={110} className="mt-5">
        <div className="rounded-[28px] border border-[var(--border)] bg-[var(--keycap-tray)] p-4 sm:p-6 lg:p-7">
          <div className="mb-4 flex items-center justify-between px-1 font-mono text-[11px] text-[var(--faint)]">
            <span className="inline-flex items-center gap-1.5">
              <Keyboard className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
              SRM-18 · MECHANICAL STACK BOARD
            </span>
            <span>Click any key for details</span>
          </div>

          <div className="grid grid-cols-3 gap-3 sm:grid-cols-6 sm:gap-3.5">
            {SKILLS.map((skill) => {
              const isCurrent = activeSkill.id === skill.id;
              const isSelected = selectedSkill?.id === skill.id;

              return (
                <button
                  key={skill.id}
                  type="button"
                  data-active={isSelected ? 'true' : 'false'}
                  onMouseEnter={() => setActiveSkill(skill)}
                  onFocus={() => setActiveSkill(skill)}
                  onClick={() => {
                    setActiveSkill(skill);
                    setSelectedSkill(skill);
                  }}
                  aria-label={`${skill.name} — ${skill.proficiency}. Click for details.`}
                  className={`keycap group relative flex aspect-square cursor-pointer flex-col items-center justify-between rounded-2xl p-3 text-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] sm:p-3.5 ${
                    isCurrent ? 'border-[var(--accent-border)]' : ''
                  }`}
                >
                  {/* Top-left subtle brand LED indicator */}
                  <div className="flex w-full items-center justify-between">
                    <span
                      className="h-2 w-2 rounded-full opacity-80 transition-opacity group-hover:opacity-100"
                      style={{ backgroundColor: skill.accent }}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-[9px] uppercase text-[var(--faint)] opacity-75">
                      {skill.proficiency.slice(0, 3)}
                    </span>
                  </div>

                  {/* Tech Logo */}
                  <div className="flex h-9 w-9 items-center justify-center sm:h-10 sm:w-10">
                    <img
                      src={skill.icon}
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      className={`h-8 w-8 object-contain transition-transform duration-150 group-hover:scale-105 sm:h-9 sm:w-9 ${
                        INVERT_IN_DARK.has(skill.id)
                          ? '[html[data-theme=dark]_&]:invert'
                          : ''
                      }`}
                    />
                  </div>

                  {/* Keycap Legend */}
                  <span className="w-full truncate font-mono text-[11px] font-medium text-[var(--text-secondary)] group-hover:text-[var(--text)]">
                    {skill.shortLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </Reveal>

      <SkillModal
        skill={selectedSkill}
        onClose={() => setSelectedSkill(null)}
      />
    </section>
  );
}
