import React from 'react';
import { ArrowLeft, Mail, MapPin } from 'lucide-react';
import { Link } from '../lib/router.tsx';
import type { PublicPortfolioData } from '../types/portfolio.ts';
import { ContactForm } from '../components/ContactForm.tsx';
import { DynamicIcon } from '../components/IconMap.tsx';
import { useDocumentMeta } from '../components/Layout.tsx';

export function ContactPage({ data }: { data: PublicPortfolioData }) {
  useDocumentMeta(`Contact — ${data.profile.full_name}`, 'Get in touch with Saroz Bhurtel for web development and technical projects.');

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-3">
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
              Get in Touch
            </h1>
            <p className="text-base text-slate-600 leading-relaxed">
              Interested in collaborating on a web application, portfolio website, or technology project? Fill out the
              form and your message will be stored directly for review.
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
            {data.profile.contact_email && (
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-slate-100 text-[#003366] flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500">Contact Email</p>
                  <a
                    href={`mailto:${data.profile.contact_email}`}
                    className="text-sm font-semibold text-slate-900 hover:text-[#003366]"
                  >
                    {data.profile.contact_email}
                  </a>
                </div>
              </div>
            )}

            {data.profile.location && (
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-slate-100 text-[#003366] flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500">Location</p>
                  <p className="text-sm font-semibold text-slate-900">{data.profile.location}</p>
                </div>
              </div>
            )}

            {data.socialLinks.length > 0 && (
              <div className="pt-3 border-t border-slate-100 space-y-2.5">
                <p className="text-xs font-medium text-slate-500">Profiles</p>
                <div className="flex flex-wrap gap-2">
                  {data.socialLinks.map((social) => (
                    <a
                      key={social.id}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:border-[#003366] hover:text-[#003366]"
                    >
                      <DynamicIcon name={social.icon_name} className="w-3.5 h-3.5" />
                      <span>{social.platform}</span>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}

export function PrivacyPolicyPage({ ownerName }: { ownerName: string }) {
  useDocumentMeta(`Privacy Policy — ${ownerName}`, 'Privacy policy and data handling information for this portfolio website.');

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-14 sm:py-20 space-y-8">
      <div className="space-y-2 border-b border-slate-200 pb-6">
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
          Privacy Policy
        </h1>
        <p className="text-sm text-slate-500">Portfolio website of {ownerName}</p>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 space-y-6 text-slate-700 leading-relaxed text-[15px]">
        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-slate-900">1. Information Collected</h2>
          <p>
            When you submit a message through the contact form, we collect your name, email address, subject, and message
            solely to respond to your inquiry.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-slate-900">2. How Information Is Used</h2>
          <p>
            Submitted contact details are stored securely in the website database and accessed exclusively by the site
            administrator to review and reply to messages. Your details are never sold or shared with third-party
            advertisers.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-slate-900">3. Data Retention &amp; Requests</h2>
          <p>
            You may request correction or deletion of any contact message you have submitted by reaching out through the{' '}
            <Link to="/contact" className="text-[#003366] underline underline-offset-4">
              contact page
            </Link>
            .
          </p>
        </section>
      </div>
    </div>
  );
}

export function NotFoundPage() {
  useDocumentMeta('Page Not Found — Saroz Bhurtel');

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-24 text-center space-y-4">
      <p className="font-mono-nums text-sm font-semibold text-[#003366]">404</p>
      <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900">Page Not Found</h1>
      <p className="text-slate-600">The page you requested does not exist or may have been moved.</p>
      <div className="pt-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#003366] hover:bg-[#00264d] rounded-lg transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Return Home</span>
        </Link>
      </div>
    </div>
  );
}
