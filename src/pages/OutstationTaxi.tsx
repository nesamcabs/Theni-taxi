import { Link } from 'react-router-dom';
import { useSeo } from '@/lib/seo';
import { OUTSTATION_SEO } from '@/seo/pages';
import { faqSchema } from '@/seo/site';
import { OUTSTATION_FAQS as FAQS } from '@/seo/faqs';
import { ContentHero } from '@/components/ContentHero';
import { FaqAccordion } from '@/components/FaqAccordion';
import { ROUTES } from '@/data/routesData';
import { LANDING_PAGES, landingPath } from '@/data/landingData';

export function OutstationTaxiPage() {
  useSeo(OUTSTATION_SEO);

  return (
    <div>
      <ContentHero eyebrow="Beyond Theni district" title="Outstation Taxi from Theni" breadcrumb="Outstation Taxi"
        intro="One-way drop taxis and round trips to Madurai, Kodaikanal, Munnar, Coimbatore, Trichy, Rameswaram and more — highway and ghat-road drivers who know the way.">
        <div className="content-cta">
          <Link to="/book" className="btn btn--primary btn--lg">Book outstation taxi</Link>
        </div>
      </ContentHero>

      <section className="band">
        <div className="wrap">
          <header className="sec-head">
            <span className="eyebrow">Choose your route</span>
            <h2>Popular outstation routes from Theni</h2>
          </header>
          <div className="route-grid">
            {ROUTES.map((r) => (
              <Link key={r.slug} to={`/theni-to/${r.slug}`} className="route-card">
                <span>Theni &rarr; {r.destination}<small>{r.distanceKm} km &middot; from &#8377;{r.sedanFareFrom}</small></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="band band--surface">
        <div className="wrap">
          <header className="sec-head"><h2>Choose your car, or the occasion</h2></header>
          <div className="route-grid">
            {LANDING_PAGES.map((p) => (
              <Link key={p.slug} to={landingPath(p)} className="route-card">
                <span>{p.name}<small>{p.ta}</small></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="band band--surface">
        <div className="wrap feature-row">
          <div>
            <h2>One-way or round trip — your choice</h2>
            <p className="muted" style={{ marginTop: 10 }}>
              Dropping somewhere and flying back, or need the same cab for the whole trip? Pick one-way for a single drop
              with no return charge, or round trip when you want one driver and car for the entire journey, including
              waiting time at your destination.
            </p>
          </div>
          <div className="feature-list">
            <div className="feature-list__item">
              <span className="feature-list__icon">01</span>
              <div><h4>One-way drop</h4><p>Pay only for the distance travelled — no empty-return charge added.</p></div>
            </div>
            <div className="feature-list__item">
              <span className="feature-list__icon">02</span>
              <div><h4>Round trip</h4><p>One car and driver for the whole journey, including stops along the way.</p></div>
            </div>
            <div className="feature-list__item">
              <span className="feature-list__icon">03</span>
              <div><h4>Interstate trips</h4><p>Munnar and Thekkady trips into Kerala are handled, permit included.</p></div>
            </div>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <header className="sec-head"><h2>Outstation taxi FAQs</h2></header>
          <FaqAccordion items={FAQS} />
        </div>
      </section>
    </div>
  );
}
