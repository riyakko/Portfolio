import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../../data/profile';

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-[#080c14]/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1160px] items-center justify-between px-6 sm:px-8">
        {/* Brand mark */}
        <a
          href="#top"
          className="inline-flex items-center gap-2 font-display text-base font-bold tracking-tight text-slate-50 transition-colors hover:text-sky-300"
        >
          <span
            className="h-2 w-2 rounded-full bg-sky-400 shadow-[0_0_10px_rgba(56,189,248,0.8)]"
            aria-hidden="true"
          />
          {PROFILE.brand}
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-400 transition-colors duration-200 hover:text-slate-100"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Primary CTA + mobile trigger */}
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden rounded-full border border-sky-400/35 bg-sky-400/12 px-4 py-1.5 text-sm font-medium text-sky-200 transition-all duration-200 hover:border-sky-400/60 hover:bg-sky-400/20 md:inline-flex"
          >
            Let&apos;s Talk
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className="inline-flex cursor-pointer items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] p-2 text-slate-300 transition-colors hover:text-white md:hidden"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-white/[0.06] bg-[#0a101b]/95 px-6 py-4 backdrop-blur-md md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-300 transition-colors hover:bg-white/[0.04] hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="mt-2 inline-flex justify-center rounded-lg border border-sky-400/35 bg-sky-400/15 px-4 py-2.5 text-sm font-medium text-sky-200"
            >
              Let&apos;s Talk
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
