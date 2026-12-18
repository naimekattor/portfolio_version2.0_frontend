import { X } from 'lucide-react';
import { AiEmblem } from './ai-emblem';

interface ChatHeaderProps {
  onClose: () => void;
}

export function ChatHeader({ onClose }: ChatHeaderProps) {
  return (
    <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200/70 dark:border-white/10 bg-transparent">
      <div className="flex items-center gap-3">
        <div className="relative flex items-center justify-center w-10 h-10 rounded-[10px] ember-gradient-bg text-white shadow-lg shadow-primary-500/30">
          <AiEmblem className="w-5 h-5" />
        </div>
        <div>
          <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-[#f7efe9] leading-tight tracking-tight">
            Naim Intelligence
          </h3>
          <div className="flex items-center gap-1.5 mt-0.5">
            <span className="flex h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[10px] font-semibold tracking-[0.14em] uppercase text-slate-500 dark:text-[#f7efe9]/55">
              Personal AI Concierge
            </span>
          </div>
        </div>
      </div>
      <button
        onClick={onClose}
        className="w-8 h-8 rounded-full border border-slate-200 dark:border-white/12 flex items-center justify-center text-slate-500 dark:text-[#f7efe9]/65 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition-colors cursor-pointer"
        aria-label="Close chat"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
