import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, Calendar, ExternalLink, Eye, X } from 'lucide-react';
import { CERTIFICATES } from '../../data/certificates';
import { Reveal, StaggerGroup, StaggerItem } from '../ui/Reveal';
import { SectionDivider } from '../ui/SectionDivider';
import { SectionHeading } from '../ui/SectionHeading';

export function Certificates() {
  const [previewCert, setPreviewCert] = useState(null);

  useEffect(() => {
    if (!previewCert) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event) => {
      if (event.key === 'Escape') setPreviewCert(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [previewCert]);

  return (
    <>
      <SectionDivider />
      <section
        id="certificates"
        className="mx-auto max-w-[1160px] px-6 py-20 sm:px-8 sm:py-28"
      >
      <Reveal>
        <SectionHeading
          eyebrow="Certificates"
          title="Verified Credentials"
          description="Industry certifications supporting my software engineering and visual design foundation."
        />
      </Reveal>

      <StaggerGroup className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
        {CERTIFICATES.map((cert) => (
          <StaggerItem key={cert.id}>
            <article className="flex h-full flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-border)]">
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--accent-bg)] text-[var(--accent)]">
                    <Award className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--faint)]">
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    {cert.date}
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-bold tracking-tight text-[var(--text)]">
                  {cert.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-[var(--accent-text)]">
                  {cert.issuer}
                  {cert.credentialId ? ` · ID ${cert.credentialId}` : ''}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
                  {cert.summary}
                </p>
              </div>

              {cert.fileUrl && (
                <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[var(--border-subtle)] pt-4">
                  <button
                    type="button"
                    onClick={() => setPreviewCert(cert)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--accent-border)] bg-[var(--accent-bg)] px-3.5 py-1.5 text-xs font-medium text-[var(--accent-text)] transition-colors hover:bg-[var(--accent-bg-hover)]"
                  >
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    Preview
                  </button>

                  <a
                    href={cert.fileUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface-subtle)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text)]"
                  >
                    Open PDF
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              )}
            </article>
          </StaggerItem>
        ))}
      </StaggerGroup>

      {/* Certificate preview modal */}
      <AnimatePresence>
        {previewCert && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={() => setPreviewCert(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--backdrop)] p-4 backdrop-blur-md sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 14, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="flex h-[82vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface-solid)] shadow-2xl"
            >
              <div className="flex items-center justify-between gap-4 border-b border-[var(--border-subtle)] px-6 py-4">
                <div>
                  <h3
                    id="cert-modal-title"
                    className="text-base font-bold text-[var(--text)]"
                  >
                    {previewCert.title}
                  </h3>
                  <p className="font-mono text-xs text-[var(--muted)]">
                    {previewCert.issuer} · {previewCert.date}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setPreviewCert(null)}
                  aria-label="Close certificate preview"
                  className="cursor-pointer rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] p-2 text-[var(--muted)] transition-colors hover:text-[var(--text)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="flex-1 bg-[var(--bg)]">
                <iframe
                  src={`${previewCert.fileUrl}#view=FitH`}
                  title={`${previewCert.title} PDF preview`}
                  className="h-full w-full border-0"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      </section>
    </>
  );
}
