import type {CollectionEntry} from 'astro:content';
import {canonical} from '../config/seo.config.ts';
import {languages} from './languages.ts';
import {architectureUpdated,calculatorSpokes} from './topic-graph.ts';
import indexing from '../config/indexing.json' with {type:'json'};
import {homepageUpdated,calculatorUpdated,moneyPagesUpdated} from '../config/content-dates.ts';
export interface SitemapEntry {path:string;priority:number;lastmod?:string;}
export function sitemapEntries(entries:CollectionEntry<'blog'>[]):SitemapEntry[] {
  const published=entries.filter(entry=>entry.data.status==='published');
  const modified=(entry:CollectionEntry<'blog'>)=>new Date(Math.max(
    entry.data.pubDate.valueOf(),(entry.data.updatedDate??entry.data.pubDate).valueOf(),
  )).toISOString().slice(0,10);
  return [
    {path:'/',priority:1,lastmod:homepageUpdated},
    {path:'/calculators/',priority:.9,lastmod:moneyPagesUpdated},
    ...calculatorSpokes.map(spoke=>({path:spoke.href,priority:.9,lastmod:spoke.href==='/ac-to-dc-calculator/'?calculatorUpdated:moneyPagesUpdated})),
    {path:'/blog/',priority:.8,lastmod:architectureUpdated},
    ...published.map(entry=>({path:`/blog/${entry.data.slug}/`,priority:.8,lastmod:modified(entry)})),
    ...[...new Set(published.flatMap(entry=>entry.data.categories))].sort().map(category=>({path:`/category/${category}/`,priority:.6,lastmod:architectureUpdated})),
    ...['about','authors','editorial','contact','faq','sitemap','search'].map(route=>({path:`/${route}/`,priority:.3,lastmod:architectureUpdated})),
    {path:'/advertising-policy/',priority:.2,lastmod:'2026-12-17'},
    ...['privacy','terms','disclaimer'].map(route=>({path:`/${route}/`,priority:.2,...(['privacy','terms'].includes(route)?{lastmod:'2026-12-17'}:{})})),
  ].filter(entry=>!indexing.publicNoindexRoutes.includes(entry.path));
}
export function renderSitemap(entries:SitemapEntry[]):string {
  const escape=(value:string)=>value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
  // Every sitemap entry is generated in all 18 locales by scripts/build-locales.mjs,
  // so the sitemap itself must carry the same reciprocal hreflang cluster as the
  // HTML head links; without these annotations the locale URLs in the sitemap
  // have no declared alternate relationship (unlinked hreflang).
  const alternates=(path:string)=>languages.map(language=>`<xhtml:link rel="alternate" hreflang="${language.code}" href="${escape(canonical(language.prefix+path))}"/>`).join('')+`<xhtml:link rel="alternate" hreflang="x-default" href="${escape(canonical(path))}"/>`;
  return `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${entries.map(entry=>`<url><loc>${escape(canonical(entry.path))}</loc>${alternates(entry.path)}${entry.lastmod?`<lastmod>${entry.lastmod}</lastmod>`:''}<priority>${entry.priority.toFixed(1)}</priority></url>`).join('')}</urlset>`;
}
