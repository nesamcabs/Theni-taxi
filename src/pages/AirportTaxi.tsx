import { Link } from 'react-router-dom';
import { useSeo } from '@/lib/seo';
import { AIRPORT_SEO } from '@/seo/pages';
import { faqSchema } from '@/seo/site';
import { AIRPORT_FAQS as FAQS } from '@/seo/faqs';
import { ContentHero } from '@/components/ContentHero';
import { FaqAccordion } from '@/components/FaqAccordion';

const AIRPORTS = [
  { name: 'Madurai Airport (IXM)', distance: '~85 km, 2 hrs', slug: 'madurai-airport' },
  { name: 'Coimbatore Airport (CJB)', distance: '~215 km, 4 hrs 45 min', slug: 'coimbatore' },
  { name: 'Tiruchirappalli Airport (TRZ)', distance: '~180 km, 4 hrs', slug: 'trichy' },
];

export function AirportTaxiPage() {
  useSeo(AIRPORT_SEO);

  return (
    <div>
      <ContentHero eyebrow="Flight-timed pickups" title="Airport Taxi from Theni" breadcrumb="Airport Taxi"
        intro="Reliable transfers to Madurai, Coimbatore and Tiruchirappalli airports, timed to your actual flight — not a fixed clock time.">
        <div className="content-cta">
          <Link to="/book" className="btn btn--primary btn--lg">Book airport taxi</Link>
        </div>
      </ContentHero>

      <section className="band">
        <div className="wrap">
          <header className="sec-head"><h2>Airports we serve from Theni</h2></header>
          <div className="grid grid--3">
            {AIRPORTS.map((a) => (
              <Link key={a.slug} to={`/theni-to/${a.slug}`} className="service-card">
                <h3>{a.name}</h3>
                <p>{a.distance}</p>
                <span className="service-card__link">See fare &amp; details &rarr;</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="band band--surface">
        <div className="wrap feature-row">
          <div>
            <h2>Why riders trust us for flight connections</h2>
          </div>
          <div className="feature-list">
            <div className="feature-list__item"><span className="feature-list__icon">&#9992;</span><div><h4>Flight tracking</h4><p>We watch your flight and adjust the pickup time automatically.</p></div></div>
            <div className="feature-list__item"><span className="feature-list__icon">&#128197;</span><div><h4>Advance scheduling</h4><p>Book up to 30 days ahead so your transfer is never a last-minute scramble.</p></div></div>
            <div className="feature-list__item"><span className="feature-list__icon">&#128100;</span><div><h4>Meet &amp; greet</h4><p>Your driver waits at arrivals with your name, ready to load your luggage.</p></div></div>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <header className="sec-head"><h2>Airport taxi FAQs</h2></header>
          <FaqAccordion items={FAQS} />
        </div>
      </section>
    </div>
  );
}
