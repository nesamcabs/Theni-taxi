// Build-time SEO for the single-page site. Every URL is served by one index.html, so without this
// crawlers and link previews that don't run JavaScript would see the home page's title and
// canonical on every page. For each public page this writes dist/<path>/index.html with that page's
// head tags and a plain-HTML summary (inside <noscript>), then writes dist/sitemap.xml from the
// same list. Vercel serves those files before falling back to the SPA rewrite.
import fs from 'node:fs';
import path from 'node:path';
import type { Plugin } from 'vite';
import { ROUTES, type RouteCorridor } from '../src/data/routesData';
import { TOWNS, townFaqs, type Town } from '../src/data/townsData';
import { LANDING_PAGES, landingByPath, landingPath, type LandingPage } from '../src/data/landingData';
import { AIRPORT_FAQS, GENERAL_FAQS, LOCAL_FAQS, OUTSTATION_FAQS, TOUR_FAQS, type Faq } from '../src/seo/faqs';
import { ABOUT_SEO, AIRPORT_SEO, CONTACT_SEO, FAQ_SEO, FARE_SEO, HOME_SEO, LOCAL_SEO, OUTSTATION_SEO, TOUR_SEO, landingSeo, routeSeo, townSeo } from '../src/seo/pages';
import { SERVICE_TOWNS, SITE, absoluteUrl, escapeHtml as e, renderHeadTags, type SeoProps } from '../src/seo/site';

interface Page {
  path: string;
  seo: SeoProps;
  body: string;
  priority: string;
}

const link = (href: string, text: string) => `<a href="${e(href)}">${e(text)}</a>`;
const list = (items: string[]) => `<ul>${items.map((i) => `<li>${i}</li>`).join('')}</ul>`;
const faqHtml = (faqs: ReadonlyArray<Faq>) => faqs.map((f) => `<h3>${e(f.q)}</h3><p>${e(f.a)}</p>`).join('');

const routeLinks = (except?: string) =>
  list(
    ROUTES.filter((r) => r.slug !== except).map(
      (r) => `${link(`/theni-to/${r.slug}`, `Theni to ${r.destination} taxi`)} — about ${r.distanceKm} km, ${e(r.travelTime)}`,
    ),
  );

const nav = `<nav aria-label="Site">${list([
  link('/', 'Home'),
  link('/local-taxi', 'Local taxi in Theni'),
  link('/outstation-taxi', 'Outstation taxi from Theni'),
  link('/airport-taxi', 'Airport taxi'),
  link('/tour-packages', 'Tour packages'),
  link('/fare-tariff', 'Fare and tariff'),
  link('/faq', 'FAQ'),
  link('/about', 'About us'),
  link('/contact', 'Contact'),
  link(`tel:${SITE.phone}`, `Call ${SITE.phoneDisplay}`),
])}</nav>`;

const footer = `<footer><p>${e(SITE.legalName)}, ${e(SITE.streetAddress)}, ${e(SITE.addressLocality)}, ${e(SITE.addressRegion)} ${e(SITE.postalCode)}, India. 24/7 helpline ${link(`tel:${SITE.phone}`, SITE.phoneDisplay)} · ${e(SITE.email)}</p></footer>`;

const wrap = (inner: string) =>
  `<p class="seo-js-note">${e(SITE.name)} needs JavaScript for live booking. You can also book by phone: ${link(`tel:${SITE.phone}`, SITE.phoneDisplay)}.</p>` +
  `<div class="seo-static">${nav}<main>${inner}</main>${footer}</div>`;

const townsLine = `<p>We serve ${SERVICE_TOWNS.map(e).join(', ')} and every village around them, 24 hours a day.</p>`;

function simple(h1: string, text: string, faqs?: ReadonlyArray<Faq>): string {
  return wrap(
    `<h1>${e(h1)}</h1><p>${e(text)}</p>${townsLine}` +
      (faqs ? `<h2>Frequently asked questions</h2>${faqHtml(faqs)}` : '') +
      `<h2>Popular routes from Theni</h2>${routeLinks()}`,
  );
}

function routeBody(r: RouteCorridor): string {
  return wrap(
    `<h1>${e(r.h1)}</h1><p>${e(r.intro)}</p>` +
      list([`Distance: about ${r.distanceKm} km`, `Driving time: about ${e(r.travelTime)}`, `Sedan from ₹${r.sedanFareFrom}`, `SUV from ₹${r.suvFareFrom}`]) +
      `<h2>About this route</h2><p>${e(r.overview)}</p>` +
      `<h2>Places on the way and at ${e(r.destination)}</h2>${list(r.highlights.map(e))}` +
      `<h2>Theni to ${e(r.destination)} taxi FAQs</h2>${faqHtml(r.faqs)}` +
      `<h2>Other popular routes</h2>${routeLinks(r.slug)}`,
  );
}

function townBody(t: Town): string {
  const byName = (slug: string) => TOWNS.find((x) => x.slug === slug)!;
  return wrap(
    `<h1>Taxi in ${e(t.name)} (${e(t.ta)}) — Call Taxi, Drop Taxi &amp; Outstation Cab</h1><p>${e(t.intro)}</p>` +
      `<h2>Pickup points in ${e(t.name)}</h2>${list(t.pickups.map(e))}` +
      `<h2>Popular trips from ${e(t.name)}</h2>${list(t.trips.map((x) => link(`/theni-to/${x.route}`, `${t.name} to ${x.label} taxi`)))}` +
      `<h2>Taxi in ${e(t.name)} FAQs</h2>${faqHtml(townFaqs(t))}` +
      `<h2>Also serving nearby</h2>${list(t.near.map((s) => link(`/taxi-in/${s}`, `Taxi in ${byName(s).name}`)))}`,
  );
}

function landingBody(p: LandingPage): string {
  const sections = p.sections.map((x) => '<h2>' + e(x.h) + '</h2>' + x.p.map((t) => '<p>' + e(t) + '</p>').join('')).join('');
  const trips = list(p.trips.map((x) => link('/theni-to/' + x.route, 'Theni to ' + x.label + ' taxi')));
  const related = list(p.related.map((r) => landingByPath(r)).filter((x): x is LandingPage => !!x).map((x) => link(landingPath(x), x.name)));
  return wrap(
    '<h1>' + e(p.h1) + '</h1><p>' + e(p.intro) + '</p><p>' + e(p.taLine) + '</p>' + sections +
      '<h2>Good for</h2>' + list(p.points.map(e)) + '<h2>Popular trips from Theni</h2>' + trips +
      '<h2>FAQs</h2>' + faqHtml(p.faqs) + '<h2>Related</h2>' + related,
  );
}

function pages(): Page[] {
  const p = (pagePath: string, seo: SeoProps, body: string, priority = '0.7'): Page => ({ path: pagePath, seo, body, priority });
  return [
    p('/', HOME_SEO, simple('Theni Taxi — Local & Outstation Cab Booking in Theni', HOME_SEO.description ?? ''), '1.0'),
    p('/local-taxi', LOCAL_SEO, simple('Local Taxi in Theni', LOCAL_SEO.description ?? '', LOCAL_FAQS), '0.9'),
    p('/outstation-taxi', OUTSTATION_SEO, simple('Outstation Taxi from Theni', OUTSTATION_SEO.description ?? '', OUTSTATION_FAQS), '0.9'),
    p('/airport-taxi', AIRPORT_SEO, simple('Airport Taxi from Theni', AIRPORT_SEO.description ?? '', AIRPORT_FAQS), '0.8'),
    p('/tour-packages', TOUR_SEO, simple('Tour Packages from Theni', TOUR_SEO.description ?? '', TOUR_FAQS), '0.8'),
    p('/fare-tariff', FARE_SEO, simple('Taxi Fare & Tariff in Theni', FARE_SEO.description ?? '')),
    p('/about', ABOUT_SEO, simple('About Theni Taxi', ABOUT_SEO.description ?? ''), '0.5'),
    p('/contact', CONTACT_SEO, simple('Contact Theni Taxi', CONTACT_SEO.description ?? ''), '0.6'),
    p('/faq', FAQ_SEO, simple('Frequently Asked Questions', FAQ_SEO.description ?? '', GENERAL_FAQS), '0.6'),
    ...TOWNS.map((t) => p(`/taxi-in/${t.slug}`, townSeo(t), townBody(t), '0.8')),
    ...LANDING_PAGES.map((x) => p(landingPath(x), landingSeo(x), landingBody(x), '0.8')),
    ...ROUTES.map((r) => p(`/theni-to/${r.slug}`, routeSeo(r), routeBody(r), '0.8')),
  ];
}

const HEAD = /<!--seo:head-->[\s\S]*?<!--\/seo:head-->/;
const BODY = /<!--seo:body-->[\s\S]*?<!--\/seo:body-->/;

function fill(html: string, page: Page): string {
  if (!HEAD.test(html) || !BODY.test(html)) throw new Error('index.html is missing the <!--seo:head--> / <!--seo:body--> markers');
  return html
    .replace(HEAD, () => `<!--seo:head-->\n    ${renderHeadTags(page.seo)}\n    <!--/seo:head-->`)
    .replace(BODY, () => `<!--seo:body-->${page.body}<!--/seo:body-->`);
}

function sitemap(all: Page[]): string {
  const today = new Date().toISOString().slice(0, 10);
  const urls = all
    .map((pg) => `  <url>\n    <loc>${e(absoluteUrl(pg.path))}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${pg.priority}</priority>\n  </url>`)
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

export function seoPrerender(): Plugin {
  let outDir = 'dist';
  const all = pages();
  const home = all[0]!;
  return {
    name: 'seo-prerender',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    // Dev and build: index.html (the home page, and the fallback for every other URL) gets the home tags.
    transformIndexHtml(html) {
      return fill(html, home);
    },
    closeBundle() {
      const indexFile = path.join(outDir, 'index.html');
      if (!fs.existsSync(indexFile)) return;
      const template = fs.readFileSync(indexFile, 'utf8');
      for (const page of all.slice(1)) {
        const file = path.join(outDir, ...page.path.split('/').filter(Boolean), 'index.html');
        fs.mkdirSync(path.dirname(file), { recursive: true });
        fs.writeFileSync(file, fill(template, page));
      }
      fs.writeFileSync(path.join(outDir, 'sitemap.xml'), sitemap(all));
    },
  };
}
