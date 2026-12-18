'use client';

import React, { useState, useEffect } from 'react';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { Search, BookOpen, Clock, Calendar, ArrowRight, FileText } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useLanguage } from '@/context/language-context';

const DEFAULT_BLOGS = [
  {
    id: '1',
    title: 'Architecting for Scale: Lessons from 1M Users',
    slug: 'architecting-for-scale',
    excerpt:
      'How we handled a sudden 10x traffic spike without downtime using serverless functions, Redis caching, and edge routing.',
    content: 'Full article content describing architecture decisions...',
    publishedAt: '2023-10-12T00:00:00.000Z',
    readingTime: 8,
    category: { name: 'Infrastructure' },
    seoDescription: 'Architecture patterns for scaling web applications.',
  },
  {
    id: '2',
    title: 'The Future of AI Workflows in Web Development',
    slug: 'future-of-ai-workflows',
    excerpt:
      'Beyond simple chatbots: Integrating LLMs directly into core application business logic for smarter user experiences.',
    content: 'Full article content describing LLM integrations...',
    publishedAt: '2023-09-28T00:00:00.000Z',
    readingTime: 6,
    category: { name: 'AI / LLM' },
    seoDescription: 'Integrating LLMs into production web software.',
  },
  {
    id: '3',
    title: 'Building High-Performance Next.js & GraphQL APIs',
    slug: 'nextjs-graphql-performance',
    excerpt:
      'Optimizing query response times and reducing frontend bundle sizes through modern caching and server components.',
    content: 'Full article content detailing Next.js performance optimizations...',
    publishedAt: '2023-08-15T00:00:00.000Z',
    readingTime: 5,
    category: { name: 'Full-Stack' },
    seoDescription: 'Next.js and GraphQL optimization techniques.',
  },
];

export default function BlogsPage() {
  const { t, language } = useLanguage();
  const [blogs, setBlogs] = useState<any[]>(DEFAULT_BLOGS);
  const [selectedTag, setSelectedTag] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchBlogs() {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1'}/blogs`);
        if (res.ok) {
          const json = await res.json();
          if (json.data && json.data.length > 0) {
            setBlogs(json.data);
          }
        }
      } catch (err) {
        console.warn('Backend offline or unreachable, using default blogs');
      } finally {
        setLoading(false);
      }
    }
    fetchBlogs();
  }, []);

  const categories = [
    'All',
    ...Array.from(
      new Set(blogs.map((b) => (typeof b.category === 'object' ? b.category?.name : b.category) || 'General'))
    ),
  ];

  const filteredBlogs = blogs.filter((blog) => {
    const categoryName = (typeof blog.category === 'object' ? blog.category?.name : blog.category) || 'General';
    const matchesCategory = selectedTag === 'All' || categoryName === selectedTag;
    const matchesSearch =
      blog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (blog.excerpt && blog.excerpt.toLowerCase().includes(searchQuery.toLowerCase()));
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
              {t('blogsPage.badge')}
            </span>
            <span className="h-[1px] flex-1 bg-slate-200 dark:bg-white/12" />
            <span className="section-index text-slate-400 dark:text-[#f7efe9]/45 hidden sm:inline shrink-0">
              NOTES &amp; ARCHITECTURE
            </span>
          </div>

          <div className="max-w-4xl">
            <h1 className="font-display text-[clamp(2.6rem,5.2vw,5rem)] font-[650] tracking-[-0.045em] text-slate-900 dark:text-[#f7efe9] leading-[0.95] mb-5">
              {language !== 'en' ? (
                t('blogsPage.title')
              ) : (
                <>
                  Writings &amp;{' '}
                  <span className="font-editorial text-primary-500 dark:text-[#f4a28c]">
                    Insights.
                  </span>
                </>
              )}
            </h1>
            <p className="text-base sm:text-lg md:text-[19px] font-normal text-slate-600 dark:text-[#f7efe9]/64 leading-[1.65] max-w-2xl">
              {t('blogsPage.subheading')}
            </p>
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="py-6 bg-[#faf8f6]/85 dark:bg-[#07060a]/85 border-b border-slate-200/80 dark:border-white/10 sticky top-[73px] z-30 backdrop-blur-xl">
        <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedTag(cat)}
                className={`h-[40px] px-4 rounded-full text-xs font-semibold transition-all whitespace-nowrap inline-flex items-center justify-center ${
                  selectedTag === cat
                    ? 'ember-gradient-bg text-white shadow-sm'
                    : 'bg-white dark:bg-white/[0.04] text-slate-600 dark:text-[#f7efe9]/75 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-white/12'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder={t('blogsPage.searchPlaceholder')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-[40px] bg-white dark:bg-[#110d12] border border-slate-200 dark:border-white/12 rounded-[6px] pl-10 pr-4 text-xs text-slate-900 dark:text-[#f7efe9] placeholder:text-slate-400 dark:placeholder:text-[#f7efe9]/40 focus:outline-none focus:border-primary-500 transition-colors shadow-2xs"
            />
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-16 flex-1 bg-[#faf8f6] dark:bg-[#07060a] border-b border-slate-200/80 dark:border-white/10">
        <div className="container mx-auto px-6">
          {filteredBlogs.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredBlogs.map((blog, idx) => {
                const categoryName =
                  (typeof blog.category === 'object' ? blog.category?.name : blog.category) || 'General';
                const formattedDate = blog.publishedAt
                  ? new Date(blog.publishedAt).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                    })
                  : 'Oct 12, 2023';

                return (
                  <motion.div
                    key={blog.id || idx}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: idx * 0.08 }}
                    className="bg-white dark:bg-[#110d12] rounded-[12px] border border-slate-200 dark:border-white/12 hover:border-primary-500/40 shadow-sm hover:shadow-xl transition-all duration-300 p-7 flex flex-col justify-between group"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <span className="px-3 py-1 bg-primary-50 dark:bg-white/[0.06] text-primary-600 dark:text-primary-400 border border-primary-100 dark:border-white/12 text-[10px] font-semibold uppercase tracking-wider rounded-full">
                          {categoryName}
                        </span>
                        <span className="flex items-center gap-1 text-[11px] text-slate-400 font-medium">
                          <Clock className="w-3.5 h-3.5" /> {blog.readingTime || 5} {t('blogsPage.minRead')}
                        </span>
                      </div>

                      <h3 className="font-display text-2xl font-[600] tracking-[-0.03em] leading-[1.12] text-slate-900 dark:text-[#f7efe9] mb-3 group-hover:text-primary-500 dark:group-hover:text-primary-400 transition-colors">
                        {blog.title}
                      </h3>

                      <p className="text-slate-600 dark:text-[#f7efe9]/64 text-sm leading-[1.6] mb-6 line-clamp-3">
                        {blog.excerpt || blog.content}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-slate-100 dark:border-white/10 flex items-center justify-between">
                      <span className="flex items-center gap-1.5 text-xs text-slate-400 font-medium">
                        <Calendar className="w-3.5 h-3.5" /> {formattedDate}
                      </span>
                      <Link
                        href={`/blogs/${blog.slug || blog.id}`}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary-600 dark:text-primary-400 group-hover:translate-x-1 transition-all"
                      >
                        {t('blogsPage.readArticle')} <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-20 bg-white dark:bg-[#110d12] rounded-[12px] border border-slate-200 dark:border-white/12">
              <FileText className="w-12 h-12 text-slate-300 dark:text-[#f7efe9]/25 mx-auto mb-3" />
              <h3 className="text-lg font-semibold tracking-[-0.015em] text-slate-800 dark:text-[#f7efe9] mb-1">{t('blogsPage.noArticlesTitle')}</h3>
              <p className="text-xs text-slate-500 dark:text-[#f7efe9]/55">{t('blogsPage.noArticlesSub')}</p>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}
