import { motion } from 'framer-motion';
import { Code, Briefcase, Cpu } from 'lucide-react';
import { AiEmblem } from './ai-emblem';

interface ChatEmptyStateProps {
  onSuggestionClick: (suggestion: string) => void;
}

const SUGGESTIONS = [
  {
    icon: <Briefcase className="w-4 h-4" />,
    text: "Show me your best projects",
  },
  {
    icon: <Cpu className="w-4 h-4" />,
    text: "What AI projects have you built?",
  },
  {
    icon: <Code className="w-4 h-4" />,
    text: "What technologies do you use?",
  },
  {
    icon: <Briefcase className="w-4 h-4" />,
    text: "Tell me about your experience",
  },
];

export function ChatEmptyState({ onSuggestionClick }: ChatEmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center h-full px-6 py-8 text-center">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-8"
      >
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-[14px] ember-gradient-bg text-white mb-4 shadow-xl shadow-primary-500/30">
          <AiEmblem className="w-7 h-7" />
        </div>
        <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-[#f7efe9] mb-1.5">
          Naim Intelligence
        </h3>
        <p className="text-xs text-slate-500 dark:text-[#f7efe9]/60 max-w-[300px] mx-auto leading-relaxed">
          Ask about my projects, technologies, experience, or the kind of work I build.
        </p>
      </motion.div>

      <div className="w-full max-w-[360px] flex flex-col gap-2">
        {SUGGESTIONS.map((suggestion, idx) => (
          <motion.button
            key={idx}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 + idx * 0.05 }}
            onClick={() => onSuggestionClick(suggestion.text)}
            className="flex items-center gap-3 w-full px-3.5 py-2.5 text-left text-xs rounded-[10px] bg-white dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-slate-700 dark:text-[#f7efe9]/85 hover:border-primary-500/50 hover:bg-primary-50 dark:hover:bg-white/[0.08] hover:text-primary-700 dark:hover:text-white transition-all shadow-2xs cursor-pointer"
          >
            <span className="text-primary-500 dark:text-[#ff7447]">
              {suggestion.icon}
            </span>
            <span className="font-medium">{suggestion.text}</span>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
