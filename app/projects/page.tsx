'use client';

import React, { useState, useEffect } from 'react';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { Search, ExternalLink, Github, FolderGit2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/context/language-context';

const DEFAULT_PROJECTS = [
  {
    id: '1',
    title: 'Metcoly — Consultation & Case Management',
    slug: 'metcoly',
    description:
      'Architected the full backend with SUPER_ADMIN, CONSULTANT, and CLIENT roles, JWT with refresh tokens, Stripe payment flows with webhooks & idempotency keys, Calendly scheduling, analytics, and audit logs.',
    impact: 'RBAC + Idempotent Stripe',
    category: 'Full-Stack SaaS',
    technologies: ['Node.js', 'Express', 'TypeScript', 'PostgreSQL', 'Prisma', 'Stripe'],
    images: ['https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop'],
    githubUrl: 'https://github.com/naimekattor/metcoly',
    liveUrl: 'https://metcoly.vercel.app/',
  },
  {
    id: '2',
    title: 'WorkForceFlow AI — Multi-Stage Approval SaaS',
    slug: 'workforceflow-ai',
    description:
      'Engineered an automated document lifecycle (Draft, Pending Review, Approved, Billed) with tax calculations, tokenized public approval links for external stakeholders, and responsive admin dashboards.',
    impact: 'Automated Approval Lifecycle',
    category: 'AI / SaaS',
    technologies: ['Next.js', 'TypeScript', 'PostgreSQL', 'Supabase', 'Tailwind CSS'],
    images: ['https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop'],
    githubUrl: 'https://github.com/naimekattor',
    liveUrl: 'https://workforceflowai.vercel.app/',
  },
  {
    id: '3',
    title: 'Digaxy Logistics — Real-Time AI Support',
    slug: 'digaxy-logistics',
    description:
      'Built bi-directional WebSocket channels for instant shipment updates, integrated LLM endpoints to parse user queries & summarize exception logs, and connected Google Maps APIs with retry logic.',
    impact: 'Real-Time WebSockets + LLM',
    category: 'Real-Time & AI',
    technologies: ['Next.js', 'TypeScript', 'Node.js', 'WebSockets', 'Google Maps API'],
    images: ['https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&auto=format&fit=crop'],
    githubUrl: 'https://github.com/naimekattor',
    liveUrl: 'https://digaxy.netlify.app/',
  },
];

export default function ProjectsPage() {
  const { t, language } = useLanguage();
  const [projects, setProjects] = useState<any[]>(DEFAULT_PROJECTS);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProjects() {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1'}/projects`);
        if (res.ok) {
          const json = await res.json();
          if (json.data && json.data.length > 0) {
            setProjects(json.data);
          }
        }
      } catch (err) {
        console.warn('Backend offline or unreachable, using default projects');
      } finally {
        setLoading(false);
      }
    }
    fetchProjects();
  }, []);

  const categories = ['All', ...Array.from(new Set(projects.map((p) => p.category || 'Web App')))];

  const filteredProjects = projects.filter((project) => {
    const matchesCategory =
      selectedCategory === 'All' || (project.category || 'Web App') === selectedCategory;
    const matchesSearch =
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (project.technologies &&
        project.technologies.some((t: string) =>
          t.toLowerCase().includes(searchQuery.toLowerCase())
        ));
    return matchesCategory && matchesSearch;
  });

  return (
    <main className="min-h-screen bg-[#faf8f6] dark:bg-[#07060a] text-slate-900 dark:text-[#f7efe9] flex flex-col transition-colors duration-300">
      <Navbar />

      {/* Hero Header */}
      <section className="pt-36 pb-16 bg-[#faf8f6] dark:bg-[#07060a] border-b border-slate-200/80 dark:border-white/10">
        <div className="container mx-auto px-6">
          <div className="flex items-center gap-4 mb-8">
            <span className="section-index text-primary-500 shrink-0">(01)</span>
            <span className="section-index text-slate-500 dark:text-[#f7efe9]/64 shrink-0">
              {t('projectsPage.badge')}
            </span>
            <span className="h-[1px] flex-1 bg-slate-200 dark:bg-white/12" />
            <span className="section-index text-slate-400 dark:text-[#f7efe9]/45 hidden sm:inline shrink-0">
              2023 — 2026
            </span>
          </div>

          <div className="max-w-4xl">
            <h1 className="font-display text-[clamp(2.6rem,5.2vw,5rem)] font-[650] tracking-[-0.045em] text-slate-900 dark:text-[#f7efe9] leading-[0.95] mb-5">
              {language !== 'en' ? (
                t('projectsPage.title')
              ) : (
                <>
                  Selected{' '}
                  <span className="font-editorial text-primary-500 dark:text-[#f4a28c]">
                    Projects.
                  </span>
                </>
              )}
            </h1>
            <p className="text-base sm:text-lg md:text-[19px] font-normal text-slate-600 dark:text-[#f7efe9]/64 leading-[1.65] max-w-2xl">
              {t('projectsPage.subheading')}
            </p>
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="py-6 bg-[#faf8f6]/85 dark:bg-[#07060a]/85 border-b border-slate-200/80 dark:border-white/10 sticky top-[73px] z-30 backdrop-blur-xl">
        <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`h-[40px] px-4 rounded-full text-xs font-semibold transition-all whitespace-nowrap inline-flex items-center justify-center ${
                  selectedCategory === cat
                    ? 'ember-gradient-bg text-white shadow-sm'
                    : 'bg-white dark:bg-white/[0.04] text-slate-600 dark:text-[#f7efe9]/75 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-white/12'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Bar */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder={t('projectsPage.searchPlaceholder')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-[40px] bg-white dark:bg-[#110d12] border border-slate-200 dark:border-white/12 rounded-[6px] pl-10 pr-4 text-xs text-slate-900 dark:text-[#f7efe9] placeholder:text-slate-400 dark:placeholder:text-[#f7efe9]/40 focus:outline-none focus:border-primary-500 transition-colors shadow-2xs"
            />
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16 flex-1 bg-[#faf8f6] dark:bg-[#07060a] border-b border-slate-200/80 dark:border-white/10">
        <div className="container mx-auto px-6">
          {filteredProjects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProjects.map((project, idx) => (
                <motion.div
                  key={project.id || idx}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="bg-white dark:bg-[#110d12] rounded-[16px] border border-slate-200 dark:border-white/12 hover:border-primary-500/45 shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between overflow-hidden group"
                >
                  <div>
                    {/* Clean Image Header (no overlay tags) */}
                    <div className="h-52 w-full bg-slate-100 dark:bg-white/[0.04] relative overflow-hidden border-b border-slate-200/70 dark:border-white/10">
                      {project.images && project.images[0] ? (
                        <>
                          <img
                            src={project.images[0]}
                            alt={project.title}
                            className="w-full h-full object-cover grayscale contrast-110 brightness-[0.82] group-hover:grayscale-0 group-hover:brightness-100 group-hover:scale-105 transition-all duration-500"
                          />
                          <div
                            aria-hidden="true"
                            className="absolute inset-0 bg-gradient-to-br from-[#c8102e]/30 via-transparent to-[#07060a]/60 group-hover:opacity-0 transition-opacity duration-500 pointer-events-none"
                          />
                        </>
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary-50 to-slate-200 dark:from-[#1a0d12] dark:to-[#07060a] text-primary-600 dark:text-primary-400 font-display font-semibold text-lg">
                          {project.title}
                        </div>
                      )}
                    </div>

                    <div className="p-6 sm:p-7">
                      <div className="flex items-center justify-between gap-2 mb-2.5">
                        <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-primary-600 dark:text-primary-400">
                          {project.category || 'Web App'}
                        </span>
                        <span className="font-mono text-[11px] font-semibold text-slate-400 dark:text-[#f7efe9]/35">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                      </div>

                      <h3 className="font-display text-2xl font-[600] tracking-[-0.03em] leading-[1.12] text-slate-900 dark:text-[#f7efe9] mb-2.5 group-hover:text-primary-500 dark:group-hover:text-[#ff7447] transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-slate-600 dark:text-[#f7efe9]/65 text-sm leading-[1.6] mb-4 line-clamp-3">
                        {project.description}
                      </p>

                      {project.impact && (
                        <div className="mb-5 px-3 py-2 rounded-[8px] bg-primary-50/70 dark:bg-white/[0.03] border border-primary-100 dark:border-white/10 text-xs font-medium text-slate-800 dark:text-[#f4a28c] flex items-center gap-2">
                          <span className="text-primary-500 text-[10px]">✦</span>
                          <span className="truncate">{project.impact}</span>
                        </div>
                      )}

                      {/* Tech stack */}
                      {project.technologies && project.technologies.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {project.technologies.map((tech: string, tIdx: number) => (
                            <span
                              key={tIdx}
                              className="px-2.5 py-1 bg-slate-100 dark:bg-white/[0.04] border border-slate-200/80 dark:border-white/10 text-slate-600 dark:text-[#f7efe9]/75 text-[11px] font-medium rounded-full"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Actions Footer */}
                  <div className="px-6 sm:px-7 py-4 border-t border-slate-100 dark:border-white/10 flex items-center justify-between">
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-primary-600 dark:text-[#ff7447] hover:text-primary-700 dark:hover:text-[#f4a28c] transition-colors"
                      >
                        {t('projectsPage.liveDemo')} <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    ) : (
                      <span className="text-xs text-slate-400 font-medium">{t('projectsPage.internalProject')}</span>
                    )}

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-9 h-9 rounded-full border border-slate-200 dark:border-white/12 flex items-center justify-center text-slate-500 dark:text-[#f7efe9]/65 hover:text-slate-900 dark:hover:text-white hover:border-primary-500/50 transition-all"
                        title="View Source Code"
                      >
                        <Github className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-white dark:bg-[#110d12] rounded-[12px] border border-slate-200 dark:border-white/12">
              <FolderGit2 className="w-12 h-12 text-slate-300 dark:text-[#f7efe9]/25 mx-auto mb-3" />
              <h3 className="text-lg font-semibold tracking-[-0.015em] text-slate-800 dark:text-[#f7efe9] mb-1">{t('projectsPage.noProjectsTitle')}</h3>
              <p className="text-xs text-slate-500 dark:text-[#f7efe9]/55">{t('projectsPage.noProjectsSub')}</p>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}
