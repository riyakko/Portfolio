import { useState } from 'react';
import {
  ArrowUpRight,
  Briefcase,
  Check,
  Copy,
  Github,
  Linkedin,
  Loader2,
  Mail,
  Send,
} from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { Reveal, StaggerGroup, StaggerItem } from '../ui/Reveal';
import { SectionDivider } from '../ui/SectionDivider';
import { SectionHeading } from '../ui/SectionHeading';

const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY?.trim();

const SOCIAL_ICONS = {
  linkedin: Linkedin,
  onlinejobs: Briefcase,
  github: Github,
};

export function Contact({ onNotify }) {
  const [copied, setCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    message: '',
    botcheck: '',
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      onNotify('Email copied to clipboard', 'success');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      onNotify(`Email: ${PROFILE.email}`, 'success');
    }
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const name = formState.name.trim();
    const email = formState.email.trim();
    const message = formState.message.trim();

    if (!name || !email || !message) return;

    if (WEB3FORMS_KEY) {
      setIsSubmitting(true);
      try {
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            access_key: WEB3FORMS_KEY,
            subject: `Portfolio Inquiry from ${name}`,
            from_name: name,
            name,
            email,
            message,
            botcheck: formState.botcheck,
          }),
        });

        const data = await response.json();
        if (!response.ok || !data.success) {
          throw new Error(data.message || 'Failed to send message');
        }

        onNotify('Message sent! Thanks for reaching out.', 'success');
        setFormState({ name: '', email: '', message: '', botcheck: '' });
      } catch {
        onNotify('Could not send right now. Try copying the email instead.', 'error');
      } finally {
        setIsSubmitting(false);
      }
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    onNotify('Opening your email client with your message', 'success');
    setFormState({ name: '', email: '', message: '', botcheck: '' });
  };

  return (
    <>
      <SectionDivider />
      <section
        id="contact"
        className="mx-auto max-w-[1160px] px-6 py-20 sm:px-8 sm:py-28"
      >
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
        {/* Left: Direct email copy + LinkedIn, OnlineJobs.ph, GitHub */}
        <Reveal className="lg:col-span-5">
          <SectionHeading
            eyebrow="Contact"
            title="Let's build something thoughtful."
            description="Open for freelance web & mobile projects, UI design, and remote roles."
          />

          <StaggerGroup className="mt-8 space-y-3">
            {/* One-click copyable email */}
            <StaggerItem>
              <button
              type="button"
              onClick={handleCopyEmail}
              className="group flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3.5 text-left transition-all duration-200 hover:border-[var(--accent-border)]"
            >
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--accent-border)] bg-[var(--accent-bg)] text-[var(--accent)]">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--faint)]">
                    Direct Email
                  </p>
                  <p className="truncate text-sm font-medium text-[var(--text)]">
                    {PROFILE.email}
                  </p>
                </div>
              </div>

              <span className="inline-flex shrink-0 items-center gap-1 rounded-md border border-[var(--border)] bg-[var(--surface-subtle)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)] transition-colors group-hover:border-[var(--accent-border)] group-hover:text-[var(--accent)]">
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[var(--accent)]" />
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
            </StaggerItem>

            {/* LinkedIn, OnlineJobs.ph & GitHub */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-1">
              {PROFILE.socials.map((social) => {
                const Icon = SOCIAL_ICONS[social.id] || ArrowUpRight;

                return (
                  <StaggerItem key={social.id}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-border)] hover:bg-[var(--surface-hover)]"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] text-[var(--text-secondary)] transition-colors group-hover:border-[var(--accent-border)] group-hover:text-[var(--accent)]">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </div>
                        <div>
                          <p className="font-medium text-[var(--text)]">{social.label}</p>
                          <p className="font-mono text-xs text-[var(--muted)]">
                            {social.handle}
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-[var(--faint)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]"
                        aria-hidden="true"
                      />
                    </a>
                  </StaggerItem>
                );
              })}
            </div>
          </StaggerGroup>
        </Reveal>

        {/* Right: minimal contact form */}
        <Reveal delay={80} className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8"
          >
            <input
              type="text"
              name="botcheck"
              value={formState.botcheck}
              onChange={handleChange}
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
              aria-hidden="true"
            />

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-mono text-xs uppercase tracking-wider text-[var(--muted)]"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  disabled={isSubmitting}
                  value={formState.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--faint)] transition-colors focus:border-[var(--accent-border)] focus:outline-none disabled:opacity-60"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block font-mono text-xs uppercase tracking-wider text-[var(--muted)]"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  disabled={isSubmitting}
                  value={formState.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--faint)] transition-colors focus:border-[var(--accent-border)] focus:outline-none disabled:opacity-60"
                />
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-message"
                className="block font-mono text-xs uppercase tracking-wider text-[var(--muted)]"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                disabled={isSubmitting}
                value={formState.message}
                onChange={handleChange}
                placeholder="Tell me about your project, timeline, or idea..."
                className="mt-2 w-full resize-none rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--text)] placeholder:text-[var(--faint)] transition-colors focus:border-[var(--accent-border)] focus:outline-none disabled:opacity-60"
              />
            </div>

            <div className="mt-6 flex items-center justify-between gap-4">
              <p className="text-xs text-[var(--faint)]">Usually replies within 24 hours.</p>
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[var(--accent-border)] bg-[var(--accent-bg)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-text)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--accent-bg-hover)] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? (
                  <>
                    Sending...
                    <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                  </>
                ) : (
                  <>
                    Send Message
                    <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  </>
                )}
              </button>
            </div>
          </form>
        </Reveal>
      </div>
      </section>
    </>
  );
}
