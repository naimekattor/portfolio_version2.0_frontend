'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { useLanguage } from '../context/language-context';

export function Footer() {
  const { t } = useLanguage();
  const footerRef = useRef<HTMLElement>(null);
  const [footerHeight, setFooterHeight] = useState<number>(560);
  const [dhakaTime, setDhakaTime] = useState<{ hm: string; sec: string }>({
    hm: '--:--',
    sec: '--',
  });

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const formatter = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Dhaka',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      });
      const parts = formatter.formatToParts(now);
      const hour = parts.find((p) => p.type === 'hour')?.value || '00';
      const minute = parts.find((p) => p.type === 'minute')?.value || '00';
      const second = parts.find((p) => p.type === 'second')?.value || '00';
      setDhakaTime({ hm: `${hour}:${minute}`, sec: second });
    };

    updateClock();
    const id = setInterval(updateClock, 1000);
    return () => clearInterval(id);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const el = footerRef.current;
    if (!el) return;
    const updateHeight = () => setFooterHeight(el.offsetHeight);
    updateHeight();
    const observer = new ResizeObserver(updateHeight);
    observer.observe(el);
    window.addEventListener('resize', updateHeight);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateHeight);
    };
  }, []);

  return (
    <>
      <div
        aria-hidden="true"
        className="block pointer-events-none"
        style={{ height: `${footerHeight}px` }}
      />
      <footer
        ref={footerRef}
        className="fixed bottom-0 left-0 right-0 z-0 pt-20 pb-10 border-t border-slate-200/80 dark:border-white/10 bg-[#faf8f6] dark:bg-[#0b070a] text-slate-900 dark:text-[#f7efe9] overflow-hidden transition-colors duration-300"
      >
      {/* Subtle Radial Ember Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/2 -translate-x-1/2 w-[780px] h-[360px] rounded-full bg-primary-500/10 dark:bg-primary-500/15 blur-[140px]"
      />

      <div className="container mx-auto px-6 relative z-10">
        {/* Top Row: Availability + Headline + Direct CTA */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-14 border-b border-slate-200/80 dark:border-white/10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white dark:bg-white/[0.04] border border-slate-200 dark:border-white/12 text-xs font-medium text-slate-700 dark:text-[#f7efe9]/80 mb-5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Available for Full-Stack &amp; AI Roles</span>
            </div>
            <h2 className="font-display text-[clamp(2rem,4vw,3.6rem)] font-[650] tracking-[-0.04em] leading-[1.0] text-slate-900 dark:text-[#f7efe9]">
              Got an idea?{' '}
              <span className="font-editorial text-primary-500 dark:text-[#f4a28c]">
                Let&rsquo;s talk.
              </span>
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <a
              href="mailto:naimekattor@gmail.com"
              className="text-sm font-semibold text-slate-700 dark:text-[#f7efe9]/80 hover:text-primary-500 dark:hover:text-primary-400 transition-colors"
            >
              naimekattor@gmail.com
            </a>
            <Link
              href="/contact"
              className="h-[44px] px-6 rounded-full ember-gradient-bg text-white text-xs font-semibold uppercase tracking-wider inline-flex items-center justify-center gap-2 shadow-lg shadow-primary-500/25 hover:opacity-95 transition-all"
            >
              <span>Start a project</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* 4-Column Editorial Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-12 border-b border-slate-200/80 dark:border-white/10">
          {/* Col 1: Sitemap */}
          <div>
            <div className="section-index text-slate-400 dark:text-[#f7efe9]/45 mb-4">
              Sitemap
            </div>
            <ul className="space-y-2.5 text-sm font-medium text-slate-600 dark:text-[#f7efe9]/75">
              <li>
                <Link href="/" className="hover:text-primary-500 transition-colors">
                  {t('nav.home')}
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-primary-500 transition-colors">
                  {t('nav.about')}
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-primary-500 transition-colors">
                  {t('nav.projects')}
                </Link>
              </li>
              <li>
                <Link href="/blogs" className="hover:text-primary-500 transition-colors">
                  {t('nav.blogs')}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-primary-500 transition-colors">
                  {t('nav.contact')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 2: Socials */}
          <div>
            <div className="section-index text-slate-400 dark:text-[#f7efe9]/45 mb-4">
              Socials
            </div>
            <ul className="space-y-2.5 text-sm font-medium text-slate-600 dark:text-[#f7efe9]/75">
              <li>
                <a
                  href="https://github.com/naimekattor"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-primary-500 transition-colors group"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3 h-3 text-primary-500 opacity-70 group-hover:opacity-100" />
                </a>
              </li>
              <li>
                <a
                  href="https://linkedin.com/in/naimekattor"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-primary-500 transition-colors group"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3 h-3 text-primary-500 opacity-70 group-hover:opacity-100" />
                </a>
              </li>
              <li>
                <a
                  href="mailto:naimekattor@gmail.com"
                  className="inline-flex items-center gap-1.5 hover:text-primary-500 transition-colors group"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Email</span>
                  <ArrowUpRight className="w-3 h-3 text-primary-500 opacity-70 group-hover:opacity-100" />
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Location */}
          <div>
            <div className="section-index text-slate-400 dark:text-[#f7efe9]/45 mb-4">
              Location
            </div>
            <p className="text-sm font-medium text-slate-700 dark:text-[#f7efe9]/80 leading-relaxed">
              Dhaka, Bangladesh
              <span className="block text-xs text-slate-500 dark:text-[#f7efe9]/50 mt-1">
                Available Worldwide (Remote)
              </span>
            </p>
          </div>

          {/* Col 4: Live Dhaka Local Time */}
          <div>
            <div className="section-index text-slate-400 dark:text-[#f7efe9]/45 mb-4">
              Local Time (Dhaka)
            </div>
            <div className="font-mono text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-[#f7efe9]">
              <span>{dhakaTime.hm}</span>
              <span className="text-primary-500">:{dhakaTime.sec}</span>
            </div>
            <p className="text-xs text-slate-500 dark:text-[#f7efe9]/50 mt-1">
              GMT+6 · Usually replies within 24h
            </p>
          </div>
        </div>

        {/* Giant Centerpiece Wordmark */}
        <div className="py-8 text-center select-none overflow-hidden">
          <div className="font-display font-[700] text-[clamp(4.5rem,16vw,13rem)] leading-[0.85] tracking-[-0.055em] ember-text-gradient">
            Naim<sup className="text-[0.28em] align-super ml-1 text-primary-500">®</sup>
          </div>
        </div>

        {/* Bottom Copyright + Back to Top */}
        <div className="pt-6 border-t border-slate-200/80 dark:border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500 dark:text-[#f7efe9]/50">
          <div>
            © {new Date().getFullYear()} Naim Hossen. {t('footer.rights')}
          </div>
          <div className="flex items-center gap-4">
            <span>{t('footer.builtWith')}</span>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="w-9 h-9 rounded-full border border-primary-500/40 text-primary-500 hover:bg-primary-500 hover:text-white flex items-center justify-center transition-all cursor-pointer"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
    </>
  );
}
