import { PROFILE } from '../../data/profile';

export function Footer() {
  return (
    <footer className="border-t border-[var(--border-subtle)]">
      <div className="mx-auto flex max-w-[1160px] flex-col items-center justify-between gap-4 px-6 py-8 text-xs text-[var(--faint)] sm:flex-row sm:px-8">
        <p>
          © {new Date().getFullYear()} {PROFILE.fullName}. Built with React, Tailwind CSS &amp; Framer Motion.
        </p>
        <a
          href="#top"
          className="font-mono text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
        >
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
