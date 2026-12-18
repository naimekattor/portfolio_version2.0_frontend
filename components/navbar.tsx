'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { Moon, Sun, X, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../context/language-context';
import { useTheme } from 'next-themes';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();
  const { t } = useLanguage();
  const { theme, setTheme, resolvedTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isDark = mounted ? resolvedTheme === 'dark' || theme === 'dark' : true;

  const navLinks = [
    { href: '/', label: t('nav.home') },
    { href: '/about', label: t('nav.about') },
    { href: '/projects', label: t('nav.projects') },
    { href: '/blogs', label: t('nav.blogs') },
    { href: '/contact', label: t('nav.contact') },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#faf8f6]/55 dark:bg-[#07060a]/45 backdrop-blur-md border-b border-slate-200/50 dark:border-white/[0.06] py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="container mx-auto px-6 flex items-center justify-between">
          {/* ================= LEFT: Brand Mark ================= */}
          <Link
            href="/"
            className="flex items-center gap-2.5 group transition-transform hover:scale-[1.02] duration-200"
          >
            <span className="w-9 h-9 rounded-[6px] ember-gradient-bg flex items-center justify-center text-white font-display font-bold text-lg shadow-lg shadow-primary-500/25">
              N
            </span>
            <span className="font-display font-bold text-lg tracking-tight text-slate-900 dark:text-[#f7efe9]">
              Naim<sup className="text-[10px] text-primary-500 ml-0.5">®</sup>
            </span>
          </Link>

          {/* ================= CENTER: Floating Glass Pill Navigation ================= */}
          <nav
            aria-label="Main Navigation"
            className="hidden md:flex items-center bg-white/65 dark:bg-[#140e14]/55 backdrop-blur-2xl backdrop-saturate-150 border border-slate-900/10 dark:border-white/14 px-2 py-1.5 rounded-full shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_18px_40px_-12px_rgba(0,0,0,0.45)]"
          >
            <div className="flex items-center gap-1">
              {navLinks.map((link) => {
                const active = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`relative text-[12px] font-semibold tracking-[0.06em] uppercase transition-all duration-200 px-4 py-1.5 rounded-full ${
                      active
                        ? 'text-slate-950 dark:text-white bg-primary-500/15 dark:bg-gradient-to-r dark:from-primary-500/30 dark:to-primary-600/30 border border-primary-500/35 shadow-[inset_0_1px_0_rgba(255,255,255,0.15)]'
                        : 'text-slate-700 dark:text-[#f7efe9]/72 hover:text-slate-950 dark:hover:text-white hover:bg-slate-900/5 dark:hover:bg-white/[0.08] border border-transparent'
                    }`}
                  >
                    <span>{link.label}</span>
                  </Link>
                );
              })}
            </div>
          </nav>

          {/* ================= RIGHT: Controls & Actions ================= */}
          <div className="flex items-center gap-2.5 flex-shrink-0">
            {/* Desktop Hire Me Pill */}
            <Link
              href="/contact"
              className="hidden sm:inline-flex items-center justify-center gap-1.5 h-[38px] px-5 rounded-full ember-gradient-bg hover:opacity-95 text-white text-xs font-semibold uppercase tracking-wider transition-all duration-200 shadow-lg shadow-primary-500/25"
            >
              <span>{t('nav.hireMe')}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>

            {/* Circular Theme Toggle */}
            <button
              onClick={() => setTheme(isDark ? 'light' : 'dark')}
              className="w-9 h-9 rounded-full border border-slate-900/10 dark:border-white/14 bg-white/65 dark:bg-[#140e14]/55 backdrop-blur-xl backdrop-saturate-150 hover:bg-white/85 dark:hover:bg-white/10 flex items-center justify-center text-slate-800 dark:text-[#f7efe9] transition-all cursor-pointer shadow-[inset_0_1px_0_rgba(255,255,255,0.14)]"
              aria-label="Toggle theme"
            >
              {isDark ? (
                <Sun className="w-4 h-4 text-primary-400" />
              ) : (
                <Moon className="w-4 h-4 text-slate-700" />
              )}
            </button>

            {/* Minimalist Menu Button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden w-9 h-9 rounded-full border border-slate-300 dark:border-white/15 bg-white/80 dark:bg-[#120e12]/90 hover:bg-slate-100 dark:hover:bg-white/10 flex flex-col items-center justify-center gap-1.5 cursor-pointer text-slate-800 dark:text-[#f7efe9] transition-all shadow-xs"
              aria-label="Toggle menu"
            >
              <span
                className={`w-4 h-[1.5px] bg-current rounded-full transition-all duration-300 ${
                  mobileOpen ? 'rotate-45 translate-y-[4.5px]' : ''
                }`}
              />
              <span
                className={`w-4 h-[1.5px] bg-current rounded-full transition-all duration-300 ${
                  mobileOpen ? '-rotate-45 -translate-y-[4.5px]' : ''
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* ================= Mobile Slide-out Drawer ================= */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-black/70 backdrop-blur-xs z-50"
            />

            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="fixed top-0 right-0 bottom-0 w-[290px] sm:w-[320px] bg-[#faf8f6] dark:bg-[#0b070a] border-l border-slate-200 dark:border-white/12 z-50 p-6 flex flex-col justify-between shadow-2xl"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-slate-200 dark:border-white/10">
                  <Link
                    href="/"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-2.5"
                  >
                    <span className="w-8 h-8 rounded-[6px] ember-gradient-bg flex items-center justify-center text-white font-display font-bold text-base">
                      N
                    </span>
                    <span className="font-display font-bold text-base text-slate-900 dark:text-[#f7efe9]">
                      Naim<sup className="text-[10px] text-primary-500 ml-0.5">®</sup>
                    </span>
                  </Link>
                  <button
                    onClick={() => setMobileOpen(false)}
                    className="w-8 h-8 rounded-full border border-slate-200 dark:border-white/15 flex items-center justify-center text-slate-500 dark:text-[#f7efe9]/70 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
                    aria-label="Close menu"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex flex-col gap-2 py-6">
                  {navLinks.map((link) => {
                    const active = pathname === link.href;
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setMobileOpen(false)}
                        className={`flex items-center justify-between px-3.5 py-2.5 rounded-[6px] text-sm font-semibold tracking-wider uppercase transition-colors ${
                          active
                            ? 'bg-primary-500/15 text-primary-600 dark:text-primary-400 border border-primary-500/30'
                            : 'text-slate-700 dark:text-[#f7efe9]/75 hover:bg-slate-100 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-white'
                        }`}
                      >
                        <span>{link.label}</span>
                        {active && (
                          <span className="w-1.5 h-1.5 rounded-full bg-primary-500" />
                        )}
                      </Link>
                    );
                  })}
                </div>
              </div>

              <div className="pt-6 border-t border-slate-200 dark:border-white/10">
                <Link
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="w-full h-[40px] ember-gradient-bg text-white text-xs font-semibold uppercase tracking-wider rounded-[6px] flex items-center justify-center gap-2 transition-all shadow-lg shadow-primary-500/20"
                >
                  <span>{t('nav.hireMe')}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
