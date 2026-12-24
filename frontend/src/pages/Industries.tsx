import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { ArrowUpRight } from 'lucide-react';
import { INDUSTRIES } from '@/data/industries';
import { getActiveIndustries } from '@/services/industry.service';
import { getPublicPagesConfig } from '@/services/pages.service';
import { decorateIndustry } from '@/data/industry.adapter';
import { mergePagesCmsConfig, DEFAULT_INDUSTRIES_LANDING_CMS } from '@/types/pagesCms';
import { seoFromItem } from '@/lib/seoAdmin';
import { PageSeo } from '@/components/common/PageSeo';
import { buildCanonical } from '@/lib/seoResolve';
import { CtaBand, Eyebrow, PageHero, SectionHead, TvPage } from '@/components/tv/Primitives';
import { Reveal } from '@/components/tv/Reveal';
import { PillarGlyph } from '@/components/tv/Art';
import { plain } from '@/components/tv/CaseStudies';
import { PILLARS } from '@/components/tv/content';
import '@/components/tv/pages.css';
import { IndustryOrbit } from '@/components/tv/PageArt';

const LENS = [
  { title: 'Understand the sector', body: 'Customers, regulation, buying cycles and competitive dynamics differ by sector. We start by learning how this market actually works.' },
  { title: 'Adapt the pillars', body: 'Build, position and scale are applied to the sector’s realities — compliance needs, trust signals, channels and operational constraints.' },
  { title: 'Build on what works', body: 'We extend the systems and relationships a business already has, rather than replacing them for the sake of change.' },
];

export const Industries = () => {
  const { data: pagesConfigApi } = useQuery({ queryKey: ['pages-config'], queryFn: getPublicPagesConfig });
  const landing = mergePagesCmsConfig(pagesConfigApi).industriesLanding;

  const { data: apiIndustries, isLoading } = useQuery({ queryKey: ['activeIndustries'], queryFn: () => getActiveIndustries(), retry: 2 });

  const industries = useMemo(() => {
    if (Array.isArray(apiIndustries) && apiIndustries.length > 0) {
      const decorated = apiIndustries.map((item) => decorateIndustry(item)).filter((item) => item !== null);
      if (decorated.length > 0) return decorated;
    }
    return [...INDUSTRIES];
  }, [apiIndustries]);

  return (
    <TvPage>
      <PageSeo
        seo={seoFromItem(landing as unknown as Record<string, unknown>)}
        defaults={{
          title: landing.seoTitle || DEFAULT_INDUSTRIES_LANDING_CMS.seoTitle || 'Industries | TechVistar',
          description: landing.seoDescription || 'The sectors and business environments TechVistar works with, and how we adapt build, position and scale to each.',
          url: buildCanonical('/industries'),
        }}
      />
      <PageHero
        eyebrow="Industries"
        title="Built for the realities of each sector."
        lead="Every sector has its own customers, constraints and pace of change. We apply the same three pillars — adapted to the environment each business operates in."
        aside={<IndustryOrbit names={industries.map((ind) => ind.title)} />}
      />

      <section className="tv-section tv-section--white" aria-labelledby="lens-title">
        <div className="tv-wrap">
          <SectionHead eyebrow="Our sector lens" id="lens-title" title="How we approach a new sector." split
            lead="Sector knowledge matters, but so does a disciplined way of acquiring it. Each engagement follows the same lens." />
          <ul className="ip-principles ip-principles--3">
            {LENS.map((l, i) => (
              <Reveal as="li" key={l.title} delay={i * 80}>
                <span className="tv-index">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="tv-h3">{l.title}</h3>
                <p>{l.body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section id="all-industries" className="tv-section tv-section--paper" aria-labelledby="sectors-title">
        <div className="tv-wrap">
          <SectionHead eyebrow="Sectors" id="sectors-title" title="Where we work." split
            lead="Each sector page sets out the challenges we focus on, the capabilities involved and related work where it has been published." />
          {isLoading ? (
            <div className="ip-cards" aria-busy="true">
              {Array.from({ length: 6 }, (_, i) => <div key={i} className="ip-card"><div className="tv-skel" style={{ height: 140 }} /></div>)}
            </div>
          ) : (
            <div className="ip-cards">
              {industries.map((ind, i) => {
                const challenge = ind.challenges?.[0]?.title;
                return (
                  <Reveal as="article" key={ind.slug} delay={(i % 3) * 80} className="ip-card">
                    <span className="tv-index">{String(i + 1).padStart(2, '0')}</span>
                    <h3 className="tv-h3"><Link to={`/industries/${ind.slug}`}>{ind.title}</Link></h3>
                    <p>{plain(ind.shortDescription || ind.description, 160)}</p>
                    {challenge ? <p className="tv-small"><strong style={{ color: 'var(--tv-text)' }}>Focus: </strong>{plain(challenge, 80)}</p> : null}
                    <span className="ip-card__foot" aria-hidden>Explore sector <ArrowUpRight /></span>
                  </Reveal>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <section className="tv-section tv-section--white" aria-labelledby="pillars-sector-title">
        <div className="tv-wrap tv-split">
          <Reveal>
            <Eyebrow>Across every sector</Eyebrow>
            <h2 id="pillars-sector-title" className="tv-h2 tv-balance tv-mt-s">The same three pillars, applied differently.</h2>
          </Reveal>
          <div className="ip-svc" style={{ marginTop: 0 }}>
            <ul>
              {PILLARS.map((p) => (
                <li key={p.key}>
                  <Link to={`/services#${p.key}`}>
                    <span className="ip-svc__title" style={{ display: 'flex', alignItems: 'center', gap: 14 }}><PillarGlyph kind={p.key} className="ip-mini" />{p.name}</span>
                    <span className="ip-svc__sum">{p.summary}</span>
                    <ArrowUpRight aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CtaBand
        title="Operating in a sector not listed here?"
        lead="The pillars travel well. Tell us about your market and we will be clear about where we can help and where we cannot."
        cta="Start a Conversation"
      />
    </TvPage>
  );
};

export default Industries;
