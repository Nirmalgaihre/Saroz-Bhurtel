import React, { useMemo, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from '../lib/router.tsx';
import { PORTFOLIO_PROJECTS } from '../data/portfolioData.ts';
import { SafeImage } from '../components/IconMap.tsx';
import { useDocumentMeta } from '../components/Layout.tsx';

export function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [page, setPage] = useState(1);
  const limit = 9;

  useDocumentMeta('Projects — Saroz Bhurtel', 'Explore selected web development, showcase, and IoT robotics projects.');

  const categories = useMemo(
    () => Array.from(new Set(PORTFOLIO_PROJECTS.map((p) => p.category))).sort(),
    []
  );

  const filtered = useMemo(() => {
    if (activeCategory === 'all') return PORTFOLIO_PROJECTS;
    return PORTFOLIO_PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / limit));
  const items = filtered.slice((page - 1) * limit, page * limit);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-200 pb-8">
        <div className="max-w-2xl space-y-2.5">
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            All Projects
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">
            Selected web platforms, digital showcases, and embedded hardware experiments.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 rounded-lg self-start">
          <button
            type="button"
            onClick={() => {
              setActiveCategory('all');
              setPage(1);
            }}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              activeCategory === 'all' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setActiveCategory(cat);
                setPage(1);
              }}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                activeCategory === cat ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {items.length === 0 ? (
        <div className="p-12 rounded-xl bg-white border border-slate-200 text-center space-y-2">
          <p className="font-display text-lg font-bold text-slate-900">No projects found</p>
          <p className="text-sm text-slate-500">Try selecting another category.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {items.map((project) => (
            <article
              key={project.id}
              className="group bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col justify-between hover:border-slate-300 transition-colors"
            >
              <div>
                <Link to={`/projects/${project.slug}`} className="block aspect-[4/3] overflow-hidden bg-slate-100">
                  <SafeImage
                    src={project.thumbnail_url}
                    alt={project.title}
                    fallbackTitle={project.title}
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                  />
                </Link>
                <div className="p-6 space-y-3">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="font-medium text-[#003366]">{project.category}</span>
                    {project.completion_date && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono-nums">{project.completion_date}</span>
                      </>
                    )}
                  </div>
                  <h2 className="font-display text-xl font-bold text-slate-900">
                    <Link to={`/projects/${project.slug}`} className="hover:text-[#003366] transition-colors">
                      {project.title}
                    </Link>
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">{project.short_description}</p>
                  {project.technologies && <p className="text-xs text-slate-500 pt-1">{project.technologies}</p>}
                </div>
              </div>
              <div className="px-6 pb-6 pt-2">
                <Link
                  to={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#003366] hover:text-[#1D4ED8]"
                >
                  <span>View Project</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <nav aria-label="Projects pagination" className="flex items-center justify-center gap-2 pt-4">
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
  );
}
