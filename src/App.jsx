import { AboutHighlights } from './components/sections/AboutHighlights';
import { Capabilities } from './components/sections/Capabilities';
import { Contact } from './components/sections/Contact';
import { FeaturedWork } from './components/sections/FeaturedWork';
import { Footer } from './components/sections/Footer';
import { Hero } from './components/sections/Hero';
import { Navbar } from './components/sections/Navbar';
import { Toast } from './components/ui/Toast';
import { useToast } from './hooks/useToast';

export default function App() {
  const { toast, showToast, dismiss } = useToast();

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#080c14] text-slate-100">
      {/* Subtle, non-distracting static ambient backdrop */}
      <div
        className="pointer-events-none fixed inset-0 -z-10"
        aria-hidden="true"
      >
        <div className="ambient-grid absolute inset-0" />
        <div className="absolute -top-32 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-sky-500/[0.07] blur-[120px]" />
      </div>

      <Navbar />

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
