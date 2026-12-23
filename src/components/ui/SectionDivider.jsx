import { motion, useReducedMotion } from 'framer-motion';

export function SectionDivider() {
  const prefersReduced = useReducedMotion();

  return (
    <div className="mx-auto max-w-[1160px] px-6 sm:px-8" aria-hidden="true">
      {prefersReduced ? (
        <div className="h-px w-full bg-[var(--border-subtle)]" />
      ) : (
        <motion.div
          initial={{ scaleX: 0, opacity: 0.35 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: false, amount: 0.4 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="h-px w-full origin-left bg-[var(--border-subtle)]"
        />
      )}
    </div>
  );
}
