import { PROFILE } from '../../data/profile';

export function Footer() {
  return (
    <footer className="border-t border-white/[0.06]">
      <div className="mx-auto flex max-w-[1160px] flex-col items-center justify-between gap-4 px-6 py-8 text-xs text-slate-500 sm:flex-row sm:px-8">
        <p>
          © {new Date().getFullYear()} {PROFILE.name}. Built with React &amp; Tailwind CSS.
        </p>
        <a
          href="#top"
          className="font-mono text-slate-400 transition-colors hover:text-sky-300"
        >
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
