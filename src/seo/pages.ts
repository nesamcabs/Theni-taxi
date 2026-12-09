// What each public page tells search engines. The pages call useSeo() with these and the build
// (scripts/seo-prerender.ts) writes the same tags into each page's prerendered HTML — one source for both.
// Node-safe: relative imports only (the build config cannot resolve the "@/" alias).
import { AIRPORT_FAQS, GENERAL_FAQS, LOCAL_FAQS, OUTSTATION_FAQS, TOUR_FAQS } from './faqs';
import type { RouteCorridor } from '../data/routesData';
import { townFaqs, type Town } from '../data/townsData';
import { landingPath, type LandingPage } from '../data/landingData';
import { SITE, absoluteUrl, faqSchema, type SeoProps } from './site';

const crumbs = (name: string, path: string) => [
  { name: 'Home', path: '/' },
  { name, path },
];

export const HOME_SEO: SeoProps = {
  title: 'Theni Taxi | Local & Outstation Cab Booking in Theni',
  description:
    'Book a reliable taxi in Theni — local rides, Theni to Madurai drop taxi, Kodaikanal hill cabs and airport transfers. Upfront fares, verified drivers, 24/7.',
  keywords:
    'theni taxi, taxi in theni, theni call taxi, theni cab, theni to madurai taxi, cab booking theni, theni local taxi, theni to kodaikanal taxi, theni drop taxi, theni car rental, theni travels',
  canonical: '/',
};

export const LOCAL_SEO: SeoProps = {
  title: 'Local Taxi in Theni',
  description: 'Book a local taxi in Theni for point-to-point rides or hourly rentals across Theni, Bodinayakanur, Cumbum and Periyakulam. Upfront fares, 24/7.',
  keywords: 'theni local taxi, taxi in theni, theni cab booking, hourly taxi theni, bodinayakanur taxi, cumbum taxi, periyakulam taxi',
  canonical: '/local-taxi',
  schema: faqSchema(LOCAL_FAQS),
  breadcrumbs: crumbs('Local Taxi', '/local-taxi'),
};

export const OUTSTATION_SEO: SeoProps = {
  title: 'Outstation Taxi from Theni',
  description: 'One-way drop taxis and round trips from Theni to Madurai, Kodaikanal, Coimbatore, Trichy and beyond. Upfront fares, experienced highway & ghat-road drivers.',
  keywords: 'theni outstation taxi, theni one way taxi, theni round trip cab, theni to madurai taxi, theni to kodaikanal taxi, theni drop taxi',
  canonical: '/outstation-taxi',
  schema: faqSchema(OUTSTATION_FAQS),
  breadcrumbs: crumbs('Outstation Taxi', '/outstation-taxi'),
};

export const AIRPORT_SEO: SeoProps = {
  title: 'Airport Taxi from Theni',
  description: 'Flight-timed airport taxi from Theni to Madurai, Coimbatore and Trichy airports. Flight tracking, meet & greet, upfront fares.',
  keywords: 'theni airport taxi, theni to madurai airport taxi, theni to coimbatore airport, theni to trichy airport taxi',
  canonical: '/airport-taxi',
  schema: faqSchema(AIRPORT_FAQS),
  breadcrumbs: crumbs('Airport Taxi', '/airport-taxi'),
};

export const TOUR_SEO: SeoProps = {
  title: 'Tour Packages from Theni',
  description: 'Temple tours, hill-station getaways and multi-day sightseeing packages from Theni — Kodaikanal, Munnar, Thekkady, Madurai and Rameswaram.',
  keywords: 'theni tour package, theni to kodaikanal package, theni to munnar tour, theni temple tour taxi',
  canonical: '/tour-packages',
  schema: faqSchema(TOUR_FAQS),
  breadcrumbs: crumbs('Tour Packages', '/tour-packages'),
};

export const FARE_SEO: SeoProps = {
  title: 'Taxi Fare & Tariff in Theni',
  description: 'Indicative taxi fares and tariff for local and outstation trips from Theni — base fare, per-km rate and driver allowance by vehicle type.',
  keywords: 'theni taxi fare, theni taxi tariff, theni cab rate per km',
  canonical: '/fare-tariff',
  breadcrumbs: crumbs('Fare & Tariff', '/fare-tariff'),
};

export const ABOUT_SEO: SeoProps = {
  title: 'About Theni Taxi',
  description: 'Theni Taxi is a local taxi service by Nesam Tours & Travels, serving Theni district with local rides, outstation cabs and airport transfers since day one.',
  canonical: '/about',
  breadcrumbs: crumbs('About', '/about'),
};

export const CONTACT_SEO: SeoProps = {
  title: 'Contact Theni Taxi',
  description: 'Call, WhatsApp or email Theni Taxi to book a local or outstation cab, or ask about fares and availability.',
  canonical: '/contact',
  breadcrumbs: crumbs('Contact', '/contact'),
};

export const FAQ_SEO: SeoProps = {
  title: 'Frequently Asked Questions',
  description: 'Answers to common questions about booking a taxi in Theni — fares, payment, cancellation and the areas we cover.',
  canonical: '/faq',
  schema: faqSchema(GENERAL_FAQS),
  breadcrumbs: crumbs('FAQ', '/faq'),
};

export function routeSeo(r: RouteCorridor): SeoProps {
  const path = `/theni-to/${r.slug}`;
  const dest = r.destination.toLowerCase();
  return {
    title: r.h1,
    description: `${r.h1} — ${r.distanceKm} km, about ${r.travelTime}. ${r.intro} Upfront fares, verified drivers.`,
    keywords: `theni to ${dest} taxi, theni ${dest} cab, theni to ${dest} taxi fare, theni to ${dest} drop taxi, theni to ${dest} car rental`,
    canonical: path,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Outstation Taxi', path: '/outstation-taxi' },
      { name: `Theni to ${r.destination}`, path },
    ],
    schema: [
      {
        '@type': 'TaxiService',
        name: r.h1,
        description: r.intro,
        url: absoluteUrl(path),
        provider: { '@id': `${SITE.url}/#business` },
        areaServed: [
          { '@type': 'City', name: 'Theni' },
          { '@type': 'City', name: r.destination },
        ],
      },
      faqSchema(r.faqs),
    ],
  };
}

export function townSeo(t: Town): SeoProps {
  const path = `/taxi-in/${t.slug}`;
  const n = t.name.toLowerCase();
  const alts = t.alt.map((a) => a.toLowerCase());
  return {
    title: `Taxi in ${t.name} | Call Taxi & Drop Taxi`,
    description: `Book a taxi in ${t.name}: local rides, hourly rental, one-way drop taxi and outstation cabs to ${t.trips.slice(0, 3).map((x) => x.label).join(', ')}. Upfront fares, verified drivers, 24/7.`,
    keywords: [
      `taxi in ${n}`, `${n} taxi`, `${n} call taxi`, `${n} cab`, `${n} car rental`, `${n} drop taxi`, `${n} taxi number`, `${n} travels`,
      ...alts.map((a) => `${a} taxi`),
      `${t.ta} டாக்ஸி`, `${t.ta} கால் டாக்ஸி`, `${t.ta} வாடகை கார்`,
    ].join(', '),
    canonical: path,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Local Taxi', path: '/local-taxi' },
      { name: `Taxi in ${t.name}`, path },
    ],
    schema: [
      {
        '@type': 'TaxiService',
        name: `Theni Taxi in ${t.name}`,
        description: t.intro,
        url: absoluteUrl(path),
        provider: { '@id': `${SITE.url}/#business` },
        areaServed: { '@type': 'City', name: t.name },
      },
      faqSchema(townFaqs(t)),
    ],
  };
}

export function landingSeo(p: LandingPage): SeoProps {
  const path = landingPath(p);
  return {
    title: p.title,
    description: p.description,
    keywords: [...p.keywords, `${p.ta} தேனி`].join(', '),
    canonical: path,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: p.name, path },
    ],
    schema: [
      {
        '@type': 'TaxiService',
        name: p.h1,
        description: p.intro,
        url: absoluteUrl(path),
        provider: { '@id': `${SITE.url}/#business` },
        areaServed: { '@type': 'City', name: 'Theni' },
      },
      faqSchema(p.faqs),
    ],
  };
}
