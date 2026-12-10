import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Search as SearchIcon, X } from 'lucide-react';
import { Link, useRouter } from '../lib/router.tsx';
import { BLOG_ARCHIVES, BLOG_CATEGORIES, BLOG_POSTS } from '../data/portfolioData.ts';
import { SafeImage } from '../components/IconMap.tsx';
import { useDocumentMeta } from '../components/Layout.tsx';

function formatShortDate(iso: string | null): string {
  if (!iso) return '';
  const d = new Date(iso);
  if (isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export function BlogPage({ categorySlug = '' }: { categorySlug?: string }) {
  const { search, navigate } = useRouter();
  const queryParams = new URLSearchParams(search);
  const monthParam = queryParams.get('month') || '';
  const searchParam = queryParams.get('q') || '';

  const [page, setPage] = useState(1);
  const [searchInput, setSearchInput] = useState(searchParam);
  const limit = 6;

  const activeCategoryName = BLOG_CATEGORIES.find((c) => c.slug === categorySlug)?.name;
  useDocumentMeta(
    activeCategoryName ? `${activeCategoryName} — Blog — Saroz Bhurtel` : 'Blog — Saroz Bhurtel',
    'Articles on web development, software engineering, and technology projects.'
  );

  useEffect(() => {
    setPage(1);
    setSearchInput(searchParam);
  }, [categorySlug, monthParam, searchParam]);

  const filtered = useMemo(() => {
    const q = searchParam.trim().toLowerCase();
    return BLOG_POSTS.filter((post) => {
      if (categorySlug && post.category_slug !== categorySlug) return false;
      if (monthParam && (!post.published_at || !post.published_at.startsWith(monthParam))) return false;
      if (q) {
        const hay = `${post.title} ${post.excerpt} ${post.body}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [categorySlug, monthParam, searchParam]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / limit));
  const posts = filtered.slice((page - 1) * limit, page * limit);

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = searchInput.trim();
    if (!trimmed) {
      navigate('/blog');
      return;
    }
    navigate(`/blog?q=${encodeURIComponent(trimmed)}`);
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
      <div className="border-b border-slate-200 pb-8 mb-12 space-y-2.5">
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
          {activeCategoryName ? `Category: ${activeCategoryName}` : 'Blog & Articles'}
        </h1>
        <p className="text-base text-slate-600 max-w-2xl">
          Notes on web development, Nepal&apos;s technology landscape, and practical hardware/software builds.
        </p>
        {(categorySlug || monthParam || searchParam) && (
          <div className="pt-2 flex flex-wrap items-center gap-3 text-xs text-slate-600">
            <span>
              Filtering by:{' '}
              {[
                activeCategoryName ? `Category (${activeCategoryName})` : null,
                monthParam ? `Month (${monthParam})` : null,
                searchParam ? `Query "${searchParam}"` : null,
              ]
                .filter(Boolean)
                .join(' · ')}
            </span>
            <Link to="/blog" className="font-semibold text-[#003366] underline underline-offset-4">
              Clear filters
            </Link>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-8 space-y-8">
          {posts.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-xl p-12 text-center space-y-3">
              <p className="font-display text-lg font-bold text-slate-900">No published articles match your filter</p>
              <p className="text-sm text-slate-500">Try clearing your search or choosing another category.</p>
              <Link
                to="/blog"
                className="inline-flex items-center px-4 py-2 text-xs font-semibold text-white bg-[#003366] rounded-lg"
              >
                View All Articles
              </Link>
            </div>
          ) : (
            <div className="space-y-7">
              {posts.map((post) => (
                <article
                  key={post.id}
                  className="group bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col sm:flex-row hover:border-slate-300 transition-colors"
                >
                  <Link
                    to={`/blog/${post.slug}`}
                    className="sm:w-56 shrink-0 aspect-[4/3] sm:aspect-auto overflow-hidden bg-slate-100"
                  >
                    <SafeImage
                      src={post.featured_image_url}
                      alt={post.title}
                      fallbackTitle={post.title}
                      aspectClass="h-full"
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                    />
                  </Link>
                  <div className="p-6 flex flex-col justify-between flex-1 space-y-3">
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                        {post.category_name && post.category_slug && (
                          <Link
                            to={`/blog/category/${post.category_slug}`}
                            className="font-semibold text-[#003366] hover:underline"
                          >
                            {post.category_name}
                          </Link>
                        )}
                        {post.category_name && post.published_at && <span aria-hidden="true">·</span>}
                        {post.published_at && (
                          <span className="font-mono-nums">{formatShortDate(post.published_at)}</span>
                        )}
                        <span aria-hidden="true">·</span>
                        <span>{post.author_name}</span>
                      </div>
                      <h2 className="font-display text-xl font-bold text-slate-900 leading-snug">
                        <Link to={`/blog/${post.slug}`} className="hover:text-[#003366] transition-colors">
                          {post.title}
                        </Link>
                      </h2>
                      <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">{post.excerpt}</p>
                    </div>
                    <div>
                      <Link
                        to={`/blog/${post.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#003366] hover:text-[#1D4ED8]"
                      >
                        <span>Read More</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {totalPages > 1 && (
            <nav aria-label="Blog pagination" className="flex items-center justify-center gap-2 pt-4">
              <button
                type="button"
                disabled={page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="inline-flex items-center gap-1 px-3.5 py-2 text-sm font-medium bg-white border border-slate-200 rounded-lg text-slate-700 disabled:opacity-40 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                <span>Previous</span>
              </button>
              <span className="px-3 text-xs font-mono-nums text-slate-600">
                Page {page} of {totalPages}
              </span>
              <button
                type="button"
                disabled={page >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="inline-flex items-center gap-1 px-3.5 py-2 text-sm font-medium bg-white border border-slate-200 rounded-lg text-slate-700 disabled:opacity-40 cursor-pointer"
              >
                <span>Next</span>
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </nav>
          )}
        </div>

        <aside className="lg:col-span-4 space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
            <h2 className="font-display text-base font-bold text-slate-900">Search Articles</h2>
            <form onSubmit={handleSearchSubmit} className="flex gap-2">
              <div className="relative flex-1">
                <input
                  type="search"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  placeholder="Keyword..."
                  aria-label="Search blog articles"
                  className="w-full pl-3 pr-8 py-2 text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#003366]/20 focus:border-[#003366]"
                />
                {searchInput && (
                  <button
                    type="button"
                    aria-label="Clear search text"
                    onClick={() => {
                      setSearchInput('');
                      if (searchParam) navigate('/blog');
                    }}
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                )}
              </div>
              <button
                type="submit"
                aria-label="Submit search"
                className="px-3.5 py-2 bg-[#003366] text-white rounded-lg hover:bg-[#00264d] cursor-pointer"
              >
                <SearchIcon className="w-4 h-4" aria-hidden="true" />
              </button>
            </form>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
            <h2 className="font-display text-base font-bold text-slate-900">Categories</h2>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  to="/blog"
                  className={`flex items-center justify-between py-1 ${
                    !categorySlug ? 'font-semibold text-[#003366]' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <span>All Categories</span>
                </Link>
              </li>
              {BLOG_CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={`/blog/category/${cat.slug}`}
                    className={`flex items-center justify-between py-1 ${
                      categorySlug === cat.slug ? 'font-semibold text-[#003366]' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <span>{cat.name}</span>
                    <span className="font-mono-nums text-xs text-slate-400">{cat.post_count ?? 0}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
            <h2 className="font-display text-base font-bold text-slate-900">Monthly Archive</h2>
            <ul className="space-y-2 text-sm">
              {BLOG_ARCHIVES.map((arc) => (
                <li key={arc.month_key}>
                  <Link
                    to={`/blog?month=${encodeURIComponent(arc.month_key)}`}
                    className={`flex items-center justify-between py-1 ${
                      monthParam === arc.month_key
                        ? 'font-semibold text-[#003366]'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <span>{arc.label}</span>
                    <span className="font-mono-nums text-xs text-slate-400">{arc.count}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
