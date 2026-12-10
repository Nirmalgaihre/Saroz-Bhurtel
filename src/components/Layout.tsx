import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useRouter } from '../lib/router.tsx';
import type { PublicPortfolioData } from '../types/portfolio.ts';
import { DynamicIcon } from './IconMap.tsx';

export function useDocumentMeta(title: string, description?: string) {
  useEffect(() => {
    document.title = title;
    if (description) {
      let metaDesc = document.querySelector('meta[name="description"]');
      if (!metaDesc) {
        metaDesc = document.createElement('meta');
        metaDesc.setAttribute('name', 'description');
        document.head.appendChild(metaDesc);
      }
      metaDesc.setAttribute('content', description);

      const ogTitle = document.querySelector('meta[property="og:title"]');
      if (ogTitle) ogTitle.setAttribute('content', title);
      const ogDesc = document.querySelector('meta[property="og:description"]');
      if (ogDesc) ogDesc.setAttribute('content', description);
    }
  }, [title, description]);
}

export function PublicLayout({
  data,
  children,
}: {
  data: PublicPortfolioData | null;
  children: React.ReactNode;
}) {
  const { pathname } = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const navItems = [
    { label: 'Home', to: '/', active: pathname === '/' },
    { label: 'Projects', to: '/projects', active: pathname.startsWith('/projects') },
    { label: 'Blog', to: '/blog', active: pathname.startsWith('/blog') },
    { label: 'Search', to: '/search', active: pathname.startsWith('/search') },
  ];

  const brandName = data?.profile.full_name || 'Saroz Bhurtel';
  const copyrightHolder = data?.site.copyright_holder || brandName;

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#003366] focus:text-white focus:rounded-lg focus:text-sm focus:font-medium"
      >
        Skip to content
      </a>

      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 h-16 bg-white/95 backdrop-blur-sm border-b border-slate-200">
        <div className="max-w-6xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Wordmark */}
          <Link
            to="/"
            className="font-display text-lg font-bold tracking-tight text-slate-900 hover:text-[#003366] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#003366] rounded"
          >
            {brandName}
          </Link>

          {/* Zone 2: Clean single-line text nav links */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`text-sm font-medium whitespace-nowrap shrink-0 transition-colors py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#003366] rounded ${
                  item.active
                    ? 'text-[#003366] underline underline-offset-8 decoration-2'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Zone 3: 1 Primary Action + Mobile Menu Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/contact"
              className="hidden md:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-white bg-[#003366] hover:bg-[#00264d] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#003366]"
            >
              Contact
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#003366]"
            >
              {mobileOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="md:hidden bg-white border-b border-slate-200 px-4 py-4 space-y-1 shadow-sm"
          >
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className={`block px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  item.active ? 'bg-slate-100 text-[#003366] font-semibold' : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-2 border-t border-slate-100">
              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="block w-full text-center px-4 py-2.5 rounded-lg text-sm font-semibold text-white bg-[#003366] hover:bg-[#00264d]"
              >
                Contact Me
              </Link>
            </div>
          </nav>
        )}
      </header>

      <main id="main-content" className="flex-1">
        {children}
      </main>

      {/* Editorial Footer */}
      <footer className="bg-white border-t border-slate-200 mt-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-slate-200">
            <div className="md:col-span-5 space-y-3">
              <Link to="/" className="font-display text-xl font-bold tracking-tight text-slate-900">
                {brandName}
              </Link>
              <p className="text-sm font-medium text-[#003366]">
                {data?.profile.professional_title || 'Web Developer & Content Creator'}
              </p>
              <p className="text-sm text-slate-600 leading-relaxed max-w-md">
                {data?.profile.supporting_statement ||
                  'Building responsive websites, practical digital products, and technology-driven solutions.'}
              </p>
            </div>

            <div className="md:col-span-3 space-y-3">
              <h2 className="text-sm font-semibold text-slate-900">Navigation</h2>
              <ul className="space-y-2.5 text-sm text-slate-600">
                <li>
                  <Link to="/" className="hover:text-[#003366] transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/projects" className="hover:text-[#003366] transition-colors">
                    Projects
                  </Link>
                </li>
                <li>
                  <Link to="/blog" className="hover:text-[#003366] transition-colors">
                    Blog
                  </Link>
                </li>
                <li>
                  <Link to="/search" className="hover:text-[#003366] transition-colors">
                    Search
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-[#003366] transition-colors">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link to="/privacy-policy" className="hover:text-[#003366] transition-colors">
                    Privacy Policy
                  </Link>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4 space-y-3">
              <h2 className="text-sm font-semibold text-slate-900">Connect</h2>
              {data?.profile.contact_email && (
                <p className="text-sm text-slate-600">
                  <a
                    href={`mailto:${data.profile.contact_email}`}
                    className="hover:text-[#003366] underline underline-offset-4"
                  >
                    {data.profile.contact_email}
                  </a>
                </p>
              )}
              {data?.profile.location && <p className="text-sm text-slate-600 font-medium">{data.profile.location}</p>}

              {data && data.socialLinks.length > 0 ? (
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  {data.socialLinks.map((social) => (
                    <a
                      key={social.id}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.platform}
                      className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:border-[#003366] hover:text-[#003366] transition-colors"
                    >
                      <DynamicIcon name={social.icon_name} className="w-4 h-4" />
                      <span>{social.platform}</span>
                    </a>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-slate-500 pt-1">
                  Send a message anytime via the{' '}
                  <Link to="/contact" className="text-[#003366] underline underline-offset-2">
                    contact form
                  </Link>
                  .
                </p>
              )}
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
            <p>
              © {currentYear} {copyrightHolder}. All rights reserved.
            </p>
            <div className="flex items-center gap-5">
              <Link to="/privacy-policy" className="hover:text-slate-800 transition-colors">
                Privacy Policy
              </Link>
              <Link to="/contact" className="hover:text-slate-800 transition-colors">
                Get in Touch
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
