import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Download, Mail, MapPin, User } from 'lucide-react';
import { Link, useRouter } from '../lib/router.tsx';
import type { PublicPortfolioData } from '../types/portfolio.ts';
import { DynamicIcon, SafeImage } from '../components/IconMap.tsx';
import { ContactForm } from '../components/ContactForm.tsx';
import { useDocumentMeta } from '../components/Layout.tsx';

function formatShortDate(iso: string | null): string {
  if (!iso) return '';
  const d = new Date(iso);
  if (isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export function HomePage({ data }: { data: PublicPortfolioData }) {
  const { navigate } = useRouter();
  const { profile, site, stats, services, featuredProjects, experiences, educations, skills, latestPosts, socialLinks } = data;
  const statsRef = useRef<HTMLDivElement | null>(null);
  const [statsVisible, setStatsVisible] = useState(false);

  useDocumentMeta(site.site_title || `${profile.full_name} — ${profile.professional_title}`, site.site_description);

  useEffect(() => {
    const el = statsRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setStatsVisible(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setStatsVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div>
      {/* 1. Hero Section (Split-Screen Architectural Framing) */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
              <p className="text-sm font-semibold tracking-wide text-[#003366]">{profile.eyebrow}</p>

              <div className="space-y-3">
                <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight text-slate-900 leading-[1.1]">
                  {profile.full_name}
                </h1>
                <p className="font-serif-editorial text-xl sm:text-2xl text-slate-600 font-medium">
                  {profile.professional_title}
                </p>
              </div>

              <div className="space-y-4 max-w-2xl text-[16px] leading-[1.7] text-slate-600">
                <p>{profile.intro}</p>
                {profile.supporting_statement && <p className="text-slate-500">{profile.supporting_statement}</p>}
              </div>

              {/* Hero Actions */}
              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={() => navigate('/#projects')}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#003366] hover:bg-[#00264d] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#003366]"
                >
                  <span>Explore My Work</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                {profile.cv_url ? (
                  <a
                    href="/api/cv/download"
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-slate-800 bg-white border border-slate-300 hover:border-[#003366] hover:text-[#003366] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#003366]"
                  >
                    <Download className="w-4 h-4" aria-hidden="true" />
                    <span>Download CV</span>
                  </a>
                ) : null}

                <button
                  type="button"
                  onClick={() => navigate('/#contact')}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#003366]"
                >
                  <span>Contact Me</span>
                </button>
              </div>

              {socialLinks.length > 0 && (
                <div className="flex flex-wrap items-center gap-4 pt-2 text-sm text-slate-500">
                  {socialLinks.map((social) => (
                    <a
                      key={social.id}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 hover:text-[#003366] transition-colors"
                    >
                      <DynamicIcon name={social.icon_name} className="w-4 h-4" />
                      <span>{social.platform}</span>
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* Right Column: Replaceable Portrait Frame */}
            <div className="lg:col-span-5 flex">
              <div className="w-full min-h-[340px] lg:h-full rounded-2xl overflow-hidden border border-slate-200 bg-slate-50 flex flex-col justify-between">
                {profile.portrait_url ? (
                  <SafeImage
                    src={profile.portrait_url}
                    alt={`${profile.full_name} portrait`}
                    aspectClass="h-full min-h-[340px]"
                    className="w-full h-full object-cover"
                    fallbackTitle={profile.full_name}
                  />
                ) : (
                  <div className="flex-1 flex flex-col items-center justify-center p-10 text-center bg-gradient-to-br from-slate-50 via-white to-slate-100">
                    <div className="w-24 h-24 rounded-2xl border border-slate-200 bg-white flex items-center justify-center text-[#003366] shadow-xs mb-6">
                      <User className="w-10 h-10 stroke-[1.5]" aria-hidden="true" />
                    </div>
                    <p className="font-display text-lg font-bold text-slate-900">{profile.full_name}</p>
                    <p className="text-sm text-slate-600 mt-1">{profile.subtitle || profile.professional_title}</p>
                    <p className="text-xs text-slate-500 mt-4 flex items-center justify-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#003366]" aria-hidden="true" />
                      <span>{profile.location}</span>
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Professional Statistics Strip */}
      {stats.length > 0 && (
        <section ref={statsRef} aria-label="Key milestones" className="max-w-6xl mx-auto px-4 sm:px-6 -mt-8 relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {stats.map((stat, idx) => (
              <div
                key={stat.id}
                style={{ transitionDelay: `${idx * 60}ms` }}
                className={`bg-white border border-slate-200 rounded-xl p-6 transition-all duration-300 ${
                  statsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
                }`}
              >
                <p className="font-mono-nums text-3xl sm:text-4xl font-bold text-[#003366] tracking-tight">
                  {stat.value_text}
                </p>
                <p className="text-sm font-medium text-slate-600 mt-1.5">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 3. Services Section */}
      <section id="services" className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
        <div className="max-w-2xl space-y-3 mb-12">
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            My Quality Services
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            I turn ideas into practical digital solutions, combining thoughtful design, reliable development, and attention
            to detail.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service) => (
            <div
              key={service.id}
              className="bg-white border border-slate-200 rounded-xl p-7 hover:border-slate-300 transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-5">
                  <span className="font-mono-nums text-sm font-semibold text-[#003366]">
                    {service.number_label}.
                  </span>
                  <div className="w-10 h-10 rounded-lg bg-slate-100 text-[#003366] flex items-center justify-center">
                    <DynamicIcon name={service.icon_name} className="w-5 h-5" />
                  </div>
                </div>
                <h3 className="font-display text-xl font-bold text-slate-900 mb-2.5">{service.title}</h3>
                <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">{service.description}</p>
              </div>

              {service.link_url && (
                <div className="pt-5 mt-5 border-t border-slate-100">
                  <Link
                    to={service.link_url}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#003366] hover:text-[#1D4ED8] transition-colors"
                  >
                    <span>Learn more</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 4. Recent Projects Section */}
      <section id="projects" className="bg-white border-y border-slate-200 py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-3">
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
                My Recent Works
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                Explore selected projects that demonstrate my approach to design, development, and practical
                problem-solving.
              </p>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
            >
              <span>View All Projects</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          {featuredProjects.length === 0 ? (
            <div className="p-10 rounded-xl border border-slate-200 text-center text-slate-500">
              No published projects available yet.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {featuredProjects.map((project) => (
                <article
                  key={project.id}
                  className="group bg-[#F8FAFC] border border-slate-200 rounded-xl overflow-hidden flex flex-col justify-between hover:border-slate-300 transition-colors"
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
                      <h3 className="font-display text-xl font-bold text-slate-900">
                        <Link to={`/projects/${project.slug}`} className="hover:text-[#003366] transition-colors">
                          {project.title}
                        </Link>
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">{project.short_description}</p>
                      {project.technologies && (
                        <p className="text-xs text-slate-500 pt-1 truncate">{project.technologies}</p>
                      )}
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-2">
                    <Link
                      to={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#003366] hover:text-[#1D4ED8] transition-colors"
                    >
                      <span>View Project</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 5. Experience and Education Section */}
      <section id="experience" className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Work Experience */}
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mb-8">
              My Experience
            </h2>
            {experiences.length === 0 ? (
              <p className="text-sm text-slate-500">Experience entries can be added from the admin dashboard.</p>
            ) : (
              <div className="space-y-5">
                {experiences.map((exp) => (
                  <div key={exp.id} className="bg-white border border-slate-200 rounded-xl p-6 space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                      <span className="font-mono-nums font-medium text-[#003366]">
                        {exp.start_date} – {exp.end_date}
                      </span>
                      <span>{exp.organization}</span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-slate-900">{exp.position_title}</h3>
                    {exp.description && <p className="text-sm text-slate-600 leading-relaxed">{exp.description}</p>}
                    {exp.skills_used && <p className="text-xs text-slate-500 pt-1">{exp.skills_used}</p>}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Education */}
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mb-8">
              My Education
            </h2>
            {educations.length === 0 ? (
              <p className="text-sm text-slate-500">Education entries can be added from the admin dashboard.</p>
            ) : (
              <div className="space-y-5">
                {educations.map((edu) => (
                  <div key={edu.id} className="bg-white border border-slate-200 rounded-xl p-6 space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                      <span className="font-mono-nums font-medium text-[#003366]">
                        {edu.start_year} – {edu.completion_year}
                      </span>
                      <span>{edu.institution}</span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-slate-900">{edu.qualification}</h3>
                    {edu.description && <p className="text-sm text-slate-600 leading-relaxed">{edu.description}</p>}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 6. Skills Section */}
      <section id="skills" className="bg-white border-y border-slate-200 py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl space-y-3 mb-12">
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">My Skills</h2>
            <p className="text-base text-slate-600 leading-relaxed">
              I enjoy combining technical knowledge, creative problem-solving, and practical development skills to build
              useful digital experiences.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.map((skill) => (
              <div key={skill.id} className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-6 space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-[#003366] shrink-0">
                      <DynamicIcon name={skill.icon_name} className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-display text-base font-bold text-slate-900 truncate">{skill.name}</h3>
                      <p className="text-xs text-slate-500">{skill.category}</p>
                    </div>
                  </div>
                  <span className="font-mono-nums text-sm font-semibold text-[#003366] shrink-0">
                    {skill.percentage}%
                  </span>
                </div>

                <div
                  className="w-full h-2 bg-slate-200 rounded-full overflow-hidden"
                  role="progressbar"
                  aria-label={skill.name}
                  aria-valuenow={skill.percentage}
                  aria-valuemin={0}
                  aria-valuemax={100}
                >
                  <div
                    className="h-full bg-[#003366] rounded-full transition-all duration-500"
                    style={{ width: `${Math.min(100, Math.max(0, skill.percentage))}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Call-to-Action Banner */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-20">
        <div className="bg-[#003366] text-white rounded-2xl px-6 py-12 sm:px-12 sm:py-16 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Let&apos;s Work Together!
            </h2>
            <p className="text-base text-slate-200 leading-relaxed">
              I enjoy building useful digital experiences and collaborating on ideas that can become practical,
              meaningful projects.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3.5 shrink-0">
            <button
              type="button"
              onClick={() => navigate('/#contact')}
              className="px-6 py-3 text-sm font-semibold text-[#003366] bg-white hover:bg-slate-100 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Start a Project
            </button>
            <Link
              to="/contact"
              className="px-5 py-3 text-sm font-semibold text-white border border-white/30 hover:bg-white/10 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              Contact Me
            </Link>
          </div>
        </div>
      </section>

      {/* 8. Latest Blog Posts Section */}
      <section id="blog" className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl space-y-3">
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">Latest Posts</h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Articles and project notes on web engineering, technology trends, and hands-on hardware builds.
            </p>
          </div>
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-slate-800 bg-white border border-slate-200 hover:border-slate-300 rounded-lg transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
          >
            <span>Browse All Articles</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        {latestPosts.length === 0 ? (
          <div className="p-10 rounded-xl bg-white border border-slate-200 text-center text-slate-500">
            No published articles yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {latestPosts.map((post) => (
              <article
                key={post.id}
                className="group bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col sm:flex-row hover:border-slate-300 transition-colors"
              >
                <Link
                  to={`/blog/${post.slug}`}
                  className="sm:w-48 shrink-0 aspect-[4/3] sm:aspect-auto overflow-hidden bg-slate-100"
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
                      {post.category_name && <span className="font-medium text-[#003366]">{post.category_name}</span>}
                      {post.category_name && post.published_at && <span aria-hidden="true">·</span>}
                      {post.published_at && <span className="font-mono-nums">{formatShortDate(post.published_at)}</span>}
                    </div>
                    <h3 className="font-display text-lg font-bold text-slate-900 leading-snug">
                      <Link to={`/blog/${post.slug}`} className="hover:text-[#003366] transition-colors">
                        {post.title}
                      </Link>
                    </h3>
                    <p className="text-sm text-slate-600 line-clamp-2 leading-relaxed">{post.excerpt}</p>
                  </div>

                  <div>
                    <Link
                      to={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#003366] hover:text-[#1D4ED8] transition-colors"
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
      </section>

      {/* 9. Contact Section */}
      <section id="contact" className="bg-white border-t border-slate-200 py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-3">
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
                  Get in Touch
                </h2>
                <p className="text-base text-slate-600 leading-relaxed">
                  Have a website project, technical collaboration, or question? Send a message using the form and I
                  will get back to you.
                </p>
              </div>

              <div className="space-y-4 pt-2">
                {profile.contact_email && (
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-lg bg-slate-100 text-[#003366] flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-slate-500">Email</p>
                      <a
                        href={`mailto:${profile.contact_email}`}
                        className="text-sm font-semibold text-slate-900 hover:text-[#003366]"
                      >
                        {profile.contact_email}
                      </a>
                    </div>
                  </div>
                )}

                {profile.location && (
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-lg bg-slate-100 text-[#003366] flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-slate-500">Location</p>
                      <p className="text-sm font-semibold text-slate-900">{profile.location}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="bg-[#F8FAFC] border border-slate-200 rounded-2xl p-6 sm:p-8">
                <ContactForm compact />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
