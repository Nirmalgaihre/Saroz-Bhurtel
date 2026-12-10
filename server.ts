import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import express, { type Request, type Response } from 'express';
import { createServer as createViteServer } from 'vite';
import { BLOG_POSTS, PORTFOLIO_PROJECTS, PORTFOLIO_SITE } from './src/data/portfolioData.ts';

const app = express();
app.set('trust proxy', 1);
app.use(express.json({ limit: '512kb' }));

const contactRateMap = new Map<string, number[]>();

function checkRateLimit(key: string, maxReq: number, windowMs: number): boolean {
  const now = Date.now();
  const timestamps = (contactRateMap.get(key) ?? []).filter((t) => now - t < windowMs);
  if (timestamps.length >= maxReq) {
    contactRateMap.set(key, timestamps);
    return false;
  }
  timestamps.push(now);
  contactRateMap.set(key, timestamps);
  return true;
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

app.post('/api/contact', (req: Request, res: Response) => {
  const ip = req.ip || 'unknown';
  if (!checkRateLimit(ip, 6, 15 * 60 * 1000)) {
    res.status(429).json({ error: 'Too many contact requests. Please wait a few minutes before trying again.' });
    return;
  }

  const body = req.body as Record<string, unknown>;
  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    res.status(200).json({ ok: true, message: 'Thank you. Your message has been received.' });
    return;
  }

  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const subject = typeof body.subject === 'string' ? body.subject.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';

  const errors: Record<string, string> = {};
  if (name.length < 2 || name.length > 100) errors.name = 'Please enter your name (2–100 characters).';
  if (!isValidEmail(email) || email.length > 150) errors.email = 'Please provide a valid email address.';
  if (subject.length < 2 || subject.length > 160) errors.subject = 'Please enter a subject (2–160 characters).';
  if (message.length < 10 || message.length > 4000) errors.message = 'Please enter a message (10–4000 characters).';

  if (Object.keys(errors).length > 0) {
    res.status(422).json({ error: 'Please fix the highlighted fields.', fieldErrors: errors });
    return;
  }

  const dataDir = path.resolve(process.cwd(), 'data');
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
  const logPath = path.join(dataDir, 'contact-submissions.jsonl');
  fs.appendFileSync(
    logPath,
    JSON.stringify({ name, email, subject, message, created_at: new Date().toISOString() }) + '\n',
    'utf8'
  );

  res.status(201).json({
    ok: true,
    message: 'Thank you for reaching out. Your message has been received.',
  });
});

app.get('/sitemap.xml', (req: Request, res: Response) => {
  const baseUrl = (process.env.APP_URL || `${req.protocol}://${req.get('host')}`).replace(/\/$/, '');
  const urls = [
    `${baseUrl}/`,
    `${baseUrl}/projects`,
    `${baseUrl}/blog`,
    `${baseUrl}/search`,
    `${baseUrl}/contact`,
    `${baseUrl}/privacy-policy`,
    ...PORTFOLIO_PROJECTS.map((p) => `${baseUrl}/projects/${p.slug}`),
    ...BLOG_POSTS.map((p) => `${baseUrl}/blog/${p.slug}`),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `  <url><loc>${u.replace(/&/g, '&amp;')}</loc></url>`)
    .join('\n')}\n</urlset>`;

  res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  res.send(xml);
});

app.get('/robots.txt', (_req: Request, res: Response) => {
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.send(PORTFOLIO_SITE.robots_txt);
});

app.use('/api', (_req: Request, res: Response) => {
  res.status(404).json({ error: 'API endpoint not found.' });
});

async function startServer() {
  const PORT = 3000;
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Static portfolio server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
