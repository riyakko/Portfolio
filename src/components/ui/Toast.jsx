import { CheckCircle2, X } from 'lucide-react';

export function Toast({ toast, onDismiss }) {
  if (!toast) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="animate-toast fixed right-5 bottom-5 z-50 flex items-center gap-3 rounded-xl border border-teal-400/30 bg-[#0d1524]/95 px-4 py-3 text-sm text-slate-100 backdrop-blur-md"
    >
      <CheckCircle2 className="h-4 w-4 shrink-0 text-teal-400" aria-hidden="true" />
      <span>{toast.message}</span>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss notification"
        className="ml-1 cursor-pointer rounded p-0.5 text-slate-400 transition-colors hover:text-slate-100"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
