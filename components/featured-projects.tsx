"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Github, Sparkles } from "lucide-react";
import Link from "next/link";
import { useLanguage } from "../context/language-context";

const INITIAL_PROJECTS = [
  {
    title: "Metcoly",
    category: "Full-Stack SaaS",
    year: "2025",
    description:
      "Consultation & case management platform with SUPER_ADMIN, CONSULTANT & CLIENT roles, JWT refresh tokens, Stripe webhooks with idempotency keys, Calendly scheduling, and audit logs.",
    impact:
      "Normalized Prisma/PostgreSQL schemas with composite indexes and idempotent Stripe payments.",
    technologies: ["Node.js", "Express", "TypeScript", "PostgreSQL", "Prisma", "Stripe"],
    images: [
      "/images/projects/dexa-tech-1.jpg",
      "/images/projects/dexa-tech-2.jpg",
    ],
    liveUrl: "https://metcoly.vercel.app/",
    githubUrl: "https://github.com/naimekattor/metcoly",
    featured: true,
  },
  {
    title: "WorkForceFlow AI",
    category: "Multi-Stage Approval SaaS",
    year: "2025",
    description:
      "Engineered an automated document lifecycle (Draft, Pending Review, Approved, Billed) with tax calculations, tokenized public approval links, and optimistic REST dashboards.",
    impact:
      "External stakeholders review and approve agreements via tokenized links without an account.",
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Supabase", "Tailwind CSS"],
    images: [
      "/images/projects/contra-materia-1.jpg",
      "/images/projects/contra-materia-2.jpg",
    ],
    liveUrl: "https://workforceflowai.vercel.app/",
    githubUrl: "https://github.com/naimekattor",
    featured: true,
  },
  {
    title: "Digaxy Logistics",
    category: "Real-Time AI Platform",
    year: "2025",
    description:
      "Real-time logistics & AI support platform with bi-directional WebSocket shipment updates, LLM exception log summarization, and Google Maps API integration with retry logic.",
    impact:
      "Instant bi-directional WebSocket tracking paired with automated LLM support workflows.",
    technologies: ["Next.js", "TypeScript", "Node.js", "WebSockets", "Google Maps API"],
    images: [
      "/images/projects/mana-hotels-1.jpg",
      "/images/projects/mana-hotels-2.jpg",
    ],
    liveUrl: "https://digaxy.netlify.app/",
    githubUrl: "https://github.com/naimekattor",
    featured: true,
  },
  {
    title: "Islamic Knowledge Center",
    category: "Web Platform",
    year: "2024",
    description:
      "Engineered a high-performance verification platform featuring authentic texts and search indexing.",
    impact:
      "100% verified scholarly texts with sub-second retrieval times for 50k+ active users.",
    technologies: ["Next.js", "Supabase", "PostgreSQL", "Tailwind CSS"],
    images: [
      "/hokpath.png",
      "/images/projects/islamic-center-2.jpg",
    ],
    liveUrl: "https://hokpath.com",
    githubUrl: "#",
    featured: true,
  },
];

function StackingProjectCard({
  project,
  index,
  total,
}: {
  project: any;
  index: number;
  total: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const techList = project.technologies || project.tech || [];
  const primaryImg =
    (project.images && project.images[0]) ||
    project.image ||
    "/images/projects/dexa-tech-1.jpg";
  const liveLink = project.liveUrl || "#";
  const githubLink = project.githubUrl || "#";
  const indexLabel = `${String(index + 1).padStart(2, "0")} / ${String(total).padStart(
    2,
    "0"
  )}`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <div
      ref={cardRef}
      onMouseEnter={(e) => {
        handleMouseMove(e);
        setHovered(true);
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setHovered(false)}
      style={{ top: `${88 + index * 18}px` }}
      className="sticky group relative w-full min-h-[460px] md:min-h-[540px] rounded-[24px] md:rounded-[28px] overflow-hidden bg-[#110d12] border border-slate-200/40 dark:border-white/12 shadow-2xl flex flex-col justify-between p-6 sm:p-8 md:p-10"
    >
      {/* Layer 1: Base Duotone Crimson-Ember Image */}
      <img
        src={primaryImg}
        alt={project.title}
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover grayscale contrast-110 brightness-[0.72] transition-transform duration-700 ease-out group-hover:scale-[1.02]"
      />

      {/* Crimson-Ember Duotone Wash over Base Image */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-br from-[#c8102e]/55 via-[#5c0b16]/45 to-[#07060a]/85 mix-blend-multiply pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[#ff5a2a]/12 mix-blend-color pointer-events-none"
      />

      {/* Layer 2: Circular Cursor Color-Reveal Lens (shows original full-color image inside circle) */}
      <img
        src={primaryImg}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover pointer-events-none transition-[clip-path,opacity] duration-300 ease-out"
        style={{
          opacity: hovered ? 1 : 0,
          clipPath: hovered
            ? "circle(165px at var(--mx, 50%) var(--my, 50%))"
            : "circle(0px at var(--mx, 50%) var(--my, 50%))",
        }}
      />

      {/* Subtle Lens Ring Highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute w-[330px] h-[330px] rounded-full border border-white/25 shadow-[0_0_40px_rgba(255,255,255,0.08)] -translate-x-1/2 -translate-y-1/2 transition-opacity duration-200"
        style={{
          left: "var(--mx, 50%)",
          top: "var(--my, 50%)",
          opacity: hovered ? 1 : 0,
        }}
      />

      {/* Bottom Readability Scrim */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#07060a]/95 via-[#07060a]/35 to-transparent pointer-events-none"
      />

      {/* Top Row: Index + Category + Quick Links */}
      <div className="relative z-10 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 flex-wrap">
          <span className="px-3 py-1 rounded-full bg-black/55 backdrop-blur-md border border-white/15 text-primary-400 font-mono text-[11px] font-semibold tracking-wider">
            {indexLabel}
          </span>
          {project.category && (
            <span className="px-3.5 py-1 rounded-full bg-black/45 backdrop-blur-md border border-white/15 text-[#f7efe9]/90 text-[11px] font-semibold uppercase tracking-wider">
              {project.category}
            </span>
          )}
          {project.year && (
            <span className="hidden sm:inline-block px-3 py-1 rounded-full ember-gradient-bg text-white text-[11px] font-semibold tracking-wider">
              {project.year}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {githubLink && githubLink !== "#" && (
            <a
              href={githubLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-black/50 hover:bg-black/80 backdrop-blur-md border border-white/20 flex items-center justify-center text-white transition-all hover:scale-105"
              title="View Source Code"
              aria-label={`${project.title} source code`}
            >
              <Github className="w-4 h-4" />
            </a>
          )}
          {liveLink && liveLink !== "#" && (
            <a
              href={liveLink}
              target="_blank"
              rel="noopener noreferrer"
              className="h-10 px-4 rounded-full ember-gradient-bg text-white text-xs font-semibold uppercase tracking-wider inline-flex items-center gap-1.5 shadow-lg shadow-primary-500/25 hover:opacity-95 transition-all"
            >
              <span>Live</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </div>

      {/* Bottom Row: Title + Description + Glassmorphic Impact Box */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mt-16">
        <div className="lg:col-span-8">
          <h3 className="font-display text-[clamp(2rem,4.4vw,4rem)] font-[600] tracking-[-0.045em] leading-[0.98] text-[#f7efe9] mb-3">
            {project.title}
          </h3>
          <p className="text-sm sm:text-base text-[#f7efe9]/78 max-w-2xl leading-[1.6] mb-5">
            {project.description}
          </p>
          <div className="flex flex-wrap gap-2">
            {techList.slice(0, 6).map((tech: string) => (
              <span
                key={tech}
                className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-[11px] font-medium text-[#f7efe9]/90"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {project.impact && (
          <div className="lg:col-span-4">
            <div className="p-4 sm:p-5 rounded-[14px] bg-black/50 backdrop-blur-xl border border-white/15">
              <div className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-primary-400 mb-1.5">
                <Sparkles className="w-3 h-3" /> Key Outcome
              </div>
              <p className="text-xs sm:text-sm font-medium text-[#f7efe9] leading-snug">
                {project.impact}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function FeaturedProjects() {
  const { t, language } = useLanguage();
  const [projects, setProjects] = useState<any[]>(INITIAL_PROJECTS);

  useEffect(() => {
    async function loadProjects() {
      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api/v1"}/projects`
        );
        if (res.ok) {
          const json = await res.json();
          if (json.data && json.data.length > 0) {
            const backendProjects = json.data.map((p: any) => ({
              ...p,
              images:
                p.images && p.images.length > 0
                  ? p.images
                  : [p.image || "/hokpath.png"],
            }));
            setProjects(backendProjects.slice(0, 4));
          }
        }
      } catch {
        console.warn("Backend offline or unreachable, using default projects");
      }
    }
    loadProjects();
  }, []);

  return (
    <section
      id="projects"
      className="relative py-24 md:py-28 bg-[#faf8f6] dark:bg-[#07060a] text-slate-900 dark:text-[#f7efe9] transition-colors duration-300 border-b border-slate-200/80 dark:border-white/10"
    >
      <div className="container mx-auto px-6">
        {/* Aurem-style Section Index Bar & Editorial Heading */}
        <div className="mb-14">
          <div className="flex items-center gap-4 mb-6">
            <span className="section-index text-primary-500 shrink-0">(01)</span>
            <span className="section-index text-slate-500 dark:text-[#f7efe9]/64 shrink-0">
              {language !== "en" ? t("projectsPage.badge") : "SELECTED WORK"}
            </span>
            <span className="h-[1px] flex-1 bg-slate-200 dark:bg-white/12" />
            <span className="section-index text-slate-400 dark:text-[#f7efe9]/45 hidden sm:inline shrink-0">
              2023 — 2026
            </span>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <h2 className="section-heading text-slate-900 dark:text-[#f7efe9]">
              Selected{" "}
              <span className="font-editorial text-primary-500 dark:text-[#f4a28c]">
                Work.
              </span>
            </h2>
            <p className="text-base sm:text-lg text-slate-600 dark:text-[#f7efe9]/64 max-w-md leading-[1.65]">
              Production SaaS platforms, multi-role backends, and real-time AI systems shipped end to end.
            </p>
          </div>
        </div>

        {/* Sticky Stacking Case-Study Cards */}
        <div className="space-y-8">
          {projects.map((project, i) => (
            <StackingProjectCard
              key={project.id || project.slug || i}
              project={project}
              index={i}
              total={projects.length}
            />
          ))}
        </div>

        {/* Bottom CTA to All Projects */}
        <div className="mt-12 flex justify-center">
          <Link
            href="/projects"
            className="h-[46px] px-7 rounded-full bg-white dark:bg-white/[0.04] border border-slate-200 dark:border-white/15 hover:border-primary-500/50 text-slate-900 dark:text-[#f7efe9] text-sm font-semibold inline-flex items-center gap-2 transition-all shadow-sm"
          >
            <span>Explore All Projects</span>
            <ArrowUpRight className="w-4 h-4 text-primary-500" />
          </Link>
        </div>
      </div>
    </section>
  );
}
