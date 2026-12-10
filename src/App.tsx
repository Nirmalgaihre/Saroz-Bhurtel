import React from 'react';
import { RouterProvider, useRouter } from './lib/router.tsx';
import { PORTFOLIO_DATA } from './data/portfolioData.ts';
import { PublicLayout } from './components/Layout.tsx';
import { HomePage } from './pages/HomePage.tsx';
import { ProjectsPage } from './pages/ProjectsPage.tsx';
import { ProjectDetailPage } from './pages/ProjectDetailPage.tsx';
import { BlogPage } from './pages/BlogPage.tsx';
import { BlogPostPage } from './pages/BlogPostPage.tsx';
import { SearchPage } from './pages/SearchPage.tsx';
import { ContactPage, NotFoundPage, PrivacyPolicyPage } from './pages/SecondaryPages.tsx';

function AppRoutes() {
  const { pathname } = useRouter();
  const data = PORTFOLIO_DATA;

  let pageNode: React.ReactNode = <NotFoundPage />;

  if (pathname === '/') {
    pageNode = <HomePage data={data} />;
  } else if (pathname === '/projects') {
    pageNode = <ProjectsPage />;
  } else if (pathname.startsWith('/projects/')) {
    const slug = pathname.slice('/projects/'.length).replace(/\/+$/, '');
    pageNode = slug ? <ProjectDetailPage slug={slug} /> : <ProjectsPage />;
  } else if (pathname === '/blog') {
    pageNode = <BlogPage />;
  } else if (pathname.startsWith('/blog/category/')) {
    const catSlug = pathname.slice('/blog/category/'.length).replace(/\/+$/, '');
    pageNode = <BlogPage categorySlug={catSlug} />;
  } else if (pathname.startsWith('/blog/')) {
    const postSlug = pathname.slice('/blog/'.length).replace(/\/+$/, '');
    pageNode = postSlug ? <BlogPostPage slug={postSlug} /> : <BlogPage />;
  } else if (pathname === '/search') {
    pageNode = <SearchPage />;
  } else if (pathname === '/contact') {
    pageNode = <ContactPage data={data} />;
  } else if (pathname === '/privacy-policy') {
    pageNode = <PrivacyPolicyPage ownerName={data.profile.full_name} />;
  }

  return <PublicLayout data={data}>{pageNode}</PublicLayout>;
}

export default function App() {
  return (
    <RouterProvider>
      <AppRoutes />
    </RouterProvider>
  );
}
