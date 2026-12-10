import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Search as SearchIcon, X } from 'lucide-react';
import { Link, useRouter } from '../lib/router.tsx';
import { BLOG_POSTS, PORTFOLIO_PROJECTS } from '../data/portfolioData.ts';
import { SafeImage } from '../components/IconMap.tsx';
import { useDocumentMeta } from '../components/Layout.tsx';

export function SearchPage() {
  const { search, navigate } = useRouter();
  const params = new URLSearchParams(search);
  const query = params.get('q') || '';
  const [input, setInput] = useState(query);
  const [page, setPage] = useState(1);
  const limit = 8;

  useDocumentMeta(query ? `Search: ${query} — Saroz Bhurtel` : 'Search — Saroz Bhurtel');

  useEffect(() => {
    setInput(query);
    setPage(1);
  }, [query]);

  const { matchedPosts, matchedProjects } = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return { matchedPosts: [], matchedProjects: [] };

    const posts = BLOG_POSTS.filter((p) =>
      `${p.title} ${p.excerpt} ${p.body} ${p.category_name || ''}`.toLowerCase().includes(q)
    );
    const projects = PORTFOLIO_PROJECTS.filter((proj) =>
      `${proj.title} ${proj.short_description} ${proj.technologies} ${proj.category}`.toLowerCase().includes(q)
    );
    return { matchedPosts: posts, matchedProjects: projects };
  }, [query]);

  const totalPages = Math.max(1, Math.ceil(matchedPosts.length / limit));
  const pagedPosts = matchedPosts.slice((page - 1) * limit, page * limit);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = input.trim();
    navigate(trimmed ? `/search?q=${encodeURIComponent(trimmed)}` : '/search');
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-14 sm:py-20 space-y-10">
      <div className="space-y-4">
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
          Search Portfolio &amp; Blog
        </h1>
        <form onSubmit={onSubmit} className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <input
              type="search"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Search articles and projects..."
              aria-label="Search articles and projects"
              className="w-full pl-4 pr-10 py-3 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#003366]/20 focus:border-[#003366]"
            />
            {input && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => {
                  setInput('');
                  navigate('/search');
                }}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#003366] hover:bg-[#00264d] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <SearchIcon className="w-4 h-4" aria-hidden="true" />
            <span>Search</span>
          </button>
        </form>
      </div>

      {!query.trim() ? (
        <div className="bg-white border border-slate-200 rounded-xl p-10 text-center text-slate-500 text-sm">
          Enter a keyword above to search blog articles and portfolio projects.
        </div>
      ) : matchedPosts.length === 0 && matchedProjects.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-12 text-center space-y-3">
          <p className="font-display text-lg font-bold text-slate-900">No matching results found</p>
          <p className="text-sm text-slate-500">
            No articles or projects matched &ldquo;{query}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setInput('');
              navigate('/search');
            }}
            className="px-4 py-2 text-xs font-semibold text-white bg-[#003366] rounded-lg cursor-pointer"
          >
            Clear Search
          </button>
        </div>
      ) : (
        <div className="space-y-12">
          {matchedProjects.length > 0 && (
            <section className="space-y-5">
              <h2 className="font-display text-xl font-bold text-slate-900">
                Matching Projects ({matchedProjects.length})
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {matchedProjects.map((proj) => (
                  <Link
                    key={proj.id}
                    to={`/projects/${proj.slug}`}
                    className="group bg-white border border-slate-200 rounded-xl p-5 flex items-center gap-4 hover:border-slate-300 transition-colors"
                  >
                    <div className="w-24 h-20 rounded-lg overflow-hidden bg-slate-100 shrink-0">
                      <SafeImage
                        src={proj.thumbnail_url}
                        alt={proj.title}
                        fallbackTitle={proj.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="min-w-0 space-y-1">
                      <p className="text-xs font-medium text-[#003366]">{proj.category}</p>
                      <h3 className="font-display text-base font-bold text-slate-900 truncate">{proj.title}</h3>
                      <p className="text-xs text-slate-600 line-clamp-2">{proj.short_description}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {pagedPosts.length > 0 && (
            <section className="space-y-5">
              <h2 className="font-display text-xl font-bold text-slate-900">
                Matching Articles ({matchedPosts.length})
              </h2>
              <div className="space-y-4">
                {pagedPosts.map((post) => (
                  <article
                    key={post.id}
                    className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-slate-300 transition-colors"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        {post.category_name && <span className="font-semibold text-[#003366]">{post.category_name}</span>}
                        {post.category_name && post.published_at && <span aria-hidden="true">·</span>}
                        {post.published_at && (
                          <span className="font-mono-nums">
                            {new Date(post.published_at).toLocaleDateString('en-US', {
                              month: 'short',
                              day: 'numeric',
                              year: 'numeric',
                            })}
                          </span>
                        )}
                      </div>
                      <h3 className="font-display text-lg font-bold text-slate-900">
                        <Link to={`/blog/${post.slug}`} className="hover:text-[#003366]">
                          {post.title}
                        </Link>
                      </h3>
                      <p className="text-sm text-slate-600 line-clamp-2">{post.excerpt}</p>
                    </div>
                    <Link
                      to={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#003366] shrink-0"
                    >
                      <span>Read</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </article>
                ))}
              </div>

              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-2 pt-4">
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
                </div>
              )}
            </section>
          )}
        </div>
      )}
    </div>
  );
}
