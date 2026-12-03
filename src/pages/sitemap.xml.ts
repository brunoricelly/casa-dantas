import type { APIRoute } from 'astro';
import { and, eq, sql } from 'drizzle-orm';
import { site } from '@/data/site';
import { categories } from '@/data/categories';
import { posts } from '@/data/posts';
import { db } from '../db';
import { products } from '../db/schema';

export const prerender = false;

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export const GET: APIRoute = async () => {
  const today = new Date().toISOString().slice(0, 10);
  const staticPaths: [string, string, string][] = [
    ['/', '1.0', 'weekly'],
    ['/catalogo', '0.9', 'daily'],
    ['/sobre', '0.6', 'monthly'],
    ['/contato', '0.6', 'monthly'],
    ['/blog', '0.6', 'weekly'],
    ...posts.map((p): [string, string, string] => [`/blog/${p.slug}`, '0.5', 'monthly']),
    ...categories.map((c): [string, string, string] => [`/categoria/${c.slug}`, '0.8', 'weekly']),
  ];

  let rows: { codigo: string }[] = [];
  try {
    rows = await db
      .select({ codigo: products.codigo })
      .from(products)
      .where(
        and(
          eq(products.visible, true),
          sql`(${products.imagem_url} IS NOT NULL AND ${products.imagem_url} != '' OR EXISTS (SELECT 1 FROM product_images WHERE product_images.product_id = ${products.id}))`
        )
      );
  } catch {
    rows = [];
  }

  const urls = [
    ...staticPaths.map(([p, prio, freq]) => ({ loc: p, prio, freq })),
    ...rows.map((r) => ({ loc: `/catalogo/produto/${encodeURIComponent(r.codigo)}`, prio: '0.7', freq: 'weekly' })),
  ];

  const xml =
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    urls
      .map((u) => `  <url><loc>${esc(site.domain + u.loc)}</loc><lastmod>${today}</lastmod><changefreq>${u.freq}</changefreq><priority>${u.prio}</priority></url>`)
      .join('\n') +
    `\n</urlset>\n`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=3600' },
  });
};
