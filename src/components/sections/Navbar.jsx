import { useEffect, useMemo, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../../data/profile';
import { useActiveSection } from '../../hooks/useActiveSection';

export function Navbar({ theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const sectionIds = useMemo(
    () => NAV_LINKS.map((link) => link.href.replace('#', '')),
    []
  );
  const activeSection = useActiveSection(sectionIds);

  useEffect(() => {
    const handleScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(1, Math.max(0, window.scrollY / docHeight)));
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isDark = theme === 'dark';

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--nav-bg)] backdrop-blur-md transition-colors duration-200">
      <div className="mx-auto flex min-h-16 max-w-[1180px] items-center justify-between gap-4 px-5 py-2.5 sm:px-8">
        {/* Left: Full name (never abbreviated, scales cleanly on mobile) */}
        <a
          href="#top"
          className="inline-flex min-w-0 items-center gap-2.5 font-display text-[13px] font-bold leading-tight tracking-tight text-[var(--text)] transition-colors hover:text-[var(--accent)] sm:text-sm lg:text-base"
        >
          <span
            className="h-2 w-2 shrink-0 rounded-full bg-[var(--accent)]"
            aria-hidden="true"
          />
          <span className="break-words">{PROFILE.fullName}</span>
        </a>

        {/* Right: Exact 5 nav links + theme toggle */}
        <div className="flex shrink-0 items-center gap-2">
          <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((link) => {
              const id = link.href.replace('#', '');
              const isActive = activeSection === id;

              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? 'location' : undefined}
                  className={`rounded-full px-3 py-1.5 text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? 'bg-[var(--accent-bg)] text-[var(--accent-text)]'
                      : 'text-[var(--muted)] hover:bg-[var(--surface-subtle)] hover:text-[var(--text)]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-subtle)] text-[var(--muted)] transition-all duration-200 hover:border-[var(--accent-border)] hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            {isDark ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] text-[var(--muted)] transition-colors hover:text-[var(--text)] md:hidden"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Subtle 2px scroll-progress hairline */}
      <div
        className="pointer-events-none h-[2px] w-full origin-left bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)] transition-transform duration-150 ease-out"
        style={{ transform: `scaleX(${scrollProgress})` }}
        aria-hidden="true"
      />

      {/* Mobile drawer */}
      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[var(--border-subtle)] bg-[var(--surface-solid)] px-5 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const id = link.href.replace('#', '');
              const isActive = activeSection === id;

              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[var(--accent-bg)] text-[var(--accent-text)]'
                      : 'text-[var(--muted)] hover:bg-[var(--surface-subtle)] hover:text-[var(--text)]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
