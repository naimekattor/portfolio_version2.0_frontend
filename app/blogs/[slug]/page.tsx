'use client';

import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { ArrowLeft, Clock, Calendar } from 'lucide-react';
import Link from 'next/link';

export default function SingleBlogPage() {
  const params = useParams();
  const slug = params?.slug as string;
  const [blog, setBlog] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchBlog() {
      if (!slug) return;
      const fallbackBlog = {
        title: slug.replace(/-/g, ' ').toUpperCase(),
        slug,
        excerpt:
          'High-performance web architecture strategies, serverless APIs, and AI integrations.',
        content: `
### Overview

Building modern, production-grade applications requires balancing velocity with long-term maintainability. 

#### Key Takeaways & Architecture Principles:
1. **Decoupled Backend Services**: Modular Express/Node.js endpoints with clear route boundaries.
2. **Caching Strategy**: Redis layer for sub-10ms response times on hot keys.
3. **Database Performance**: Indexed PostgreSQL schemas with Prisma ORM migrations.
4. **Resilient AI Workflows**: Asynchronous worker queues for non-blocking LLM responses.

#### Conclusion
By prioritizing scalable foundational architecture early, systems maintain extreme stability even under traffic surges.
        `,
        publishedAt: new Date().toISOString(),
        readingTime: 6,
        category: { name: 'Engineering' },
      };

      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1'}/blogs/${slug}`);
        if (res.ok) {
          const json = await res.json();
          setBlog(json.data || fallbackBlog);
        } else {
          setBlog(fallbackBlog);
        }
      } catch (err) {
        console.warn('Backend offline or unreachable, using default blog post');
        setBlog(fallbackBlog);
      } finally {
        setLoading(false);
      }
    }
    fetchBlog();
  }, [slug]);

  if (loading) {
    return (
      <main className="min-h-screen bg-[#faf8f6] dark:bg-[#07060a] flex items-center justify-center">
        <div className="text-slate-500 dark:text-[#f7efe9]/64 text-sm font-medium animate-pulse">Loading article...</div>
      </main>
    );
  }

  const formattedDate = blog?.publishedAt
    ? new Date(blog.publishedAt).toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      })
    : 'Recent';

  return (
    <main className="min-h-screen bg-[#faf8f6] dark:bg-[#07060a] text-slate-900 dark:text-[#f7efe9] flex flex-col transition-colors duration-300">
      <Navbar />

      <article className="pt-36 pb-20 flex-1">
        <div className="max-w-4xl mx-auto px-6">
          <Link
            href="/blogs"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-[#f7efe9]/64 hover:text-primary-500 dark:hover:text-primary-400 transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Writing &amp; Insights
          </Link>

          {/* Article Header */}
          <div className="bg-white dark:bg-[#110d12] rounded-[6px] p-8 md:p-12 border border-slate-200 dark:border-white/12 shadow-sm mb-10">
            <div className="flex items-center gap-3 mb-6">
              <span className="px-3.5 py-1 bg-primary-50 dark:bg-white/[0.06] text-primary-600 dark:text-primary-400 border border-primary-100 dark:border-white/12 text-xs font-semibold uppercase tracking-wider rounded-[6px]">
                {typeof blog?.category === 'object' ? blog?.category?.name : blog?.category || 'Engineering'}
              </span>
              <span className="flex items-center gap-1 text-xs text-slate-400 dark:text-[#f7efe9]/55 font-medium">
                <Clock className="w-3.5 h-3.5" /> {blog?.readingTime || 5} min read
              </span>
              <span className="flex items-center gap-1 text-xs text-slate-400 dark:text-[#f7efe9]/55 font-medium ml-auto">
                <Calendar className="w-3.5 h-3.5" /> {formattedDate}
              </span>
            </div>

            <h1 className="font-display text-[clamp(2rem,4vw,3.5rem)] font-[650] tracking-[-0.04em] text-slate-900 dark:text-[#f7efe9] leading-[0.98] mb-6">
              {blog?.title}
            </h1>

            {blog?.excerpt && (
              <p className="text-lg font-normal text-slate-600 dark:text-[#f7efe9]/70 leading-[1.65] border-l-4 border-primary-500 pl-4 py-1">
                {blog.excerpt}
              </p>
            )}
          </div>

          {/* Article Body */}
          <div className="bg-white dark:bg-[#110d12] rounded-[6px] p-8 md:p-12 border border-slate-200 dark:border-white/12 shadow-sm space-y-6 text-slate-800 dark:text-[#f7efe9]/85 leading-[1.65] text-base">
            <div className="whitespace-pre-line">{blog?.content}</div>
          </div>
        </div>
      </article>

      <Footer />
    </main>
  );
}
