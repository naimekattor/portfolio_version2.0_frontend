'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  Monitor,
  Server,
  BrainCircuit,
  Wrench,
  ArrowRight,
  ShieldCheck,
  Database,
  Link2,
  Bot,
  Cloud,
  Sparkles,
} from 'lucide-react';
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiShadcnui,
  SiZod,
  SiNodedotjs,
  SiExpress,
  SiPostgresql,
  SiPrisma,
  SiSupabase,
  SiMongodb,
  SiMysql,
  SiRedis,
  SiStripe,
  SiGooglemaps,
  SiSocketdotio,
  SiGooglegemini,
  SiGit,
  SiGithub,
  SiDocker,
  SiNginx,
  SiVercel,
  SiLinux,
  SiPostman,
} from 'react-icons/si';
import { TbBrandOpenai, TbApi, TbWebhook } from 'react-icons/tb';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLanguage } from '../context/language-context';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface TechPill {
  name: string;
  icon: React.ElementType;
  colorClass: string;
}

interface BentoCategory {
  id: 'frontend' | 'backend' | 'integrations-ai' | 'tools-infra';
  label: string;
  title: string;
  subtitle: string;
  icon: React.ElementType;
  spanClass: string;
  badge?: string;
  pills: TechPill[];
}

const BENTO_CATEGORIES: BentoCategory[] = [
  {
    id: 'frontend',
    label: 'Frontend',
    title: 'Frontend Engineering',
    subtitle: 'App Router interfaces, form validation & responsive UI systems',
    icon: Monitor,
    spanClass: 'sm:col-span-2',
    badge: 'Core Stack',
    pills: [
      { name: 'React.js', icon: SiReact, colorClass: 'text-[#00D8FF]' },
      { name: 'Next.js (App Router)', icon: SiNextdotjs, colorClass: 'text-slate-900 dark:text-white' },
      { name: 'TypeScript', icon: SiTypescript, colorClass: 'text-[#3178C6]' },
      { name: 'JavaScript', icon: SiJavascript, colorClass: 'text-[#EAB308]' },
      { name: 'Tailwind CSS', icon: SiTailwindcss, colorClass: 'text-[#38BDF8]' },
      { name: 'Shadcn UI', icon: SiShadcnui, colorClass: 'text-slate-900 dark:text-white' },
      { name: 'Zod', icon: SiZod, colorClass: 'text-[#3068B7]' },
      { name: 'React Hook Form', icon: ShieldCheck, colorClass: 'text-[#EC5990]' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend & DB',
    title: 'Backend & Databases',
    subtitle: 'REST APIs, RBAC, relational schemas & transactions',
    icon: Server,
    spanClass: 'sm:col-span-1',
    pills: [
      { name: 'Node.js', icon: SiNodedotjs, colorClass: 'text-[#5FA04E]' },
      { name: 'Express.js', icon: SiExpress, colorClass: 'text-slate-800 dark:text-slate-200' },
      { name: 'REST APIs & RBAC', icon: TbApi, colorClass: 'text-primary-600 dark:text-primary-400' },
      { name: 'JWT & Refresh Tokens', icon: ShieldCheck, colorClass: 'text-primary-600 dark:text-primary-400' },
      { name: 'PostgreSQL', icon: SiPostgresql, colorClass: 'text-[#4169E1]' },
      { name: 'Prisma ORM', icon: SiPrisma, colorClass: 'text-slate-900 dark:text-white' },
      { name: 'Supabase', icon: SiSupabase, colorClass: 'text-[#3ECF8E]' },
      { name: 'MongoDB', icon: SiMongodb, colorClass: 'text-[#47A248]' },
      { name: 'MySQL', icon: SiMysql, colorClass: 'text-[#4479A1]' },
    ],
  },
  {
    id: 'integrations-ai',
    label: 'AI & Integrations',
    title: 'AI, Real-Time & Integrations',
    subtitle: 'Stripe webhooks, WebSockets, Redis & LLM workflows',
    icon: BrainCircuit,
    spanClass: 'sm:col-span-1',
    badge: 'AI & Payments',
    pills: [
      { name: 'AI / LLM APIs', icon: TbBrandOpenai, colorClass: 'text-slate-900 dark:text-white' },
      { name: 'Gemini API', icon: SiGooglegemini, colorClass: 'text-primary-600 dark:text-primary-400' },
      { name: 'Stripe Payments', icon: SiStripe, colorClass: 'text-[#635BFF]' },
      { name: 'Webhooks & Workers', icon: TbWebhook, colorClass: 'text-primary-600 dark:text-primary-400' },
      { name: 'WebSockets', icon: SiSocketdotio, colorClass: 'text-slate-900 dark:text-white' },
      { name: 'Redis', icon: SiRedis, colorClass: 'text-[#DC382D]' },
      { name: 'Google Maps API', icon: SiGooglemaps, colorClass: 'text-[#4285F4]' },
      { name: 'Calendly', icon: Link2, colorClass: 'text-[#006BFF]' },
    ],
  },
  {
    id: 'tools-infra',
    label: 'DevOps',
    title: 'Tools & Deployment',
    subtitle: 'Git workflows, Linux VPS, Nginx & production hosting',
    icon: Wrench,
    spanClass: 'sm:col-span-2',
    pills: [
      { name: 'Git', icon: SiGit, colorClass: 'text-[#F05032]' },
      { name: 'GitHub', icon: SiGithub, colorClass: 'text-slate-900 dark:text-white' },
      { name: 'Docker', icon: SiDocker, colorClass: 'text-[#2496ED]' },
      { name: 'Linux / VPS', icon: SiLinux, colorClass: 'text-amber-500 dark:text-amber-400' },
      { name: 'Nginx', icon: SiNginx, colorClass: 'text-[#009639]' },
      { name: 'Vercel', icon: SiVercel, colorClass: 'text-slate-900 dark:text-white' },
      { name: 'Postman', icon: SiPostman, colorClass: 'text-[#FF6C37]' },
    ],
  },
];

const QUICK_HIGHLIGHTS = [
  { value: 'Full Stack', label: '& AI Engineer' },
  { value: 'RBAC + Stripe', label: 'Production SaaS' },
  { value: '5 / 5', label: 'Client Rating' },
];

function BentoCard({
  category,
  isFiltered,
}: {
  category: BentoCategory;
  isFiltered: boolean;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const CategoryIcon = category.icon;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    el.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={`expertise-grid-card group relative rounded-[14px] p-6 bg-white dark:bg-[#110d12] border border-slate-200/90 dark:border-white/12 hover:border-primary-500/45 shadow-2xs hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between ${
        isFiltered ? 'sm:col-span-2' : category.spanClass
      }`}
    >
      {/* Cursor spotlight glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background:
            'radial-gradient(420px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), color-mix(in srgb, var(--primary-color) 10%, transparent), transparent 65%)',
        }}
      />

      <div className="relative z-10">
        {/* Card Header */}
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-[6px] bg-primary-50 dark:bg-primary-500/15 border border-primary-100 dark:border-primary-500/30 flex items-center justify-center text-primary-500 shrink-0 group-hover:scale-105 transition-transform duration-300">
              <CategoryIcon className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-semibold tracking-wide text-slate-900 dark:text-[#f7efe9]">
                {category.title}
              </h3>
              <p className="text-xs text-slate-500 dark:text-[#f7efe9]/55 mt-0.5">
                {category.subtitle}
              </p>
            </div>
          </div>

          {category.badge && (
            <span className="shrink-0 px-2.5 py-1 rounded-full bg-primary-50 dark:bg-white/[0.05] border border-primary-100 dark:border-white/12 text-primary-600 dark:text-primary-400 text-[10px] font-semibold uppercase tracking-wider">
              {category.badge}
            </span>
          )}
        </div>

        {/* Mini AI & Real-Time Pipeline Visual */}
        {category.id === 'integrations-ai' && (
          <div className="mb-4 px-3 py-2 rounded-[6px] bg-slate-50 dark:bg-[#07060a]/80 border border-slate-200/80 dark:border-white/10 flex items-center justify-between gap-1.5 text-[10px] font-mono text-slate-600 dark:text-[#f7efe9]/75 overflow-x-auto">
            <span className="inline-flex items-center gap-1.5 shrink-0">
              <span className="w-1.5 h-1.5 rounded-full bg-primary-500 animate-pulse" />
              Query
            </span>
            <span className="text-slate-400">→</span>
            <span className="shrink-0">Embeddings</span>
            <span className="text-slate-400">→</span>
            <span className="shrink-0">Vector DB</span>
            <span className="text-slate-400">→</span>
            <span className="text-primary-600 dark:text-primary-400 font-semibold shrink-0">
              LLM
            </span>
          </div>
        )}

        {/* Interactive Tech Pills (Icon + Name combined) */}
        <div className="flex flex-wrap gap-2">
          {category.pills.map((tech) => {
            const TechIcon = tech.icon;
            return (
              <span
                key={tech.name}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-[6px] bg-slate-50 dark:bg-white/[0.04] border border-slate-200/90 dark:border-white/10 hover:border-primary-500/50 text-xs font-medium text-slate-700 dark:text-[#f7efe9]/85 shadow-2xs hover:-translate-y-0.5 transition-all duration-200"
              >
                <TechIcon className={`w-3.5 h-3.5 shrink-0 ${tech.colorClass}`} />
                <span>{tech.name}</span>
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default function TechnicalExpertise() {
  const { t, language } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<'all' | BentoCategory['id']>('all');
  const sectionRef = useRef<HTMLElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      if (leftColRef.current) {
        gsap.fromTo(
          leftColRef.current,
          { opacity: 0, x: -24 },
          {
            opacity: 1,
            x: 0,
            duration: 0.75,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 78%',
              toggleActions: 'play none none none',
            },
          }
        );
      }

      const cards = gsap.utils.toArray<HTMLElement>('.expertise-grid-card');
      if (cards.length > 0 && cardsRef.current) {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 24, scale: 0.98 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.55,
            stagger: 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: cardsRef.current,
              start: 'top 82%',
              toggleActions: 'play none none none',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const badgeText = language !== 'en' ? t('expertise.badge') : 'TECHNICAL EXPERTISE';
  const descriptionText =
    language !== 'en'
      ? t('expertise.subheading')
      : 'Core technologies I use to architect, ship, and scale production web applications and AI-powered systems.';

  const visibleCategories =
    activeFilter === 'all'
      ? BENTO_CATEGORIES
      : BENTO_CATEGORIES.filter((c) => c.id === activeFilter);

  return (
    <section
      id="expertise"
      ref={sectionRef}
      aria-labelledby="technical-expertise-heading"
      className="relative py-24 md:py-28 bg-[#faf8f6] dark:bg-[#07060a] text-slate-900 dark:text-[#f7efe9] transition-colors duration-300 overflow-hidden border-b border-slate-200/80 dark:border-white/10"
    >
      {/* Subtle atmospheric ambient glow */}
      <div
        aria-hidden="true"
        className="absolute top-1/4 left-1/4 -translate-x-1/2 w-[560px] h-[460px] bg-gradient-to-br from-primary-600/10 via-secondary-500/5 to-transparent dark:from-primary-500/10 dark:via-secondary-500/5 blur-[140px] pointer-events-none -z-10"
      />

      <div className="container mx-auto px-6 relative z-10">
        {/* Aurem-style Section Index Bar */}
        <div className="flex items-center gap-4 mb-10">
          <span className="section-index text-primary-500 shrink-0">(04)</span>
          <span className="section-index text-slate-500 dark:text-[#f7efe9]/64 shrink-0">
            {badgeText}
          </span>
          <span className="h-[1px] flex-1 bg-slate-200 dark:bg-white/12" />
          <span className="section-index text-slate-400 dark:text-[#f7efe9]/45 hidden sm:inline shrink-0">
            FULL-STACK &amp; AI
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* ================= LEFT COLUMN (STICKY) ================= */}
          <div
            ref={leftColRef}
            className="lg:col-span-5 lg:sticky lg:top-28 flex flex-col justify-between pt-1"
          >
            <div>
              <h2
                id="technical-expertise-heading"
                className="section-heading text-slate-900 dark:text-[#f7efe9] mb-5"
              >
                Technical Stack{" "}
                <span className="block">
                  Built for{" "}
                  <span className="font-editorial text-primary-500 dark:text-[#f4a28c]">
                    Scale.
                  </span>
                </span>
              </h2>

              <p className="text-base sm:text-lg text-slate-600 dark:text-[#f7efe9]/64 max-w-md leading-[1.65] mb-7">
                {descriptionText}
              </p>

              <div className="mb-10">
                <Link href="#projects">
                  <button className="h-[42px] px-6 ember-gradient-bg text-white font-semibold text-sm rounded-full hover:opacity-95 transition-all inline-flex items-center justify-center gap-2 group shadow-lg shadow-primary-500/25">
                    <span>{language !== 'en' ? t('hero.viewProjects') : 'View My Projects'}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform rtl-flip" />
                  </button>
                </Link>
              </div>
            </div>

            {/* Scannable Engineering Highlights */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-200 dark:border-slate-800">
              {QUICK_HIGHLIGHTS.map((item) => (
                <div key={item.label}>
                  <div className="text-base sm:text-lg font-bold text-primary-600 dark:text-primary-400 tracking-tight">
                    {item.value}
                  </div>
                  <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400 leading-snug mt-0.5">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ================= RIGHT COLUMN: FILTER + BENTO GRID ================= */}
          <div className="lg:col-span-7">
            {/* Interactive Category Filter */}
            <div
              role="group"
              aria-label="Filter technical expertise by category"
              className="flex flex-wrap items-center gap-2 mb-5"
            >
              <button
                type="button"
                aria-pressed={activeFilter === 'all'}
                onClick={() => setActiveFilter('all')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  activeFilter === 'all'
                    ? 'ember-gradient-bg text-white shadow-xs'
                    : 'bg-white dark:bg-white/[0.04] text-slate-600 dark:text-[#f7efe9]/75 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-white/12'
                }`}
              >
                All Stack
              </button>
              {BENTO_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  aria-pressed={activeFilter === cat.id}
                  onClick={() => setActiveFilter(cat.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                    activeFilter === cat.id
                      ? 'ember-gradient-bg text-white shadow-xs'
                      : 'bg-white dark:bg-white/[0.04] text-slate-600 dark:text-[#f7efe9]/75 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-white/12'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Asymmetric Bento Grid */}
            <div ref={cardsRef} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {visibleCategories.map((category) => (
                <BentoCard
                  key={category.id}
                  category={category}
                  isFiltered={activeFilter !== 'all'}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
