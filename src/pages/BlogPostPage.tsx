import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Share2 } from 'lucide-react';
import { Link } from '../lib/router.tsx';
import { BLOG_POSTS } from '../data/portfolioData.ts';
import { SafeImage } from '../components/IconMap.tsx';
import { RichText } from '../components/RichText.tsx';
import { useDocumentMeta } from '../components/Layout.tsx';

function formatFullDate(iso: string | null): string {
  if (!iso) return '';
  const d = new Date(iso);
  if (isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
}

export function BlogPostPage({ slug }: { slug: string }) {
  const [copied, setCopied] = useState(false);

  const index = BLOG_POSTS.findIndex((p) => p.slug === slug);
  const post = index >= 0 ? BLOG_POSTS[index] : null;
  const next = index > 0 ? BLOG_POSTS[index - 1] : null;
  const prev = index >= 0 && index < BLOG_POSTS.length - 1 ? BLOG_POSTS[index + 1] : null;
  const related = post ? BLOG_POSTS.filter((p) => p.slug !== slug).slice(0, 3) : [];

  useDocumentMeta(post ? `${post.title} — Saroz Bhurtel` : 'Article Not Found — Saroz Bhurtel', post?.excerpt);

  if (!post) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-24 text-center space-y-4">
        <p className="font-mono-nums text-sm font-semibold text-[#003366]">404</p>
        <h1 className="font-display text-3xl font-bold text-slate-900">Article Not Found</h1>
        <p className="text-slate-600">This article does not exist.</p>
        <div className="pt-2">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#003366] rounded-lg"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Blog</span>
          </Link>
        </div>
      </div>
    );
  }

  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-12">
      <div className="space-y-6">
        <Link
          to="/blog"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-[#003366] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Blog</span>
        </Link>

        <header className="space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
            {post.category_name && post.category_slug && (
              <Link to={`/blog/category/${post.category_slug}`} className="font-semibold text-[#003366] hover:underline">
                {post.category_name}
              </Link>
            )}
            {post.category_name && post.published_at && <span aria-hidden="true">·</span>}
            {post.published_at && <span className="font-mono-nums">{formatFullDate(post.published_at)}</span>}
            <span aria-hidden="true">·</span>
            <span>By {post.author_name}</span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.15]">
            {post.title}
          </h1>

          <p className="text-lg text-slate-600 leading-relaxed">{post.excerpt}</p>
        </header>
      </div>

      <div className="rounded-2xl overflow-hidden border border-slate-200 bg-white">
        <SafeImage
          src={post.featured_image_url}
          alt={post.title}
          fallbackTitle={post.title}
          aspectClass="aspect-[16/9]"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-12">
        <RichText content={post.body} />

        <div className="mt-10 pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
          <span className="text-xs font-semibold text-slate-500 flex items-center gap-2">
            <Share2 className="w-4 h-4" aria-hidden="true" />
            <span>Share this article</span>
          </span>
          <div className="flex flex-wrap items-center gap-2">
            <a
              href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent(shareUrl)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 text-xs font-medium border border-slate-200 rounded-lg text-slate-700 hover:border-[#003366] hover:text-[#003366]"
            >
              Share on X
            </a>
            <a
              href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 text-xs font-medium border border-slate-200 rounded-lg text-slate-700 hover:border-[#003366] hover:text-[#003366]"
            >
              LinkedIn
            </a>
            <button
              type="button"
              onClick={() => {
                navigator.clipboard?.writeText(shareUrl);
                setCopied(true);
                setTimeout(() => setCopied(false), 2000);
              }}
              className="px-3 py-1.5 text-xs font-medium border border-slate-200 rounded-lg text-slate-700 hover:border-[#003366] hover:text-[#003366] cursor-pointer"
            >
              {copied ? 'Link Copied' : 'Copy Link'}
            </button>
          </div>
        </div>
      </div>

      {(prev || next) && (
        <nav aria-label="Article navigation" className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {prev ? (
            <Link
              to={`/blog/${prev.slug}`}
              className="p-5 bg-white border border-slate-200 rounded-xl hover:border-slate-300 transition-colors"
            >
              <span className="text-xs text-slate-500 flex items-center gap-1 mb-1">
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Previous Article</span>
              </span>
              <p className="font-display text-sm font-bold text-slate-900 line-clamp-1">{prev.title}</p>
            </Link>
          ) : (
            <div />
          )}
          {next && (
            <Link
              to={`/blog/${next.slug}`}
              className="p-5 bg-white border border-slate-200 rounded-xl hover:border-slate-300 transition-colors text-right"
            >
              <span className="text-xs text-slate-500 flex items-center justify-end gap-1 mb-1">
                <span>Next Article</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
              <p className="font-display text-sm font-bold text-slate-900 line-clamp-1">{next.title}</p>
            </Link>
          )}
        </nav>
      )}

      {related.length > 0 && (
        <section className="pt-6 border-t border-slate-200 space-y-6">
          <h2 className="font-display text-2xl font-bold text-slate-900">Related Articles</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((item) => (
              <Link
                key={item.id}
                to={`/blog/${item.slug}`}
                className="group bg-white border border-slate-200 rounded-xl overflow-hidden hover:border-slate-300 transition-colors"
              >
                <div className="aspect-[4/3] bg-slate-100 overflow-hidden">
                  <SafeImage
                    src={item.featured_image_url}
                    alt={item.title}
                    fallbackTitle={item.title}
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                  />
                </div>
                <div className="p-5 space-y-1.5">
                  {item.category_name && <p className="text-xs font-medium text-[#003366]">{item.category_name}</p>}
                  <h3 className="font-display text-base font-bold text-slate-900 line-clamp-2">{item.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
