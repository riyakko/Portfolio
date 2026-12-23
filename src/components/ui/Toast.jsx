import { AlertCircle, CheckCircle2, X } from 'lucide-react';

export function Toast({ toast, onDismiss }) {
  if (!toast) return null;

  const isError = toast.variant === 'error';

  return (
    <div
      role="status"
      aria-live="polite"
      className={`animate-toast fixed right-5 bottom-5 z-50 flex items-center gap-3 rounded-xl border bg-[var(--surface-solid)] px-4 py-3 text-sm text-[var(--text)] backdrop-blur-md ${
        isError ? 'border-rose-400/45' : 'border-[var(--accent-2-border)]'
      }`}
    >
      {isError ? (
        <AlertCircle className="h-4 w-4 shrink-0 text-rose-400" aria-hidden="true" />
      ) : (
        <CheckCircle2
          className="h-4 w-4 shrink-0 text-[var(--accent-2)]"
          aria-hidden="true"
        />
      )}
      <span>{toast.message}</span>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss notification"
        className="ml-1 cursor-pointer rounded p-0.5 text-[var(--muted)] transition-colors hover:text-[var(--text)]"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
