import { Link, Navigate, useParams } from 'react-router-dom';
import { useSeo } from '@/lib/seo';
import { landingSeo } from '@/seo/pages';
import { ContentHero } from '@/components/ContentHero';
import { FaqAccordion } from '@/components/FaqAccordion';
import { findLanding, landingByPath, landingPath, type LandingPage as Landing } from '@/data/landingData';
import { telHref } from '@/lib/contact';
import { SUPPORT_PHONE_DISPLAY } from '@core/config/constants';

/** One component for the vehicle pages (/car/:slug) and the occasion pages (/taxi-for/:slug). */
export function LandingPage({ group }: { group: Landing['group'] }) {
  const { slug = '' } = useParams();
  const page = findLanding(group, slug);

  useSeo(page ? landingSeo(page) : { title: 'Page not found', noindex: true });

  if (!page) return <Navigate to="/local-taxi" replace />;

  const related = page.related.flatMap((r) => landingByPath(r) ?? []);

  return (
    <div>
      <ContentHero eyebrow={page.eyebrow} title={page.h1} breadcrumb={page.name} intro={page.intro}>
        <div className="content-cta">
          <Link to="/book" className="btn btn--primary btn--lg">Book now</Link>
          <a href={telHref()} className="btn btn--ghost btn--lg">Call {SUPPORT_PHONE_DISPLAY}</a>
        </div>
      </ContentHero>

      <section className="band">
        <div className="wrap feature-row">
          <div className="prose">
            <p lang="ta">{page.taLine}</p>
            {page.sections.map((s) => (
              <div key={s.h}>
                <h2>{s.h}</h2>
                {s.p.map((t) => <p key={t}>{t}</p>)}
              </div>
            ))}
            <h2>Popular trips from Theni</h2>
            <ul>
              {page.trips.map((t) => (
                <li key={t.route}><Link to={`/theni-to/${t.route}`}>Theni to {t.label} taxi</Link></li>
              ))}
            </ul>
          </div>

          <aside className="card card--pad">
            <h3>Good for</h3>
            <ul className="small" style={{ margin: '10px 0 0', paddingLeft: 18 }}>
              {page.points.map((p) => <li key={p}>{p}</li>)}
            </ul>
            <p className="small muted" style={{ marginTop: 12 }}>The fare for your exact trip is shown before you confirm. Nothing is charged when you book.</p>
            <Link to="/book" className="btn btn--primary btn--block" style={{ marginTop: 16 }}>Get my fare</Link>
          </aside>
        </div>
      </section>

      <section className="band band--surface">
        <div className="wrap">
          <header className="sec-head"><h2>{page.name} — FAQs</h2></header>
          <FaqAccordion items={page.faqs} />
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <header className="sec-head"><h2>You may also need</h2></header>
          <div className="route-grid">
            {related.map((r) => (
              <Link key={r.slug} to={landingPath(r)} className="route-card">
                <span>{r.name}<small>{r.ta}</small></span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
