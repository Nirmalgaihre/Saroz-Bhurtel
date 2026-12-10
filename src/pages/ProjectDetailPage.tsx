import React from 'react';
import { ArrowLeft, ArrowRight, ExternalLink, Github } from 'lucide-react';
import { Link } from '../lib/router.tsx';
import { PORTFOLIO_PROJECTS } from '../data/portfolioData.ts';
import { SafeImage } from '../components/IconMap.tsx';
import { RichText } from '../components/RichText.tsx';
import { useDocumentMeta } from '../components/Layout.tsx';

export function ProjectDetailPage({ slug }: { slug: string }) {
  const project = PORTFOLIO_PROJECTS.find((p) => p.slug === slug) ?? null;
  const related = project ? PORTFOLIO_PROJECTS.filter((p) => p.slug !== slug).slice(0, 3) : [];

  useDocumentMeta(
    project ? `${project.title} — Projects — Saroz Bhurtel` : 'Project Not Found — Saroz Bhurtel',
    project?.short_description
  );

  if (!project) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-24 text-center space-y-4">
        <p className="font-mono-nums text-sm font-semibold text-[#003366]">404</p>
        <h1 className="font-display text-3xl font-bold text-slate-900">Project Not Found</h1>
        <p className="text-slate-600">This project could not be found.</p>
        <div className="pt-2">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#003366] rounded-lg"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Projects</span>
          </Link>
        </div>
      </div>
    );
  }

  const techList = project.technologies
    .split(',')
    .map((t) => t.trim())
    .filter(Boolean);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-14">
      <div className="space-y-6">
        <Link
          to="/projects"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-[#003366] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to All Projects</span>
        </Link>

        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <span className="font-semibold text-[#003366]">{project.category}</span>
            {project.completion_date && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-mono-nums">{project.completion_date}</span>
              </>
            )}
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
            {project.title}
          </h1>
          <p className="text-lg text-slate-600 leading-relaxed max-w-3xl">{project.short_description}</p>
        </div>

        {(project.live_url || project.source_url) && (
          <div className="flex flex-wrap items-center gap-3 pt-1">
            {project.live_url && (
              <a
                href={project.live_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#003366] hover:bg-[#00264d] rounded-lg transition-colors"
              >
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
                <span>View Live Project</span>
              </a>
            )}
            {project.source_url && (
              <a
                href={project.source_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-slate-800 bg-white border border-slate-300 hover:border-[#003366] rounded-lg transition-colors"
              >
                <Github className="w-4 h-4" aria-hidden="true" />
                <span>Source Code</span>
              </a>
            )}
          </div>
        )}
      </div>

      <div className="rounded-2xl overflow-hidden border border-slate-200 bg-white">
        <SafeImage
          src={project.thumbnail_url}
          alt={project.title}
          fallbackTitle={project.title}
          aspectClass="aspect-[16/9]"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-6 sm:p-10">
          <h2 className="font-display text-2xl font-bold text-slate-900 mb-5">Project Overview</h2>
          <RichText content={project.full_description} />
        </div>

        <aside className="lg:col-span-4 space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
            <h2 className="font-display text-lg font-bold text-slate-900">Details</h2>
            <dl className="space-y-4 text-sm">
              <div>
                <dt className="text-xs font-medium text-slate-500">Category</dt>
                <dd className="font-semibold text-slate-900 mt-0.5">{project.category}</dd>
              </div>
              {project.completion_date && (
                <div>
                  <dt className="text-xs font-medium text-slate-500">Completed</dt>
                  <dd className="font-mono-nums font-semibold text-slate-900 mt-0.5">{project.completion_date}</dd>
                </div>
              )}
              {techList.length > 0 && (
                <div>
                  <dt className="text-xs font-medium text-slate-500">Technologies</dt>
                  <dd className="text-slate-700 mt-1">{techList.join(' · ')}</dd>
                </div>
              )}
            </dl>
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="pt-8 border-t border-slate-200 space-y-6">
          <h2 className="font-display text-2xl font-bold text-slate-900">More Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((item) => (
              <Link
                key={item.id}
                to={`/projects/${item.slug}`}
                className="group bg-white border border-slate-200 rounded-xl overflow-hidden hover:border-slate-300 transition-colors"
              >
                <div className="aspect-[4/3] bg-slate-100 overflow-hidden">
                  <SafeImage
                    src={item.thumbnail_url}
                    alt={item.title}
                    fallbackTitle={item.title}
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                  />
                </div>
                <div className="p-5 space-y-1.5">
                  <p className="text-xs font-medium text-[#003366]">{item.category}</p>
                  <h3 className="font-display text-base font-bold text-slate-900 flex items-center justify-between gap-2">
                    <span className="truncate">{item.title}</span>
                    <ArrowRight className="w-4 h-4 shrink-0 text-slate-400 group-hover:text-[#003366]" aria-hidden="true" />
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
