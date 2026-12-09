import { Link } from 'react-router-dom';
import { useSeo } from '@/lib/seo';
import { FAQ_SEO } from '@/seo/pages';
import { faqSchema } from '@/seo/site';
import { GENERAL_FAQS as FAQS } from '@/seo/faqs';
import { ContentHero } from '@/components/ContentHero';
import { FaqAccordion } from '@/components/FaqAccordion';

export function FaqPage() {
  useSeo(FAQ_SEO);

  return (
    <div>
      <ContentHero eyebrow="Help" title="Frequently Asked Questions" breadcrumb="FAQ" intro="Everything riders usually ask us before their first trip." />
      <section className="band">
        <div className="wrap">
          <FaqAccordion items={FAQS} />
          <div className="content-cta" style={{ marginTop: 32 }}>
            <Link to="/contact" className="btn btn--secondary">Still have a question? Contact us</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
