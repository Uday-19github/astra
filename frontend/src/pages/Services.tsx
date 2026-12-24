import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { ArrowUpRight } from 'lucide-react';
import { getActiveServices } from '@/services/services.service';
import { getActiveIndustries } from '@/services/industry.service';
import { getServicesCmsConfig } from '@/services/servicesCmsConfig.service';
import { PageSeo } from '@/components/common/PageSeo';
import { buildCanonical } from '@/lib/seoResolve';
import { mergeServicesCmsConfig } from '@/types/servicesCms';
import { CtaBand, Eyebrow, PageHero, SectionHead, TextLink, TvPage } from '@/components/tv/Primitives';
import { Reveal } from '@/components/tv/Reveal';
import { PillarGlyph } from '@/components/tv/Art';
import { plain } from '@/components/tv/CaseStudies';
import { PILLARS, pillarForService, type PillarKey } from '@/components/tv/content';
import '@/components/tv/pages.css';
import { ServicesArt } from '@/components/tv/PageArt';
import { PillarScene } from '@/components/home/HomeArt';

const SCENARIOS: Array<{ title: string; body: string; uses: PillarKey[] }> = [
  { title: 'Launching a new venture', body: 'A first product, a credible brand and a launch plan, built together so the story and the product match.', uses: ['build', 'position', 'scale'] },
  { title: 'Repositioning an established business', body: 'A sharper market position and identity, carried through the website, sales materials and customer experience.', uses: ['position', 'build'] },
  { title: 'Building a repeatable growth engine', body: 'Acquisition channels, conversion paths and automation designed as one system and improved with evidence.', uses: ['scale', 'build'] },
  { title: 'Entering a new market or segment', body: 'Positioning for a new audience, the product changes it needs and the channels to reach it.', uses: ['position', 'scale'] },
  { title: 'Modernising operations', body: 'Replacing manual work and disconnected tools with systems that let the business grow without adding overhead.', uses: ['build', 'scale'] },
];

const LEGACY_TITLES = /^our services \| tech/i;

const Services = () => {
  const { data: cmsConfigApi } = useQuery({ queryKey: ['servicesCmsConfig'], queryFn: getServicesCmsConfig, staleTime: 300000 });
  const landing = mergeServicesCmsConfig(cmsConfigApi).landing;
  const { data: apiServices, isPending } = useQuery({ queryKey: ['activeServices'], queryFn: () => getActiveServices(), retry: false, staleTime: 300000 });
  const { data: apiIndustries } = useQuery({ queryKey: ['activeIndustries'], queryFn: () => getActiveIndustries() });

  const grouped = useMemo(() => {
    const g: Record<PillarKey, Array<{ title: string; slug: string; summary: string }>> = { build: [], position: [], scale: [] };
    (Array.isArray(apiServices) ? apiServices : [])
      .filter((s) => s?.slug)
      .sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0))
      .forEach((s) => g[pillarForService(s)].push({ title: s.title, slug: s.slug, summary: plain(s.shortDescription || s.overview, 150) }));
    return g;
  }, [apiServices]);

  const industries = (Array.isArray(apiIndustries) ? apiIndustries : []).filter((i) => i?.slug).sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0));
  const seoTitle = landing.seoTitle && !LEGACY_TITLES.test(landing.seoTitle) ? landing.seoTitle : 'What We Do | TechVistar';

  return (
    <TvPage>
      <PageSeo
        seo={{ ...landing, seoTitle }}
        defaults={{
          title: seoTitle,
          description: 'How TechVistar helps businesses build, position and scale: product and technology, brand and market presence, and growth execution in one partnership.',
          url: buildCanonical('/services'),
        }}
      />
      <PageHero
        eyebrow="What we do"
        title="We help businesses build, position and scale."
        lead="Technology, brand and growth capabilities brought together around one objective: a stronger business. Each engagement combines what the moment requires — nothing sold in isolation."
        aside={<ServicesArt />}
      >
        <nav className="ip-pillnav" aria-label="Pillars">
          {PILLARS.map((p) => (
            <a key={p.key} href={`#${p.key}`} className={`ip-pillnav__item ip-pillnav__item--${p.key}`}>
              <PillarGlyph kind={p.key} />
              <span><small>{p.index}</small>{p.name}</span>
              <em>{p.verb}</em>
            </a>
          ))}
        </nav>
      </PageHero>

      {PILLARS.map((p, idx) => {
        const services = grouped[p.key];
        return (
          <section key={p.key} id={p.key} className={`tv-section ${idx % 2 ? 'tv-section--paper' : 'tv-section--white'} ip-pillar ip-pillar--${p.key}`} aria-labelledby={`${p.key}-title`}>
            <div className="tv-wrap tv-split">
              <div className="tv-sticky">
                <Reveal>
                  <div className="ip-pillar__scene"><span className="tv-index">{p.index}</span><PillarScene kind={p.key} /></div>
                  <p className="ip-pillar__name">{p.name}</p>
                  <h2 id={`${p.key}-title`} className="tv-h2 tv-balance">{p.verb}.</h2>
                  <p className="tv-lead tv-pretty ip-pillar__value">{p.value}</p>
                  <div className="ip-outcomes">
                    <p className="ip-label">What it changes</p>
                    <ul>{p.outcomes.map((o) => <li key={o}>{o}</li>)}</ul>
                  </div>
                </Reveal>
              </div>
              <div>
                <Reveal className="ip-caps">
                  <p className="ip-label">Capabilities</p>
                  <ul className="ip-caps__grid">
                    {p.capabilities.map((c, i) => (
                      <li key={c}><span className="tv-index">{String(i + 1).padStart(2, '0')}</span>{c}</li>
                    ))}
                  </ul>
                </Reveal>
                <Reveal className="ip-svc" delay={100}>
                  <p className="ip-label">Services in this pillar</p>
                  {isPending ? (
                    <div className="ip-svc__skel" aria-busy="true"><div className="tv-skel" /><div className="tv-skel" /><div className="tv-skel" /></div>
                  ) : services.length ? (
                    <ul>
                      {services.map((s) => (
                        <li key={s.slug}>
                          <Link to={`/services/${s.slug}`}>
                            <span className="ip-svc__title">{s.title}</span>
                            {s.summary ? <span className="ip-svc__sum">{s.summary}</span> : null}
                            <ArrowUpRight aria-hidden />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="tv-small">Detailed service pages for this pillar are being prepared. <Link to="/contact" className="tv-link">Talk to us directly</Link></p>
                  )}
                </Reveal>
              </div>
            </div>
          </section>
        );
      })}

      <section className="tv-section tv-section--white ip-together" aria-labelledby="together-title">
        <div className="tv-wrap">
          <SectionHead
            eyebrow="How capabilities work together"
            id="together-title"
            title="Most growth challenges span more than one pillar."
            lead="That is why the pillars sit in one partnership. A typical engagement combines two or three, sequenced by priority."
            split
            wide
          />
          <Reveal className="ip-matrix" role="table" aria-label="Business situations and the pillars they involve">
            <div className="ip-matrix__head" role="row">
              <span role="columnheader">Business situation</span>
              {PILLARS.map((p) => <span key={p.key} role="columnheader" className={`ip-matrix__col ip-matrix__col--${p.key}`}>{p.name}</span>)}
            </div>
            {SCENARIOS.map((s) => (
              <div key={s.title} className="ip-matrix__row" role="row">
                <div role="cell"><h3 className="tv-h4">{s.title}</h3><p>{s.body}</p></div>
                {PILLARS.map((p) => (
                  <span key={p.key} role="cell" className={`ip-matrix__dot ip-matrix__dot--${p.key}`} data-on={s.uses.includes(p.key)}>
                    <span className="tv-sr">{s.uses.includes(p.key) ? `${p.name}: involved` : `${p.name}: not typically involved`}</span>
                  </span>
                ))}
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="tv-section tv-section--paper" aria-labelledby="sectors-title">
        <div className="tv-wrap tv-split">
          <Reveal>
            <Eyebrow>Industries &amp; use cases</Eyebrow>
            <h2 id="sectors-title" className="tv-h2 tv-balance tv-mt-s">Applied across different business environments.</h2>
            <p className="tv-lead tv-mt-s">The same three pillars adapt to the realities of each sector — its customers, regulation and pace of change.</p>
            <div className="tv-mt-m"><TextLink to="/industries">Explore industries</TextLink></div>
          </Reveal>
          <Reveal delay={100}>
            {industries.length ? (
              <ul className="ip-index">
                {industries.map((i, n) => (
                  <li key={i.slug}>
                    <Link to={`/industries/${i.slug}`}><span className="tv-index">{String(n + 1).padStart(2, '0')}</span>{i.title}<ArrowUpRight aria-hidden /></Link>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="tv-placeholder"><strong>Industry pages</strong><p className="tv-small">Sector pages published in the CMS are listed here.</p></div>
            )}
          </Reveal>
        </div>
      </section>

      <CtaBand title="Not sure where to start?" lead="Tell us where the business is today and where it needs to go. We will help you decide what to build, position or scale first." cta="Start a Conversation" secondary={{ label: 'Our approach', to: '/approach' }} />
    </TvPage>
  );
};

export default Services;
