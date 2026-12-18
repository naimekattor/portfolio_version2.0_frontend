'use client';

import React, { useState, useEffect } from 'react';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import TechnicalExpertise from '@/components/technical-expertise';
import { User, Briefcase, Download, ArrowRight, GraduationCap } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';

const DEFAULT_EXPERIENCES = [
  {
    id: '1',
    company: 'Join Venture AI · Dhaka, Bangladesh',
    position: 'Full-Stack / Backend Developer',
    duration: 'July 2025 — Present',
    description:
      'Own full-stack web applications and SaaS platforms from requirements to production using Next.js, React, Node.js, TypeScript, and PostgreSQL.',
    responsibilities: [
      'Develop secure REST APIs with RBAC and JWT/refresh token sessions protecting multi-role admin and operational endpoints',
      'Integrate payment webhooks, transactional email, and external APIs using asynchronous background workers and scheduled tasks',
      'Design normalized relational schemas and migration scripts keeping data consistent as products evolve',
      'Collaborate in daily technical meetings with international clients and deploy to Linux VPS and Nginx environments',
    ],
  },
  {
    id: '2',
    company: 'Freelancer.com',
    position: 'Freelance Full-Stack Developer',
    duration: 'Remote',
    description:
      'Delivered end-to-end website development, hotel reservation, and UI/modal redesign projects for international remote clients.',
    responsibilities: [
      'Shipped production responsive web interfaces and booking flows tailored to client requirements',
      'Earned a 5/5 client rating and positive testimonial for quality and delivery speed',
    ],
  },
];

export default function AboutPage() {
  const [experiences, setExperiences] = useState<any[]>(DEFAULT_EXPERIENCES);

  useEffect(() => {
    async function fetchExperiences() {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1'}/experiences`);
        if (res.ok) {
          const json = await res.json();
          if (json.data && json.data.length > 0) {
            setExperiences(json.data);
          }
        }
      } catch (err) {
        console.warn('Backend offline or unreachable, using default experiences');
      }
    }
    fetchExperiences();
  }, []);

  return (
    <main className="min-h-screen bg-[#faf8f6] dark:bg-[#07060a] text-slate-900 dark:text-[#f7efe9] flex flex-col transition-colors duration-300">
      <Navbar />

      {/* Hero Header */}
      <section className="pt-36 pb-20 bg-[#faf8f6] dark:bg-[#07060a] border-b border-slate-200/80 dark:border-white/10">
        <div className="container mx-auto px-6">
          <div className="flex items-center gap-4 mb-8">
            <span className="section-index text-primary-500 shrink-0">(01)</span>
            <span className="section-index text-slate-500 dark:text-[#f7efe9]/64 shrink-0">
              ABOUT NAIM
            </span>
            <span className="h-[1px] flex-1 bg-slate-200 dark:bg-white/12" />
            <span className="section-index text-slate-400 dark:text-[#f7efe9]/45 hidden sm:inline shrink-0">
              FULL-STACK &amp; AI ENGINEER
            </span>
          </div>

          <div className="max-w-5xl">
            <h1 className="font-display text-[clamp(2.6rem,5.2vw,5rem)] font-[650] tracking-[-0.045em] text-slate-900 dark:text-[#f7efe9] leading-[0.95] mb-6">
              Engineering Scalable Systems with a{' '}
              <span className="font-editorial text-primary-500 dark:text-[#f4a28c]">
                Product-Level Mindset.
              </span>
            </h1>

            <p className="text-base sm:text-lg md:text-[19px] font-normal text-slate-600 dark:text-[#f7efe9]/64 leading-[1.65] max-w-3xl mb-8">
              I am a Full Stack &amp; AI Engineer who ships production web applications end to end with React, Next.js, Node.js, TypeScript, and PostgreSQL — backed by secure REST APIs, RBAC, Stripe integrations, and AI/LLM workflows.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="https://drive.google.com/file/d/1wlKh0G_yN_v7uOFnVjonwCqk9_ROxuPB/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="h-[42px] px-6 ember-gradient-bg hover:opacity-95 text-white font-semibold rounded-full transition-all inline-flex items-center justify-center gap-2 shadow-lg shadow-primary-500/25"
              >
                <Download className="w-4 h-4" /> Download Resume
              </a>
              <Link
                href="/contact"
                className="h-[42px] px-6 bg-white dark:bg-white/[0.04] hover:bg-slate-100 dark:hover:bg-white/[0.08] text-slate-800 dark:text-[#f7efe9] font-semibold rounded-full border border-slate-200 dark:border-white/14 transition-all inline-flex items-center justify-center gap-2"
              >
                Let&rsquo;s Work Together <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy & Story */}
      <section className="py-20 bg-slate-100/50 dark:bg-[#0b070a] border-b border-slate-200/80 dark:border-white/10">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <h2 className="font-display text-[clamp(2rem,3.6vw,3.4rem)] font-[600] tracking-[-0.04em] text-slate-900 dark:text-[#f7efe9] leading-[1.02]">
                Bridging Technical Complexity &amp;{' '}
                <span className="font-editorial text-primary-500 dark:text-[#f4a28c]">
                  Real Business Value.
                </span>
              </h2>
              <p className="text-slate-600 dark:text-[#f7efe9]/64 leading-[1.65] text-base">
                I don&rsquo;t just write code to meet specifications — I evaluate architectural trade-offs, scalability bottlenecks, and user experience outcomes.
              </p>
              <p className="text-slate-600 dark:text-[#f7efe9]/64 leading-[1.65] text-base">
                Whether it&rsquo;s building sub-100ms APIs, optimizing frontend bundle sizes, or deploying AI-powered workflow automation, I focus on shipping production-ready systems that last.
              </p>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <div className="bg-white dark:bg-[#110d12] p-6 rounded-[12px] border border-slate-200 dark:border-white/12 shadow-2xs">
                <div className="font-display text-3xl font-bold tracking-[-0.03em] text-primary-500 dark:text-primary-400 mb-1">Full-Stack</div>
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-[#f7efe9]/55">End-to-End Ownership</div>
              </div>
              <div className="bg-white dark:bg-[#110d12] p-6 rounded-[12px] border border-slate-200 dark:border-white/12 shadow-2xs">
                <div className="font-display text-3xl font-bold tracking-[-0.03em] text-primary-500 dark:text-[#f4a28c] mb-1">5 / 5</div>
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-[#f7efe9]/55">Client Rating</div>
              </div>
              <div className="bg-white dark:bg-[#110d12] p-6 rounded-[12px] border border-slate-200 dark:border-white/12 shadow-2xs">
                <div className="font-display text-3xl font-bold tracking-[-0.03em] text-primary-500 dark:text-primary-400 mb-1">SaaS &amp; AI</div>
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-[#f7efe9]/55">Production Platforms</div>
              </div>
              <div className="bg-white dark:bg-[#110d12] p-6 rounded-[12px] border border-slate-200 dark:border-white/12 shadow-2xs">
                <div className="font-display text-3xl font-bold tracking-[-0.03em] text-primary-500 dark:text-[#f4a28c] mb-1">RBAC</div>
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-[#f7efe9]/55">Security &amp; Stripe Focus</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Timeline */}
      <section className="py-20 bg-[#faf8f6] dark:bg-[#07060a] border-b border-slate-200/80 dark:border-white/10">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="mb-12">
            <div className="flex items-center gap-4 mb-6">
              <span className="section-index text-primary-500 shrink-0">(02)</span>
              <span className="section-index text-slate-500 dark:text-[#f7efe9]/64 shrink-0">
                WORK EXPERIENCE
              </span>
              <span className="h-[1px] flex-1 bg-slate-200 dark:bg-white/12" />
            </div>
            <h2 className="section-heading text-slate-900 dark:text-[#f7efe9]">
              Career{' '}
              <span className="font-editorial text-primary-500 dark:text-[#f4a28c]">
                Trajectory.
              </span>
            </h2>
          </div>

          <div className="relative pl-10 sm:pl-14">
            {/* Single Continuous Timeline Track: starts exactly at Circle 1 (top-8) and ends at bottom of last card (bottom-2) */}
            <div
              aria-hidden="true"
              className="absolute left-3 sm:left-5 top-8 bottom-2 w-[2px] -translate-x-1/2 bg-slate-200 dark:bg-white/12 rounded-full"
            >
              {/* One Continuous Glowing Circle Orb: Circle 1 -> Circle 2 -> Bottom */}
              <motion.div
                initial={{ top: '0%', opacity: 0 }}
                animate={{ top: ['0%', '100%'], opacity: [0, 1, 1, 0] }}
                transition={{
                  duration: 6.5,
                  repeat: Infinity,
                  ease: 'linear',
                  times: [0, 0.06, 0.94, 1],
                }}
                className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center pointer-events-none z-20 motion-reduce:hidden"
              >
                <span className="w-[2px] h-16 bg-gradient-to-t from-[#ff5a2a] via-[#ff5a2a]/60 to-transparent" />
                <span className="relative flex items-center justify-center">
                  <span className="absolute w-8 h-8 rounded-full bg-[#ff5a2a]/45 blur-md" />
                  <span className="w-3 h-3 rounded-full bg-[#ff7447] ring-4 ring-[#ff5a2a]/35 shadow-[0_0_26px_8px_rgba(255,90,42,1)]" />
                </span>
              </motion.div>
            </div>

            <div className="space-y-8">
              {experiences.map((exp, idx) => (
                <motion.div
                  key={exp.id || idx}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5, delay: idx * 0.15, ease: 'easeOut' }}
                  className="relative"
                >
                  {/* Timeline Node Dot */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-10 sm:-left-14 top-8 ml-3 sm:ml-5 -translate-x-1/2 w-4 h-4 rounded-full bg-[#faf8f6] dark:bg-[#07060a] border-2 border-primary-500 flex items-center justify-center shadow-[0_0_12px_rgba(255,90,42,0.55)] z-10"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-primary-500 animate-pulse" />
                  </span>

                  <div className="p-7 sm:p-8 rounded-[12px] bg-white dark:bg-[#110d12] border border-slate-200/80 dark:border-white/12 hover:border-primary-500/40 transition-colors shadow-2xs">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                      <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-slate-900 dark:text-[#f7efe9]">{exp.position}</h3>
                      <span className="px-3 py-1 bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/12 rounded-full text-xs font-medium text-slate-500 dark:text-[#f7efe9]/65 w-fit">
                        {exp.duration || `${exp.startDate} - ${exp.endDate}`}
                      </span>
                    </div>
                    <div className="text-sm font-semibold text-primary-600 dark:text-primary-400 mb-4">{exp.company}</div>
                    <p className="text-slate-600 dark:text-[#f7efe9]/72 text-sm leading-[1.65] mb-4">{exp.description}</p>

                    {exp.responsibilities && exp.responsibilities.length > 0 && (
                      <ul className="space-y-2">
                        {exp.responsibilities.map((r: string, rIdx: number) => (
                          <li key={rIdx} className="text-xs text-slate-600 dark:text-[#f7efe9]/60 flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-primary-500 mt-1.5 shrink-0" />
                            {r}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div className="mt-14 pt-12 border-t border-slate-200/80 dark:border-white/10">
            <div className="flex items-center gap-4 mb-6">
              <span className="section-index text-primary-500 shrink-0">(03)</span>
              <span className="section-index text-slate-500 dark:text-[#f7efe9]/64 shrink-0 inline-flex items-center gap-1.5">
                <GraduationCap className="w-3.5 h-3.5" /> EDUCATION
              </span>
              <span className="h-[1px] flex-1 bg-slate-200 dark:bg-white/12" />
            </div>
            <div className="p-6 sm:p-8 rounded-[12px] bg-white dark:bg-[#110d12] border border-slate-200/80 dark:border-white/12 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-[#f7efe9]">
                  Bachelor of Science in Mathematics
                </h3>
                <p className="text-sm font-medium text-primary-600 dark:text-primary-400 mt-1">
                  Government Titumir College, Dhaka, Bangladesh
                </p>
              </div>
              <span className="px-3.5 py-1 bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/12 rounded-full text-xs font-medium text-slate-500 dark:text-[#f7efe9]/65 w-fit">
                2023
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Expertise Component */}
      <TechnicalExpertise />

      <Footer />
    </main>
  );
}
