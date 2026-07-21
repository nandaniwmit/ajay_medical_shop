import { X, ShieldAlert } from 'lucide-react';

interface LegalModalProps {
  isOpen: boolean;
  title: string;
  content: string;
  onClose: () => void;
}

export default function LegalModal({ isOpen, title, content, onClose }: LegalModalProps) {
  if (!isOpen) return null;

  return (
    <div
      id="legal-modal-backdrop"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in"
    >
      <div
        id="legal-modal-container"
        onClick={(e) => e.stopPropagation()}
        className="glass-card-deep max-w-2xl w-full max-h-[85vh] overflow-y-auto shadow-2xl border border-white/20 dark:border-white/10 p-6 sm:p-8 space-y-5 relative"
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-white/10">
          <div className="flex items-center space-x-2.5">
            <div className="p-2 rounded-lg bg-[#0A8F6A]/10 text-[#0A8F6A]">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <h3 className="font-sans font-bold text-slate-900 dark:text-white text-base sm:text-lg tracking-tight">
              {title}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-white/10 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="text-slate-600 dark:text-slate-300 text-xs sm:text-sm leading-relaxed whitespace-pre-line max-h-[50vh] overflow-y-auto pr-2">
          {content}
        </div>

        {/* Footer */}
        <div className="pt-4 border-t border-white/10 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-[#0A8F6A] hover:bg-[#087a5a] text-white font-bold text-xs sm:text-sm shadow-md transition-all cursor-pointer"
          >
            I Understand & Accept
          </button>
        </div>
      </div>
    </div>
  );
}
