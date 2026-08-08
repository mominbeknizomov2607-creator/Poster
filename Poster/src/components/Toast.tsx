import React, { useEffect } from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

interface ToastProps {
  message: string | null;
  type?: 'success' | 'info' | 'error';
  onClose: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, type = 'info', onClose }) => {
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => {
      onClose();
    }, 3500);
    return () => clearTimeout(timer);
  }, [message, onClose]);

  if (!message) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-in fade-in slide-in-from-bottom-5">
      <div
        className={`flex items-center gap-3 px-4 py-3 rounded-2xl shadow-2xl border text-xs font-bold ${
          type === 'success'
            ? 'bg-[#121215] text-emerald-400 border-emerald-500/40'
            : type === 'error'
            ? 'bg-[#121215] text-rose-400 border-rose-500/40'
            : 'bg-[#121215] text-indigo-300 border-indigo-500/40'
        }`}
      >
        {type === 'success' && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
        {type === 'error' && <AlertCircle className="w-4 h-4 text-rose-400" />}
        {type === 'info' && <Info className="w-4 h-4 text-indigo-400" />}

        <span>{message}</span>

        <button onClick={onClose} className="p-1 text-slate-400 hover:text-white">
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
