'use client';

import React, { useState } from 'react';
import { Plus, Minus, ArrowRight, Download, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

interface ServiceItem {
  num: string;
  title: string;
  tags: string[];
  description: string;
  deliverables: string[];
  timeline: string;
  highlight: string;
  image: string;
}

const SERVICES: ServiceItem[] = [
  {
    num: '01',
    title: 'Full-Stack Web Platforms',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    description:
      'End-to-end web applications and multi-role SaaS dashboards engineered for speed, accessibility, and long-term maintainability.',
    deliverables: [
      'Responsive UI & Design Systems',
      'Type-Safe Forms (Zod + React Hook Form)',
      'SSR / App Router Optimization',
    ],
    timeline: '2–5 weeks',
    highlight: 'Production-ready React & Next.js',
    image: '/images/services/service-fullstack.jpg',
  },
  {
    num: '02',
    title: 'Backend APIs & RBAC',
    tags: ['Node.js', 'PostgreSQL', 'Prisma ORM'],
    description:
      'Secure REST APIs with role-based access control, JWT & refresh token sessions, normalized relational schemas, and audit logging.',
    deliverables: [
      'Multi-Role Auth (Admin / User)',
      'Indexed PostgreSQL Schemas & Migrations',
      'Structured Error Handling & Validation',
    ],
    timeline: '2–4 weeks',
    highlight: 'Sub-100ms indexed queries',
    image: '/images/services/service-backend.jpg',
  },
  {
    num: '03',
    title: 'Stripe & SaaS Integrations',
    tags: ['Stripe', 'Idempotency', 'Webhooks'],
    description:
      'Reliable payment flows, subscription billing, Calendly scheduling, Google Maps, and asynchronous worker queues without race conditions.',
    deliverables: [
      'Idempotent Stripe Checkout & Webhooks',
      'Transactional Email & Scheduled Tasks',
      'Third-Party API Orchestration',
    ],
    timeline: '1–3 weeks',
    highlight: 'Zero duplicate-charge architecture',
    image: '/images/services/service-stripe.jpg',
  },
  {
    num: '04',
    title: 'AI & LLM Workflows',
    tags: ['OpenAI / Gemini', 'RAG', 'WebSockets'],
    description:
      'Integrating LLMs directly into product workflows—automated log summarization, contextual support agents, and real-time streaming updates.',
    deliverables: [
      'Contextual Support & Query Parsing',
      'Bi-Directional WebSocket Channels',
      'Document & Exception Summarization',
    ],
    timeline: '2–4 weeks',
    highlight: 'Practical AI built into business logic',
    image: '/images/services/service-ai.jpg',
  },
  {
    num: '05',
    title: 'Deployment & Scaling',
    tags: ['Linux / VPS', 'Nginx', 'Docker'],
    description:
      'Clean branch-based Git workflows, automated linting, Redis caching layers, and reliable deployments across Vercel or Linux VPS + Nginx.',
    deliverables: [
      'Linux VPS & Nginx Reverse Proxy',
      'Redis Caching & Query Tuning',
      'CI/CD & Environment Hardening',
    ],
    timeline: '1–2 weeks',
    highlight: '99.9% uptime-focused delivery',
    image: '/images/services/service-devops.jpg',
  },
];

export function ServicesSection() {
  const [openIndex, setOpenIndex] = useState<number>(-1);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section
      id="services"
      className="relative py-24 md:py-32 bg-[#faf8f6] dark:bg-[#07060a] text-slate-900 dark:text-[#f7efe9] transition-colors duration-300 border-b border-slate-200/80 dark:border-white/10 overflow-hidden"
    >
      {/* Subtle Crimson Radial Ambient Glow on Right Edge (matching Aurem) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 -right-32 -translate-y-1/2 w-[520px] h-[520px] rounded-full bg-primary-600/10 dark:bg-[#c8102e]/18 blur-[150px]"
      />

      <div className="container mx-auto px-6 relative z-10">
        {/* Aurem-style Section Index Bar */}
        <div className="flex items-center gap-4 mb-12">
          <span className="section-index text-primary-500 shrink-0">(02)</span>
          <span className="section-index text-slate-500 dark:text-[#f7efe9]/64 shrink-0">
            SERVICES
          </span>
          <span className="h-[1px] flex-1 bg-slate-200 dark:bg-white/12" />
          <span className="section-index text-slate-400 dark:text-[#f7efe9]/45 hidden sm:inline shrink-0">
            FIVE DISCIPLINES — ONE ENGINEER
          </span>
        </div>

        {/* Split Header (matching Aurem screenshot) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-16">
          <div className="lg:col-span-8">
            <h2 className="font-display text-[clamp(2.4rem,5.4vw,5.5rem)] font-[600] tracking-[-0.045em] leading-[0.98] text-slate-900 dark:text-[#f7efe9]">
              Everything your product{' '}
              <span className="block">
                needs to{' '}
                <span className="font-editorial text-primary-500 dark:text-[#f4a28c]">
                  stand out —
                </span>
              </span>
              <span className="block">under one roof.</span>
            </h2>
          </div>

          <div className="lg:col-span-4 flex flex-col items-start gap-5 pt-2">
            <p className="text-sm sm:text-[15px] text-slate-600 dark:text-[#f7efe9]/64 leading-[1.6] max-w-xs">
              Pick one discipline or the full stack. Every feature is engineered for reliability, performance, and clean architecture.
            </p>

            <a
              href="https://drive.google.com/file/d/1wlKh0G_yN_v7uOFnVjonwCqk9_ROxuPB/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="h-[50px] pl-2 pr-6 rounded-full bg-white dark:bg-white/[0.04] border border-slate-200 dark:border-white/12 hover:border-primary-500/50 inline-flex items-center gap-3 text-xs font-semibold text-slate-900 dark:text-[#f7efe9] transition-all backdrop-blur-md group"
            >
              <span className="w-9 h-9 rounded-full bg-slate-100 dark:bg-white/10 flex items-center justify-center text-slate-700 dark:text-[#f7efe9] group-hover:bg-primary-500 group-hover:text-white transition-colors">
                <Download className="w-3.5 h-3.5" />
              </span>
              <span>Resume &amp; capabilities</span>
            </a>

            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-xs font-semibold text-slate-900 dark:text-[#f7efe9] hover:text-primary-500 dark:hover:text-primary-400 transition-colors"
            >
              <span>Explore all projects</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Full-Width 5-Item Accordion List */}
        <div className="border-t border-slate-200/80 dark:border-white/12">
          {SERVICES.map((service, idx) => {
            const isOpen = openIndex === idx;
            const isHovered = hoveredIndex === idx;

            return (
              <div
                key={service.num}
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="relative border-b border-slate-200/80 dark:border-white/12 transition-colors"
              >
                {/* Floating Hover Image Preview on Right (when row is collapsed & hovered) */}
                <AnimatePresence>
                  {isHovered && !isOpen && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.92, y: 8 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.94, y: 6 }}
                      transition={{ duration: 0.25, ease: 'easeOut' }}
                      className="hidden lg:block pointer-events-none absolute right-[310px] xl:right-[360px] top-1/2 -translate-y-1/2 -rotate-2 z-20 w-[200px] h-[240px] rounded-[16px] overflow-hidden border border-white/15 shadow-2xl bg-[#110d12]"
                    >
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-br from-[#c8102e]/20 via-transparent to-[#07060a]/70" />
                    </motion.div>
                  )}
                </AnimatePresence>

                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  className="w-full py-7 sm:py-9 grid grid-cols-[36px_1fr_auto] sm:grid-cols-[64px_1fr_auto] items-center gap-4 text-left group cursor-pointer relative z-10"
                >
                  <span
                    className={`font-mono text-xs font-semibold tracking-wider tabular-nums transition-colors ${
                      isOpen || isHovered
                        ? 'text-primary-500'
                        : 'text-slate-400 dark:text-[#f7efe9]/50'
                    }`}
                  >
                    {service.num}
                  </span>

                  <h3
                    className={`font-display text-[clamp(1.65rem,3.3vw,3.15rem)] font-[600] tracking-[-0.04em] leading-[1.04] transition-colors duration-200 ${
                      isOpen || isHovered
                        ? 'text-slate-900 dark:text-[#f7efe9]'
                        : 'text-slate-800 dark:text-[#f7efe9]/90'
                    }`}
                  >
                    {service.title}
                  </h3>

                  <div className="flex items-center justify-end gap-4 shrink-0">
                    <div className="hidden md:flex items-center gap-2">
                      {service.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3.5 py-1.5 rounded-full bg-white dark:bg-white/[0.03] border border-slate-200 dark:border-white/12 text-[11px] font-medium text-slate-600 dark:text-[#f7efe9]/70"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <span
                      className={`w-11 h-11 rounded-full border flex items-center justify-center transition-all duration-300 ${
                        isOpen
                          ? 'ember-gradient-bg border-transparent text-white shadow-lg shadow-primary-500/25'
                          : 'border-slate-300 dark:border-white/15 text-slate-700 dark:text-[#f7efe9]/85 group-hover:border-primary-500/60 group-hover:text-primary-500'
                      }`}
                    >
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </div>
                </button>

                {/* Expanded Panel with Description + Deliverables + Right Portrait Photo */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.32, ease: 'easeOut' }}
                      className="overflow-hidden"
                    >
                      <div className="pb-9 pl-0 sm:pl-[80px] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                        <div className="lg:col-span-8 space-y-5">
                          <p className="text-base text-slate-600 dark:text-[#f7efe9]/70 leading-[1.65] max-w-2xl">
                            {service.description}
                          </p>
                          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-slate-700 dark:text-[#f7efe9]/85">
                            {service.deliverables.map((item, dIdx) => (
                              <span key={item} className="inline-flex items-center gap-2">
                                <span className="text-primary-500 text-[10px]">✦</span>
                                <span>{item}</span>
                                {dIdx < service.deliverables.length - 1 && (
                                  <span className="hidden sm:inline text-slate-300 dark:text-white/15 ml-2">
                                    ·
                                  </span>
                                )}
                              </span>
                            ))}
                          </div>
                          <div className="inline-flex items-center gap-3 pt-1">
                            <span className="px-3.5 py-1 rounded-full ember-gradient-bg text-white text-xs font-semibold">
                              {service.timeline}
                            </span>
                            <span className="inline-flex items-center gap-1.5 text-xs text-primary-500 font-medium">
                              <Sparkles className="w-3.5 h-3.5" /> {service.highlight}
                            </span>
                          </div>
                        </div>

                        <div className="lg:col-span-4">
                          <div className="relative h-48 sm:h-52 rounded-[16px] overflow-hidden border border-slate-200 dark:border-white/12 bg-[#110d12]">
                            <img
                              src={service.image}
                              alt={service.title}
                              className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-br from-[#c8102e]/30 via-transparent to-[#07060a]/80" />
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
