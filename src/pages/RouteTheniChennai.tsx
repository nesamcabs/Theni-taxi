// Sample district route page for search: /theni-to/chennai. Fares come from the booking server (the same quote
// as /book), so the page can never show a price the office has not set. Not yet in the sitemap or the route lists.
import { useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSeo } from '@/lib/seo';
import { faqSchema, SITE } from '@/seo/site';
import { ContentHero } from '@/components/ContentHero';
import { FaqAccordion } from '@/components/FaqAccordion';
import { useRideCategories } from '@/lib/useRideCategories';
import { emptyDraft, writeDraft } from '@/lib/bookingDraft';
import { ROUTES } from '@/data/routesData';
import { useServerQuotes } from '@core/hooks/useServerQuotes';
import { matchMainCities } from '@core/services/mainCities';
import { formatINR } from '@core/utils/format';
import '@/styles/route-detail.css';

/** Road distance from OpenStreetMap routing; replaced by the server's figure once fares arrive. */
const ROAD_KM = 505;
const TIME = '8 – 9 hours';
const VIA = ['Theni', 'Dindigul', 'Trichy', 'Viluppuram', 'Tindivanam', 'Chengalpattu', 'Chennai'];
const PICKUPS = ['Theni', 'Periyakulam', 'Andipatti', 'Bodinayakanur', 'Chinnamanur', 'Uthamapalayam', 'Cumbum'];
const DROPS = ['Chennai Airport', 'Chennai Central', 'Egmore', 'Koyambedu', 'Kilambakkam bus terminus', 'Tambaram'];

const FAQS = [
  { q: 'How far is Chennai from Theni by road?', a: `About ${ROAD_KM} km, through Dindigul, Trichy, Viluppuram and Chengalpattu.` },
  { q: 'How long does a Theni to Chennai taxi take?', a: 'Around 8 to 9 hours, depending on traffic near Chennai and the stops you take.' },
  { q: 'What is the Theni to Chennai taxi fare?', a: 'It depends on the cab. The current one way fare for each cab is shown on this page, and you see your fare again before you confirm.' },
  { q: 'Can I be picked up from my village?', a: 'Enter your village or street as the pickup point while booking.' },
  { q: 'Can I stop on the way?', a: 'Yes, add your stop while booking. The fare shown then includes it.' },
];

function tomorrowMorning(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  d.setHours(9, 0, 0, 0);
  return d.toISOString();
}

export function TheniChennaiPage() {
  const navigate = useNavigate();
  const theni = useMemo(() => matchMainCities('theni')[0]!, []);
  const chennai = useMemo(() => matchMainCities('chennai')[0]!, []);
  const scheduledAt = useMemo(tomorrowMorning, []);
  const { categories } = useRideCategories();
  const quote = useServerQuotes({ pickup: theni, drop: chennai, tripType: 'One Way', scheduledAt, brand: 'nesam' });

  useSeo({
    title: 'Theni to Chennai Taxi | One Way Drop Fare',
    description: `Theni to Chennai one way taxi — about ${ROAD_KM} km, ${TIME}. Pickup from Theni, Bodi, Cumbum and Periyakulam. See the fare for each cab before you book.`,
    canonical: '/theni-to/chennai',
    schema: faqSchema(FAQS),
    breadcrumbs: [{ name: 'Home', path: '/' }, { name: 'Outstation Taxi', path: '/outstation-taxi' }, { name: 'Theni to Chennai', path: '/theni-to/chennai' }],
  });

  const cabs = categories.flatMap((c) => {
    const q = quote.data?.quotes.find((x) => x.categoryId === c.id && x.ok && x.fare);
    return q?.fare ? [{ c, q, total: q.fare.total }] : [];
  }).sort((a, b) => a.total - b.total);
  const km = Math.round(quote.data?.route.distanceKm ?? ROAD_KM);
  const extras = (cabs[0]?.q.breakup?.lines ?? []).filter((l) => l.treatment === 'extra' && l.key !== 'carrier');

  function book() {
    writeDraft({ ...emptyDraft(), tripType: 'One Way', pickup: theni, drop: chennai });
    navigate('/book', { state: { search: true } });
  }

  return (
    <div className="rd-page">
      <ContentHero eyebrow={`${km} km · ${TIME}`} title="Theni to Chennai One Way Taxi" breadcrumb="Theni to Chennai" intro="Door pickup in Theni district, drop at your address in Chennai.">
        <div className="content-cta">
          <button type="button" className="btn btn--primary btn--lg" onClick={book}>Book this trip</button>
          <a className="btn btn--secondary btn--lg" href={`tel:${SITE.phone}`}>Call {SITE.phoneDisplay}</a>
        </div>
      </ContentHero>

      <section className="band">
        <div className="wrap rd-narrow">
          <header className="sec-head"><h2>Theni to Chennai taxi fare</h2></header>
          {cabs.length ? (
            <ul className="rd-fares">
              {cabs.map(({ c, q, total }) => (
                <li key={c.id}>
                  <span><strong>{/^(suv|muv)$/i.test(c.name) ? c.name.toUpperCase() : c.name}</strong><small>{c.seats} seats{q.includedKm ? ` · ${Math.round(q.includedKm)} km included` : ''}</small></span>
                  <span className="rd-price">{q.strikeTotal ? <s>{formatINR(q.strikeTotal)}</s> : null}<strong>{formatINR(total)}</strong></span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="muted rd-center">{quote.status === 'loading' ? 'Getting today’s fares…' : `Call ${SITE.phoneDisplay} for today’s fare.`}</p>
          )}
          <p className="small muted rd-center">One way, daytime pickup. Your fare is confirmed when you book.</p>
          {extras.length ? (
            <div className="rd-extras">
              <h3>Not included in the fare</h3>
              <dl>{extras.map((l) => <div key={l.key}><dt>{l.label}</dt><dd>{l.detail}</dd></div>)}</dl>
            </div>
          ) : null}
        </div>
      </section>

      <section className="band band--surface">
        <div className="wrap rd-narrow">
          <header className="sec-head"><h2>Route</h2></header>
          <ol className="rd-via">{VIA.map((p) => <li key={p}>{p}</li>)}</ol>
          <div className="rd-cols">
            <div>
              <h3>Pickup areas</h3>
              <ul>{PICKUPS.map((p) => <li key={p}>{p}</li>)}</ul>
            </div>
            <div>
              <h3>Drop points in Chennai</h3>
              <ul>{DROPS.map((p) => <li key={p}>{p}</li>)}</ul>
            </div>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap rd-narrow rd-center" lang="ta">
          <h2>தேனியிலிருந்து சென்னை டாக்ஸி</h2>
          <p>தேனியிலிருந்து சென்னைக்கு ஒரு வழி டாக்ஸி. சுமார் {km} கி.மீ. தூரம், பயண நேரம் 8 முதல் 9 மணி. தேனி, போடி, கம்பம், பெரியகுளம், ஆண்டிபட்டி, சின்னமனூர் பகுதிகளில் இருந்து ஏற்றிச் செல்கிறோம். முன்பதிவுக்கு <a href={`tel:${SITE.phone}`}>{SITE.phoneDisplay}</a>.</p>
        </div>
      </section>

      <section className="band band--surface">
        <div className="wrap">
          <header className="sec-head"><h2>Theni to Chennai — FAQs</h2></header>
          <FaqAccordion items={FAQS} />
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <header className="sec-head"><h2>Other routes from Theni</h2></header>
          <div className="route-grid">
            {ROUTES.slice(0, 4).map((r) => (
              <Link key={r.slug} to={`/theni-to/${r.slug}`} className="route-card">
                <span>Theni &rarr; {r.destination}<small>{r.distanceKm} km</small></span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
