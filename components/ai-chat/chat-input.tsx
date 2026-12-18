import { useState, useRef, useEffect, KeyboardEvent } from 'react';
import { ArrowUpRight, Loader2 } from 'lucide-react';
import { AiEmblem } from './ai-emblem';

interface ChatInputProps {
  onSend: (message: string) => void;
  onFocusInput?: () => void;
  isLoading: boolean;
  isOpen?: boolean;
  disabled?: boolean;
}

export function ChatInput({
  onSend,
  onFocusInput,
  isLoading,
  isOpen = false,
  disabled = false,
}: ChatInputProps) {
  const [input, setInput] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInput(e.target.value);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleSend = () => {
    if (!input.trim() || isLoading || disabled) return;
    onSend(input.trim());
    setInput('');
  };

  // Auto-resize textarea (tall 76px default up to 140px)
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(
        Math.max(textareaRef.current.scrollHeight, 76),
        140
      )}px`;
    }
  }, [input]);

  const canSend = input.trim().length > 0 && !isLoading && !disabled;

  return (
    <div
      onClick={() => {
        onFocusInput?.();
        textareaRef.current?.focus();
      }}
      className={`relative flex flex-col justify-between px-4 py-3 rounded-[22px] bg-white/75 dark:bg-[#140e14]/70 backdrop-blur-2xl backdrop-saturate-150 border transition-all duration-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_20px_48px_-12px_rgba(0,0,0,0.65)] cursor-text overflow-hidden ${
        isOpen
          ? 'border-primary-500/50 dark:border-primary-500/50'
          : 'border-slate-900/10 dark:border-white/15 hover:border-primary-500/40'
      }`}
    >
      {/* Subtle top ember rim glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-8 right-8 h-[1px] bg-gradient-to-r from-transparent via-primary-500/45 to-transparent"
      />

      <div className="flex items-start gap-3">
        <span className="shrink-0 mt-1 w-9 h-9 rounded-[10px] ember-gradient-bg flex items-center justify-center text-white shadow-md shadow-primary-500/30">
          <AiEmblem className="w-5 h-5" />
        </span>

        <textarea
          ref={textareaRef}
          value={input}
          onFocus={() => onFocusInput?.()}
          onChange={handleInput}
          onKeyDown={handleKeyDown}
          placeholder="Ask Naim Intelligence about projects, architecture, or experience..."
          disabled={disabled || isLoading}
          rows={2}
          className="flex-1 min-h-[76px] max-h-[140px] py-1.5 bg-transparent text-sm text-slate-900 dark:text-[#f7efe9] placeholder:text-slate-500 dark:placeholder:text-[#f7efe9]/45 focus:outline-none resize-none scrollbar-thin disabled:opacity-50 leading-relaxed"
        />

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handleSend();
          }}
          disabled={!canSend}
          className={`shrink-0 self-end flex items-center justify-center w-11 h-11 rounded-full transition-all ${
            canSend
              ? 'ember-gradient-bg text-white shadow-lg shadow-primary-500/35 hover:scale-105 cursor-pointer'
              : 'bg-slate-200 dark:bg-white/[0.06] text-slate-400 dark:text-[#f7efe9]/30 cursor-not-allowed'
          }`}
          aria-label="Send message"
        >
          {isLoading ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <ArrowUpRight className="w-5 h-5" />
          )}
        </button>
      </div>
    </div>
  );
}
