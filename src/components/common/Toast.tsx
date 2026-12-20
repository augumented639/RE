import React from 'react';
import { CheckCircle2, Info, AlertCircle, X } from 'lucide-react';

export interface ToastMessage {
  id: string;
  text: string;
  tone: 'success' | 'info' | 'error';
}

interface ToastProps {
  toast: ToastMessage | null;
  onDismiss: () => void;
}

export const Toast: React.FC<ToastProps> = ({ toast, onDismiss }) => {
  if (!toast) return null;

  const icon =
    toast.tone === 'success' ? (
      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
    ) : toast.tone === 'error' ? (
      <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
    ) : (
      <Info className="w-4 h-4 text-indigo-600 shrink-0" />
    );

  return (
    <div
      className="fixed bottom-5 right-5 z-50 no-print"
      role="status"
      aria-live="polite"
    >
      <div className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-white border border-slate-200 shadow-lg text-sm font-medium text-slate-800 max-w-sm">
        {icon}
        <span className="flex-1">{toast.text}</span>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss notification"
          className="text-slate-400 hover:text-slate-600 p-0.5 rounded cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
