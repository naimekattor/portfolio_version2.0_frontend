"use client";

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAiChat } from '../../hooks/use-ai-chat';
import { ChatHeader } from './chat-header';
import { ChatEmptyState } from './chat-empty-state';
import { ChatInput } from './chat-input';
import { ChatMessage } from './chat-message';

export default function ChatContainer() {
  const [isOpen, setIsOpen] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const {
    messages,
    isLoading,
    error,
    sendMessage,
    resetChat,
  } = useAiChat();

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const handleSend = (text: string) => {
    setIsOpen(true);
    sendMessage(text);
  };

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-[560px]">
      {/* Expanding Frosted-Glass Output Panel (directly above the bottom input bar) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.97, transition: { duration: 0.18 } }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
            className="mb-3 flex flex-col h-[460px] max-h-[calc(100vh-11rem)] rounded-[20px] bg-white/80 dark:bg-[#140e14]/75 backdrop-blur-2xl backdrop-saturate-150 border border-slate-900/10 dark:border-white/14 shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_24px_56px_-12px_rgba(0,0,0,0.65)] overflow-hidden"
          >
            <ChatHeader onClose={() => setIsOpen(false)} />

            <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-300 dark:scrollbar-thumb-white/15">
              {messages.length === 0 ? (
                <ChatEmptyState onSuggestionClick={handleSend} />
              ) : (
                <div className="flex flex-col gap-5 p-5">
                  {messages.map((msg) => (
                    <ChatMessage key={msg.id} message={msg} />
                  ))}

                  {error && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="p-4 text-sm text-primary-700 bg-primary-50 border border-primary-200 rounded-[12px] dark:bg-primary-900/30 dark:text-[#f4a28c] dark:border-primary-500/30 text-center"
                    >
                      {error}
                      <button
                        onClick={resetChat}
                        className="block w-full mt-2 text-xs font-semibold hover:underline"
                      >
                        Reset Conversation
                      </button>
                    </motion.div>
                  )}

                  <div ref={messagesEndRef} />
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Always-Visible Bottom-Center Frosted-Glass Input Bar (matches top navbar width) */}
      <ChatInput
        onSend={handleSend}
        onFocusInput={() => setIsOpen(true)}
        isLoading={isLoading}
        isOpen={isOpen}
      />
    </div>
  );
}
