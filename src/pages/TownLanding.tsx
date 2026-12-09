import { Link, Navigate, useParams } from 'react-router-dom';
import { useSeo } from '@/lib/seo';
import { townSeo } from '@/seo/pages';
import { ContentHero } from '@/components/ContentHero';
import { FaqAccordion } from '@/components/FaqAccordion';
import { findTown, townFaqs, TOWNS } from '@/data/townsData';
import { telHref } from '@/lib/contact';
import { SUPPORT_PHONE_DISPLAY } from '@core/config/constants';

export function TownLandingPage() {
  const { slug = '' } = useParams();
  const town = findTown(slug);

  useSeo(town ? townSeo(town) : { title: 'Place not found', noindex: true });

  if (!town) return <Navigate to="/local-taxi" replace />;

  const faqs = townFaqs(town);
  const near = town.near.flatMap((s) => TOWNS.filter((t) => t.slug === s));

  return (
    <div>
      <ContentHero
        eyebrow={`${town.ta} · ${town.name}`}
        title={`Taxi in ${town.name}`}
        breadcrumb={`Taxi in ${town.name}`}
        intro={`Call taxi, hourly rental, one-way drop and outstation cabs in ${town.name}. Booked in minutes, fare shown before you confirm, 24 hours a day.`}
      >
        <div className="content-cta">
          <Link to="/book" className="btn btn--primary btn--lg">Book a taxi in {town.name}</Link>
          <a href={telHref()} className="btn btn--ghost btn--lg">Call {SUPPORT_PHONE_DISPLAY}</a>
        </div>
      </ContentHero>

      <section className="band">
        <div className="wrap feature-row">
          <div className="prose">
            <h2>Taxi service in {town.name}</h2>
            <p>{town.intro}</p>
            <p lang="ta">{town.ta}-ல் இருந்து டாக்ஸி வேண்டுமா? உள்ளூர் பயணம், மணி நேர வாடகை, ஒருவழி டிராப், வெளியூர் பயணம் அனைத்துக்கும் இங்கே முன்பதிவு செய்யலாம்.</p>
            <h2>Popular trips from {town.name}</h2>
            <ul>
              {town.trips.map((t) => (
                <li key={t.route}><Link to={`/theni-to/${t.route}`}>{town.name} to {t.label} taxi</Link></li>
              ))}
            </ul>
          </div>

          <aside className="card card--pad">
            <h3>Pickup points in {town.name}</h3>
            <ul className="small" style={{ margin: '10px 0 0', paddingLeft: 18 }}>
              {town.pickups.map((p) => <li key={p}>{p}</li>)}
            </ul>
            <p className="small muted" style={{ marginTop: 12 }}>Near {town.name}: {town.nearby.join(', ')}.</p>
            <Link to="/book" className="btn btn--primary btn--block" style={{ marginTop: 16 }}>Get my fare</Link>
          </aside>
        </div>
      </section>

      <section className="band band--surface">
        <div className="wrap">
          <header className="sec-head"><h2>Taxi in {town.name} — FAQs</h2></header>
          <FaqAccordion items={faqs} />
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <header className="sec-head"><h2>Also serving nearby</h2></header>
          <div className="route-grid">
            {near.map((t) => (
              <Link key={t.slug} to={`/taxi-in/${t.slug}`} className="route-card">
                <span>Taxi in {t.name}<small>{t.ta}</small></span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
