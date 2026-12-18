'use client';

import React from 'react';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { CTA } from '@/components/cta';
import { Mail, MapPin, Clock, MessageSquare, Github, Linkedin } from 'lucide-react';

export default function ContactPage() {

  return (
    <main className="min-h-screen bg-[#faf8f6] dark:bg-[#07060a] text-slate-900 dark:text-[#f7efe9] flex flex-col transition-colors duration-300">
      <Navbar />

      {/* Hero Header */}
      <section className="pt-36 pb-16 bg-[#faf8f6] dark:bg-[#07060a] border-b border-slate-200/80 dark:border-white/10">
        <div className="container mx-auto px-6">
          <div className="flex items-center gap-4 mb-8">
            <span className="section-index text-primary-500 shrink-0">(01)</span>
            <span className="section-index text-slate-500 dark:text-[#f7efe9]/64 shrink-0">
              CONTACT &amp; AVAILABILITY
            </span>
            <span className="h-[1px] flex-1 bg-slate-200 dark:bg-white/12" />
            <span className="section-index text-slate-400 dark:text-[#f7efe9]/45 hidden sm:inline shrink-0">
              DHAKA / REMOTE
            </span>
          </div>

          <div className="max-w-4xl">
            <h1 className="font-display text-[clamp(2.6rem,5.2vw,5rem)] font-[650] tracking-[-0.045em] text-slate-900 dark:text-[#f7efe9] leading-[0.95] mb-5">
              Open to{' '}
              <span className="font-editorial text-primary-500 dark:text-[#f4a28c]">
                Full-Time Roles
              </span>{' '}
              &amp; High-Impact Projects.
            </h1>
            <p className="text-base sm:text-lg md:text-[19px] font-normal text-slate-600 dark:text-[#f7efe9]/64 leading-[1.65] max-w-2xl">
              Reach out directly for engineering roles, technical consulting, or product collaborations.
            </p>
          </div>
        </div>
      </section>

      {/* Quick Contact Info Cards */}
      <section className="py-12 bg-slate-100/50 dark:bg-[#0b070a] border-b border-slate-200/80 dark:border-white/10">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white dark:bg-[#110d12] p-6 rounded-[12px] border border-slate-200 dark:border-white/12 flex items-center gap-4 shadow-2xs">
              <div className="w-12 h-12 rounded-[8px] bg-primary-50 dark:bg-primary-500/15 border border-primary-100 dark:border-primary-500/30 text-primary-600 dark:text-primary-400 flex items-center justify-center shrink-0">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-[#f7efe9]/50 block mb-0.5">
                  Direct Email
                </span>
                <a
                  href="mailto:naimekattor@gmail.com"
                  className="text-sm font-semibold text-slate-900 dark:text-[#f7efe9] hover:text-primary-500 dark:hover:text-primary-400 transition-colors"
                >
                  naimekattor@gmail.com
                </a>
              </div>
            </div>

            <div className="bg-white dark:bg-[#110d12] p-6 rounded-[12px] border border-slate-200 dark:border-white/12 flex items-center gap-4 shadow-2xs">
              <div className="w-12 h-12 rounded-[8px] bg-primary-50 dark:bg-primary-500/15 border border-primary-100 dark:border-primary-500/30 text-primary-600 dark:text-primary-400 flex items-center justify-center shrink-0">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-[#f7efe9]/50 block mb-0.5">
                  Response Time
                </span>
                <span className="text-sm font-semibold text-slate-900 dark:text-[#f7efe9]">Within 24 Hours</span>
              </div>
            </div>

            <div className="bg-white dark:bg-[#110d12] p-6 rounded-[12px] border border-slate-200 dark:border-white/12 flex items-center gap-4 shadow-2xs">
              <div className="w-12 h-12 rounded-[8px] bg-primary-50 dark:bg-primary-500/15 border border-primary-100 dark:border-primary-500/30 text-primary-600 dark:text-primary-400 flex items-center justify-center shrink-0">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-[#f7efe9]/50 block mb-0.5">
                  Availability
                </span>
                <span className="text-sm font-semibold text-slate-900 dark:text-[#f7efe9]">Dhaka, Bangladesh · Remote</span>
              </div>
            </div>
          </div>

          {/* Direct Social Links */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href="https://github.com/naimekattor"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-[#110d12] border border-slate-200 dark:border-white/12 text-xs font-semibold text-slate-700 dark:text-[#f7efe9]/85 hover:border-primary-500/50 hover:text-primary-500 dark:hover:text-primary-400 transition-colors shadow-2xs"
            >
              <Github className="w-4 h-4" /> github.com/naimekattor
            </a>
            <a
              href="https://linkedin.com/in/naimekattor"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-[#110d12] border border-slate-200 dark:border-white/12 text-xs font-semibold text-slate-700 dark:text-[#f7efe9]/85 hover:border-primary-500/50 hover:text-primary-500 dark:hover:text-primary-400 transition-colors shadow-2xs"
            >
              <Linkedin className="w-4 h-4" /> linkedin.com/in/naimekattor
            </a>
          </div>
        </div>
      </section>

      {/* Main Interactive CTA Contact Component */}
      <section className="flex-1 bg-[#faf8f6] dark:bg-[#07060a] border-b border-slate-200/80 dark:border-white/10">
        <CTA />
      </section>

      <Footer />
    </main>
  );
}
