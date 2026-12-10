import assert from 'node:assert/strict';
import test from 'node:test';
import {
  BLOG_CATEGORIES,
  BLOG_POSTS,
  PORTFOLIO_DATA,
  PORTFOLIO_EDUCATIONS,
  PORTFOLIO_PROJECTS,
} from '../src/data/portfolioData.ts';

test('portfolio profile reflects Pocheon, Gyeonggi-do, South Korea and International Business studies', () => {
  assert.equal(PORTFOLIO_DATA.profile.full_name, 'Saroz Bhurtel');
  assert.equal(PORTFOLIO_DATA.profile.location, 'Pocheon, Gyeonggi-do, South Korea');
  const intlBiz = PORTFOLIO_EDUCATIONS.find((e) => e.qualification.toLowerCase().includes('international business'));
  assert.ok(intlBiz);
  assert.ok(intlBiz.institution.includes('Pocheon'));
  assert.ok(intlBiz.institution.includes('South Korea'));
});

test('projects and blog posts have unique slugs', () => {
  const projectSlugs = new Set(PORTFOLIO_PROJECTS.map((p) => p.slug));
  assert.equal(projectSlugs.size, PORTFOLIO_PROJECTS.length);

  const postSlugs = new Set(BLOG_POSTS.map((p) => p.slug));
  assert.equal(postSlugs.size, BLOG_POSTS.length);

  const catSlugs = new Set(BLOG_CATEGORIES.map((c) => c.slug));
  assert.equal(catSlugs.size, BLOG_CATEGORIES.length);
});
