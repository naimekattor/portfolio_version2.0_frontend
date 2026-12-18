'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Compass, Layers, Code2, ShieldCheck, Rocket } from 'lucide-react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface ProcessStep {
  num: string;
  title: string;
  description: string;
  duration: string;
  tags: string[];
  icon: React.ElementType;
}

const PROCESS_STEPS: ProcessStep[] = [
  {
    num: '01',
    title: 'Discover',
    description:
      'Clarify business logic, user roles, edge cases, and technical trade-offs directly with stakeholders before writing a line of code.',
    duration: '2–4 days',
    tags: ['Requirements', 'User Flows', 'Scope'],
    icon: Compass,
  },
  {
    num: '02',
    title: 'Architect',
    description:
      'Design normalized PostgreSQL schemas, composite indexes, API contracts, RBAC permissions, and third-party webhook boundaries.',
    duration: '3–5 days',
    tags: ['Schema Design', 'RBAC', 'API Spec'],
    icon: Layers,
  },
  {
    num: '03',
    title: 'Develop',
    description:
      'Build type-safe Next.js interfaces and Express/Node.js services in clean, branch-based Git workflows with automated linting.',
    duration: '1–3 weeks',
    tags: ['Next.js', 'TypeScript', 'Node.js'],
    icon: Code2,
  },
  {
    num: '04',
    title: 'Integrate & Harden',
    description:
      'Wire Stripe idempotency keys, WebSockets, AI/LLM endpoints, retry logic, and background workers with thorough validation.',
    duration: '3–5 days',
    tags: ['Stripe', 'LLMs', 'Error Handling'],
    icon: ShieldCheck,
  },
  {
    num: '05',
    title: 'Launch & Scale',
    description:
      'Deploy to Vercel or Linux VPS + Nginx with Redis caching, database migrations, and performance monitoring in production.',
    duration: 'Ongoing',
    tags: ['Linux / Nginx', 'Vercel', 'Monitoring'],
    icon: Rocket,
  },
];

function ProcessCard({ step, index }: { step: ProcessStep; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const StepIcon = step.icon;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    el.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: index * 0.06, ease: 'easeOut' }}
      className="w-full lg:w-[390px] shrink-0 rounded-[24px] p-7 sm:p-8 bg-white dark:bg-[#110d12] border border-slate-200 dark:border-white/12 shadow-xl flex flex-col justify-between min-h-[360px] relative overflow-hidden group hover:-translate-y-1.5 hover:border-primary-500/45 transition-all duration-300"
    >
      {/* Inner subtle double-rim & cursor spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[6px] rounded-[18px] border border-slate-100 dark:border-white/[0.04]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background:
            'radial-gradient(360px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(255, 90, 42, 0.12), transparent 65%)',
        }}
      />

      {/* Top Row: Circular Tinted Icon + Outlined Ghost Number */}
      <div className="relative z-10 flex items-start justify-between mb-8">
        <div className="w-12 h-12 rounded-full bg-primary-50 dark:bg-primary-500/15 border border-primary-100 dark:border-primary-500/30 flex items-center justify-center text-primary-500 group-hover:scale-110 transition-transform duration-300">
          <StepIcon className="w-5 h-5" />
        </div>
        <span
          aria-hidden="true"
          className="font-display text-6xl font-bold leading-none tracking-tighter text-transparent select-none transition-opacity duration-300 opacity-75 group-hover:opacity-100"
          style={{
            WebkitTextStroke: '1px rgba(255, 90, 42, 0.38)',
          }}
        >
          {step.num}
        </span>
      </div>

      {/* Middle: Title & Description */}
      <div className="relative z-10 mb-8">
        <h3 className="font-display text-3xl sm:text-[34px] font-[600] tracking-[-0.04em] text-slate-900 dark:text-[#f7efe9] leading-[1.05] mb-3">
          {step.title}
        </h3>
        <p className="text-sm sm:text-[15px] text-slate-600 dark:text-[#f7efe9]/64 leading-[1.65]">
          {step.description}
        </p>
      </div>

      {/* Bottom: Hairline + Duration Pill + Phase Tags */}
      <div className="relative z-10 pt-4 border-t border-slate-200/80 dark:border-white/10 flex items-center justify-between gap-2 flex-wrap">
        <span className="px-3.5 py-1 rounded-full bg-primary-500 text-white text-[11px] font-semibold tracking-wide shadow-sm shadow-primary-500/25">
          {step.duration}
        </span>
        <div className="flex items-center gap-2 flex-wrap">
          {step.tags.map((tag) => (
            <span
              key={tag}
              className="text-[11px] font-medium text-slate-500 dark:text-[#f7efe9]/55"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(min-width: 1024px)', () => {
        const track = trackRef.current;
        const section = sectionRef.current;
        if (!track || !section) return;

        const getDistance = () => Math.max(0, track.scrollWidth - window.innerWidth + 120);
        const distance = getDistance();
        if (distance <= 0) return;

        gsap.to(track, {
          x: () => -getDistance(),
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            pin: true,
            scrub: 0.55,
            start: 'top top',
            end: () => `+=${getDistance() * 1.15}`,
            invalidateOnRefresh: true,
            anticipatePin: 1,
            onUpdate: (self) => {
              setProgress(self.progress);
              const idx = Math.min(
                PROCESS_STEPS.length - 1,
                Math.floor(self.progress * PROCESS_STEPS.length)
              );
              setActiveIndex(idx);
            },
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative py-20 lg:py-24 bg-[#faf8f6] dark:bg-[#07060a] text-slate-900 dark:text-[#f7efe9] overflow-hidden transition-colors duration-300 border-b border-slate-200/80 dark:border-white/10"
    >
      <div className="container mx-auto px-6">
        {/* Aurem-style Section Index Bar */}
        <div className="flex items-center gap-4 mb-8">
          <span className="section-index text-primary-500 shrink-0">(03)</span>
          <span className="section-index text-slate-500 dark:text-[#f7efe9]/64 shrink-0">
            PROCESS
          </span>
          <span className="h-[1px] flex-1 bg-slate-200 dark:bg-white/12" />
          <span className="section-index text-slate-400 dark:text-[#f7efe9]/45 hidden sm:inline shrink-0">
            SCROLL TO EXPLORE
          </span>
        </div>

        {/* Heading Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <h2 className="section-heading text-slate-900 dark:text-[#f7efe9]">
            How I{' '}
            <span className="font-editorial text-primary-500 dark:text-[#f4a28c]">
              work.
            </span>
          </h2>
          <p className="text-base text-slate-600 dark:text-[#f7efe9]/64 max-w-md leading-[1.65]">
            A structured, transparent engineering workflow from initial discovery to production deployment.
          </p>
        </div>
      </div>

      {/* Horizontal Track on Desktop / Responsive Stack on Mobile */}
      <div className="px-6 lg:px-12 overflow-x-auto lg:overflow-visible scrollbar-none">
        <div ref={trackRef} className="flex flex-col lg:flex-row gap-5 lg:w-max">
          {PROCESS_STEPS.map((step, idx) => (
            <ProcessCard key={step.num} step={step} index={idx} />
          ))}
        </div>
      </div>

      {/* Desktop Progress Bar */}
      <div className="hidden lg:flex container mx-auto px-6 mt-10 items-center gap-4">
        <span className="font-mono text-xs font-semibold text-primary-500">
          {String(activeIndex + 1).padStart(2, '0')} / {String(PROCESS_STEPS.length).padStart(2, '0')}
        </span>
        <div className="h-[2px] flex-1 bg-slate-200 dark:bg-white/10 rounded-full overflow-hidden">
          <div
            className="h-full ember-gradient-bg transition-all duration-150"
            style={{ width: `${Math.max(18, progress * 100)}%` }}
          />
        </div>
      </div>
    </section>
  );
}
