"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Download, Star, Sparkles } from "lucide-react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import Link from "next/link";
import { useLanguage } from "../context/language-context";

const DEFAULT_HERO = {
  badgeText: "Available for Full-Stack & AI Roles · Dhaka / Remote",
  badgeDotPulse: true,
  titleLine1: "Full-Stack & AI",
  titleHighlight: "Engineer building",
  titleLine2: "systems that",
  titleItalic: "scale.",
  description:
    "I ship production web applications end to end with React, Next.js, Node.js, TypeScript, and PostgreSQL — backed by secure RBAC, Stripe integrations, and AI/LLM workflows.",
  primaryCtaText: "View Selected Work",
  primaryCtaLink: "#projects",
  secondaryCtaText: "Download Resume",
  secondaryCtaLink:
    "https://drive.google.com/file/d/1wlKh0G_yN_v7uOFnVjonwCqk9_ROxuPB/view?usp=sharing",
};

const SHIPPED_PLATFORMS = [
  { name: "Metcoly", tag: "RBAC + Stripe SaaS", href: "https://metcoly.vercel.app/" },
  { name: "WorkForceFlow AI", tag: "Approval Lifecycle", href: "https://workforceflowai.vercel.app/" },
  { name: "Digaxy Logistics", tag: "WebSockets + LLM", href: "https://digaxy.netlify.app/" },
];


export function Hero() {
  const [hero, setHero] = useState(DEFAULT_HERO);
  const { t, language } = useLanguage();
  const heroRef = useRef<HTMLElement>(null);

  // Smooth spring-damped cursor parallax for ambient smoke layers
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smokeX1 = useSpring(mouseX, { stiffness: 32, damping: 26, mass: 1.5 });
  const smokeY1 = useSpring(mouseY, { stiffness: 32, damping: 26, mass: 1.5 });
  const smokeX2 = useSpring(mouseX, { stiffness: 22, damping: 30, mass: 2 });
  const smokeY2 = useSpring(mouseY, { stiffness: 22, damping: 30, mass: 2 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = heroRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    mouseX.set(nx * 85);
    mouseY.set(ny * 60);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  useEffect(() => {
    async function fetchHeroSettings() {
      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api/v1"}/site-settings`
        );
        if (res.ok) {
          const json = await res.json();
          if (json.data?.hero_section) {
            setHero((prev) => ({ ...prev, ...json.data.hero_section }));
          }
        }
      } catch {
        console.warn("Backend offline or unreachable, using default hero settings");
      }
    }
    fetchHeroSettings();
  }, []);

  const badgeText = language !== "en" ? t("hero.badge") : hero.badgeText;
  const descriptionText =
    language !== "en" ? t("hero.subheading") : hero.description;
  const primaryCta =
    language !== "en" ? t("hero.viewProjects") : hero.primaryCtaText;

  return (
    <section
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-screen flex items-center pt-28 pb-16 md:pt-32 md:pb-20 overflow-hidden bg-[#faf8f6] dark:bg-[#07060a] text-slate-900 dark:text-[#f7efe9] transition-colors duration-300 border-b border-slate-200/80 dark:border-white/10"
    >
      {/* 2-Layer Aurem Smoke: Lower Animated Crimson-Obsidian Gradient + Upper Transparent Smoke Veil */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* LOWER LAYER: Smooth-Drifting Dark Crimson & Obsidian Gradient */}
        <motion.div
          style={{ x: smokeX2, y: smokeY2 }}
          className="absolute -inset-32"
        >
          <motion.div
            animate={{
              x: ["-8%", "8%", "-8%"],
              y: ["-4%", "5%", "-4%"],
              scale: [1, 1.1, 1],
            }}
            transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
            className="w-full h-full opacity-70 dark:opacity-100 motion-reduce:animate-none"
            style={{
              background:
                "radial-gradient(ellipse 55% 50% at 32% 48%, rgba(92, 9, 24, 0.42) 0%, transparent 70%), radial-gradient(ellipse 50% 55% at 75% 38%, rgba(125, 10, 29, 0.36) 0%, rgba(42, 4, 10, 0.25) 45%, transparent 75%), radial-gradient(ellipse 45% 40% at 55% 75%, rgba(163, 28, 18, 0.18) 0%, transparent 70%)",
            }}
          />
        </motion.div>

        {/* UPPER LAYER: Semi-Transparent Fractal Smoke Veil + Dust Motes */}
        <motion.div
          className="hidden dark:block absolute -inset-24 mix-blend-screen opacity-[0.22]"
          style={{
            x: smokeX1,
            y: smokeY1,
            maskImage:
              "radial-gradient(ellipse 85% 80% at 55% 48%, black 30%, transparent 88%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 85% 80% at 55% 48%, black 30%, transparent 88%)",
          }}
        >
          <motion.svg
            viewBox="0 0 1200 700"
            preserveAspectRatio="xMidYMid slice"
            className="w-full h-full motion-reduce:animate-none"
            animate={{
              x: ["4%", "-4%", "4%"],
              y: ["2%", "-3%", "2%"],
              scale: [1.04, 1, 1.04],
            }}
            transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
          >
            <defs>
              <filter id="aurem-smoke-veil">
                <feTurbulence
                  type="fractalNoise"
                  baseFrequency="0.0075 0.011"
                  numOctaves="5"
                  seed="8"
                />
                <feColorMatrix
                  type="matrix"
                  values="1.4 0 0 0 -0.25  0.6 0 0 0 -0.18  0.5 0 0 0 -0.18  0 0 0 1.2 -0.15"
                />
              </filter>
            </defs>
            <rect width="1200" height="700" filter="url(#aurem-smoke-veil)" />
          </motion.svg>
        </motion.div>

        {/* Subtle Floating Dust Motes */}
        <motion.div
          style={{ x: smokeX1, y: smokeY1 }}
          className="hidden dark:block absolute inset-0 opacity-40"
        >
          {[
            { top: "18%", left: "22%", size: 2 },
            { top: "34%", left: "44%", size: 1.5 },
            { top: "26%", left: "68%", size: 2 },
            { top: "58%", left: "16%", size: 1.5 },
            { top: "66%", left: "52%", size: 2 },
            { top: "48%", left: "82%", size: 1.5 },
            { top: "76%", left: "34%", size: 2 },
            { top: "14%", left: "86%", size: 1.5 },
          ].map((mote, i) => (
            <span
              key={i}
              className="absolute rounded-full bg-[#f4a28c]"
              style={{
                top: mote.top,
                left: mote.left,
                width: `${mote.size}px`,
                height: `${mote.size}px`,
                boxShadow: "0 0 6px rgba(255, 90, 42, 0.6)",
              }}
            />
          ))}
        </motion.div>

        {/* Subtle hairline architectural grid */}
        <div
          className="absolute inset-0 opacity-[0.04] dark:opacity-[0.05]"
          style={{
            backgroundImage:
              "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />
        {/* Ambient Left-to-Right Moving NAIM Watermark */}
        <div className="hidden lg:block absolute -bottom-6 left-0 right-0 overflow-hidden select-none">
          <motion.div
            animate={{ x: ["-50%", "0%"] }}
            transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
            className="flex w-max whitespace-nowrap font-display font-extrabold text-[170px] leading-none tracking-tighter text-slate-900/[0.03] dark:text-white/[0.028] motion-reduce:animate-none"
          >
            <span className="pr-24">NAIM — FULL-STACK &amp; AI — NAIM — FULL-STACK &amp; AI —</span>
            <span className="pr-24" aria-hidden="true">NAIM — FULL-STACK &amp; AI — NAIM — FULL-STACK &amp; AI —</span>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* ================= LEFT COLUMN: EDITORIAL HERO ================= */}
          <div className="lg:col-span-7">
            {badgeText && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/80 dark:bg-white/[0.04] border border-slate-200 dark:border-white/12 text-slate-700 dark:text-[#f7efe9]/85 text-[12px] font-medium tracking-wide mb-7 backdrop-blur-md"
              >
                {hero.badgeDotPulse && (
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                  </span>
                )}
                <span>{badgeText}</span>
              </motion.div>
            )}

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="font-display text-[clamp(2.75rem,5.4vw,5.25rem)] font-[650] text-slate-900 dark:text-[#f7efe9] leading-[0.94] tracking-[-0.045em] mb-7"
            >
              {language !== "en" ? (
                t("hero.title")
              ) : (
                <>
                  {hero.titleLine1}{" "}
                  <span className="block">
                    Engineer{" "}
                    <span className="font-editorial text-[#f4a28c] font-normal italic">
                      building
                    </span>
                  </span>
                  <span>
                    systems that{" "}
                    <span className="relative inline-block font-editorial text-[#ff5a2a] font-normal italic pr-1">
                      {hero.titleItalic}
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 180 14"
                        fill="none"
                        className="absolute -bottom-1 left-0 w-full h-3 text-[#ff5a2a]"
                      >
                        <motion.path
                          d="M2 10C48 3 128 2 178 9"
                          stroke="currentColor"
                          strokeWidth="3"
                          strokeLinecap="round"
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 0.85, delay: 0.45, ease: "easeOut" }}
                        />
                      </svg>
                    </span>
                  </span>
                </>
              )}
            </motion.h1>

            {descriptionText && (
              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.18 }}
                className="text-base sm:text-lg md:text-[19px] text-slate-600 dark:text-[#f7efe9]/70 mb-9 max-w-2xl leading-[1.6]"
              >
                {descriptionText}
              </motion.p>
            )}

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.28 }}
              className="flex flex-col sm:flex-row gap-3.5 mb-10"
            >
              {primaryCta && (
                <Link href={hero.primaryCtaLink || "/projects"}>
                  <button className="h-[48px] pl-6 pr-2 ember-gradient-bg text-[#f7efe9] font-semibold text-sm rounded-full hover:opacity-95 transition-all inline-flex items-center justify-center gap-3 group shadow-xl shadow-primary-500/30 w-full sm:w-auto">
                    <span>{primaryCta}</span>
                    <span className="w-8 h-8 rounded-full bg-white text-[#07060a] flex items-center justify-center transition-transform group-hover:scale-105">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </button>
                </Link>
              )}

              {hero.secondaryCtaText && (
                <a
                  target={hero.secondaryCtaLink?.startsWith("http") ? "_blank" : "_self"}
                  rel="noopener noreferrer"
                  href={hero.secondaryCtaLink || "#"}
                  className="inline-block w-full sm:w-auto"
                >
                  <button className="h-[44px] px-6 bg-white/80 dark:bg-white/[0.04] text-slate-900 dark:text-[#f7efe9] font-semibold text-sm rounded-full border border-slate-200 dark:border-white/15 hover:border-primary-500/50 dark:hover:border-white/30 transition-all inline-flex items-center justify-center gap-2 w-full sm:w-auto backdrop-blur-md">
                    <Download className="w-4 h-4 text-primary-500" />
                    <span>{hero.secondaryCtaText}</span>
                  </button>
                </a>
              )}
            </motion.div>

            {/* Social Proof Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-6 border-t border-slate-200/80 dark:border-white/10 text-xs text-slate-600 dark:text-[#f7efe9]/65"
            >
              <div className="inline-flex items-center gap-1.5 font-semibold text-slate-900 dark:text-[#f7efe9]">
                <Star className="w-3.5 h-3.5 fill-primary-500 text-primary-500" />
                <span>5.0 / 5 Client Rating</span>
              </div>
              <span className="text-slate-300 dark:text-white/20">•</span>
              <span>Full-Stack / Backend @ Join Venture AI</span>
              <span className="text-slate-300 dark:text-white/20">•</span>
              <span>B.Sc. in Mathematics</span>
            </motion.div>
          </div>

          {/* ================= RIGHT COLUMN: LIVING BENTO + ROTATING STAMP ================= */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="lg:col-span-5 lg:pt-8 relative flex flex-col gap-4"
          >
            {/* Rotating Circular Studio Stamp */}
            <div className="hidden sm:flex absolute -top-12 right-2 z-20 w-24 h-24 items-center justify-center pointer-events-none select-none">
              <motion.svg
                viewBox="0 0 100 100"
                className="w-full h-full text-slate-700 dark:text-[#f7efe9]/70"
                animate={{ rotate: 360 }}
                transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
              >
                <defs>
                  <path
                    id="heroStampCircle"
                    d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                  />
                </defs>
                <text className="text-[8.5px] font-semibold uppercase tracking-[0.22em] fill-current">
                  <textPath href="#heroStampCircle">
                    FULL-STACK &amp; AI • PRODUCTION SYSTEMS •
                  </textPath>
                </text>
              </motion.svg>
              <span className="absolute w-7 h-7 rounded-full ember-gradient-bg flex items-center justify-center text-white shadow-md shadow-primary-500/40">
                <Sparkles className="w-3.5 h-3.5" />
              </span>
            </div>

            {/* Bento Card 1: Engineering Snapshot with Deep Obsidian + Warm Top-Right Ember Glow */}
            <div className="relative rounded-[14px] p-6 bg-white dark:bg-[#0b070a] dark:bg-gradient-to-br dark:from-[#0f0a0e] dark:via-[#0b070a] dark:to-[#1a0a10] border border-slate-200 dark:border-white/12 backdrop-blur-xl shadow-2xl overflow-hidden">
              <div
                aria-hidden="true"
                className="hidden dark:block absolute -top-14 -right-14 w-56 h-56 rounded-full bg-gradient-to-br from-[#ff5a2a]/35 via-[#c8102e]/30 to-transparent blur-2xl pointer-events-none"
              />
              <div className="relative z-10">
                <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-primary-600 dark:text-primary-400 mb-3">
                  <span>Core Architecture</span>
                  <span className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    Production Ready
                  </span>
                </div>
                <div className="font-display text-2xl font-bold text-slate-900 dark:text-[#f7efe9] mb-2">
                  End-to-End SaaS &amp; AI
                </div>
                <p className="text-xs text-slate-600 dark:text-[#f7efe9]/65 leading-relaxed mb-4">
                  Multi-role RBAC, Stripe webhooks with idempotency keys, normalized PostgreSQL schemas, and LLM integrations.
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Stripe", "LLMs"].map(
                    (item) => (
                      <span
                        key={item}
                        className="px-2.5 py-1 rounded-[6px] bg-slate-100 dark:bg-white/[0.06] border border-slate-200 dark:border-white/10 text-[11px] font-medium text-slate-700 dark:text-[#f7efe9]/85"
                      >
                        {item}
                      </span>
                    )
                  )}
                </div>
              </div>
            </div>

            {/* Bento Card 2: Live Shipped Platforms with Deep Crimson-Obsidian Glass */}
            <div className="rounded-[14px] p-5 bg-white dark:bg-[#0d080b] dark:bg-gradient-to-br dark:from-[#260b14]/90 dark:via-[#12090d]/95 dark:to-[#090609] border border-slate-200 dark:border-white/12 backdrop-blur-xl shadow-xl">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-[#f7efe9]/65">
                  Live Shipped Platforms
                </span>
                <Link
                  href="/projects"
                  className="text-[11px] font-semibold text-primary-600 dark:text-[#ff7447] hover:underline inline-flex items-center gap-1"
                >
                  All work <ArrowUpRight className="w-3 h-3" />
                </Link>
              </div>
              <div className="space-y-2">
                {SHIPPED_PLATFORMS.map((platform) => (
                  <a
                    key={platform.name}
                    href={platform.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between px-3.5 py-2.5 rounded-[8px] bg-slate-50 dark:bg-black/35 border border-slate-200/80 dark:border-white/10 hover:border-primary-500/50 dark:hover:border-[#ff5a2a]/50 transition-all group"
                  >
                    <span className="text-xs font-semibold text-slate-900 dark:text-[#f7efe9] group-hover:text-primary-500 dark:group-hover:text-[#ff7447] transition-colors">
                      {platform.name}
                    </span>
                    <span className="text-[11px] text-slate-500 dark:text-[#f7efe9]/60 inline-flex items-center gap-1">
                      {platform.tag}
                      <ArrowUpRight className="w-3 h-3 opacity-60 group-hover:opacity-100 group-hover:text-primary-500 transition-all" />
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
