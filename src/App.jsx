import { AboutHighlights } from './components/sections/AboutHighlights';
import { Capabilities } from './components/sections/Capabilities';
import { Contact } from './components/sections/Contact';
import { FeaturedWork } from './components/sections/FeaturedWork';
import { Footer } from './components/sections/Footer';
import { Hero } from './components/sections/Hero';
import { Navbar } from './components/sections/Navbar';
import { Toast } from './components/ui/Toast';
import { useTheme } from './hooks/useTheme';
import { useToast } from './hooks/useToast';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const { toast, showToast, dismiss } = useToast();

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[var(--bg)] text-[var(--text)] transition-colors duration-200">
      {/* Subtle, non-distracting static architectural backdrop */}
      <div
        className="pointer-events-none fixed inset-0 -z-10"
        aria-hidden="true"
      >
        <div className="ambient-grid absolute inset-0" />
        <div
          className="absolute -top-36 left-1/2 h-[440px] w-[760px] -translate-x-1/2 rounded-full blur-[120px]"
          style={{ background: 'var(--aura-primary)' }}
        />
      </div>

      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <main>
        <Hero />
        <FeaturedWork />
        <Capabilities />
        <AboutHighlights />
        <Contact onNotify={showToast} />
      </main>

      <Footer />
      <Toast toast={toast} onDismiss={dismiss} />
    </div>
  );
}
