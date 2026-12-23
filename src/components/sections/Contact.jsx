import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, Send } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

export function Contact({ onNotify }) {
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      onNotify('Email copied to clipboard');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      onNotify(`Email: ${PROFILE.email}`);
    }
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) {
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${formState.name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${formState.name.trim()}\nEmail: ${formState.email.trim()}\n\n${formState.message.trim()}`
    );

    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    onNotify('Opening your email client with your message');
    setFormState({ name: '', email: '', message: '' });
  };

  return (
    <section
      id="contact"
      className="mx-auto max-w-[1160px] border-t border-white/[0.06] px-6 py-20 sm:px-8 sm:py-28"
    >
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
        {/* Left: direct copyable email & links */}
        <Reveal className="lg:col-span-5">
          <SectionHeading
            eyebrow="Contact"
            title="Let's build something thoughtful."
            description="Open for freelance web projects, UI collaborations, and internships."
          />

          <div className="mt-8 space-y-3">
            {/* Direct copyable email */}
            <button
              type="button"
              onClick={handleCopyEmail}
              className="group flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#0e1420]/90 px-4 py-3.5 text-left transition-all duration-200 hover:border-sky-400/35"
            >
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-sky-400/25 bg-sky-400/10 text-sky-300">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                    Direct Email
                  </p>
                  <p className="truncate text-sm font-medium text-slate-100">
                    {PROFILE.email}
                  </p>
                </div>
              </div>

              <span className="inline-flex shrink-0 items-center gap-1 rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-slate-300 transition-colors group-hover:border-sky-400/35 group-hover:text-sky-200">
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-teal-400" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy
                  </>
                )}
              </span>
            </button>

            {/* Social links */}
            <div className="grid grid-cols-2 gap-3">
              {PROFILE.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#0e1420]/70 px-4 py-3 text-sm transition-all duration-200 hover:border-sky-400/30 hover:bg-[#111928]"
                >
                  <div>
                    <p className="font-medium text-slate-100">{social.label}</p>
                    <p className="font-mono text-xs text-slate-400">{social.handle}</p>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 text-slate-500 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-sky-400"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Right: minimal contact form */}
        <Reveal delay={80} className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-white/[0.08] bg-[#0e1420]/80 p-6 sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-mono text-xs uppercase tracking-wider text-slate-400"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={formState.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="mt-2 w-full rounded-xl border border-white/[0.08] bg-[#080c14]/90 px-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 transition-colors focus:border-sky-400/50 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block font-mono text-xs uppercase tracking-wider text-slate-400"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={formState.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="mt-2 w-full rounded-xl border border-white/[0.08] bg-[#080c14]/90 px-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 transition-colors focus:border-sky-400/50 focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-message"
                className="block font-mono text-xs uppercase tracking-wider text-slate-400"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                value={formState.message}
                onChange={handleChange}
                placeholder="Tell me about your project, timeline, or idea..."
                className="mt-2 w-full resize-none rounded-xl border border-white/[0.08] bg-[#080c14]/90 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 transition-colors focus:border-sky-400/50 focus:outline-none"
              />
            </div>

            <div className="mt-6 flex items-center justify-between gap-4">
              <p className="text-xs text-slate-500">Usually replies within 24 hours.</p>
              <button
                type="submit"
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-sky-400/45 bg-sky-400/15 px-5 py-2.5 text-sm font-semibold text-sky-100 transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-400/70 hover:bg-sky-400/25"
              >
                Send Message
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
