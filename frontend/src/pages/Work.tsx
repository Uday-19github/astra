import { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { clientProjects } from '@/data/clientProjects';
import { getPublicPagesConfig } from '@/services/pages.service';
import { mergePagesCmsConfig, DEFAULT_PAGES_CMS_CONFIG } from '@/types/pagesCms';
import { seoFromItem } from '@/lib/seoAdmin';
import { PageSeo } from '@/components/common/PageSeo';
import { buildCanonical } from '@/lib/seoResolve';
import { CtaBand, PageHero, SectionHead, TvPage } from '@/components/tv/Primitives';
import { CaseEntry, ClientEntry, clientPillar, useProjects, useServiceNames } from '@/components/tv/CaseStudies';
import { PILLARS, type PillarKey } from '@/components/tv/content';
import '@/components/tv/pages.css';
import { WorkTrail } from '@/components/tv/PageArt';

type Filter = 'all' | PillarKey;

const Work = () => {
  const { data: pagesConfigApi } = useQuery({ queryKey: ['pages-config'], queryFn: getPublicPagesConfig });
  const landing = mergePagesCmsConfig(pagesConfigApi).portfolioLanding;
  const { projects, isLoading, isError } = useProjects();
  const services = useServiceNames();
  const [filter, setFilter] = useState<Filter>('all');

  const counts = useMemo(() => {
    const c: Record<PillarKey, number> = { build: 0, position: 0, scale: 0 };
    clientProjects.forEach((p) => { c[clientPillar(p)] += 1; });
    return c;
  }, []);
  const clients = filter === 'all' ? clientProjects : clientProjects.filter((p) => clientPillar(p) === filter);
  const ordered = useMemo(() => [...projects].sort((a, b) => Number(b.featured) - Number(a.featured)), [projects]);

  return (
    <TvPage>
      <PageSeo
        seo={seoFromItem(landing as unknown as Record<string, unknown>)}
        defaults={{
          title: landing.seoTitle || DEFAULT_PAGES_CMS_CONFIG.portfolioLanding.seoTitle || 'Our Work | TechVistar',
          description: landing.seoDescription || 'Selected TechVistar engagements across building, positioning and scaling businesses.',
          url: buildCanonical('/work'),
        }}
      />
      <PageHero
        eyebrow="Our work"
        title="Strategy in action, across real businesses."
        lead="Each engagement is presented with its context and the capability involved. Results are shown only where they have been measured and reported."
        aside={<WorkTrail />}
      />

      <section className="tv-section tv-section--white" aria-labelledby="clients-title">
        <div className="tv-wrap">
          <SectionHead eyebrow="Client engagements" id="clients-title" title="Building, positioning and scaling." split
            lead="Work for clients across manufacturing, professional services, e-commerce, technology and more." />
          <div className="ip-filters" role="group" aria-label="Filter engagements by pillar">
            <button type="button" className="ip-filter" aria-pressed={filter === 'all'} onClick={() => setFilter('all')}>
              All <span aria-hidden>· {clientProjects.length}</span>
            </button>
            {PILLARS.filter((p) => counts[p.key] > 0).map((p) => (
              <button key={p.key} type="button" className="ip-filter" aria-pressed={filter === p.key} onClick={() => setFilter(p.key)}>
                {p.name} <span aria-hidden>· {counts[p.key]}</span>
              </button>
            ))}
          </div>
          <p className="tv-sr" aria-live="polite">{clients.length} engagements shown</p>
          <div className="ip-workgrid">
            {clients.map((c, i) => <ClientEntry key={c.name} item={c} delay={(i % 3) * 80} />)}
          </div>
        </div>
      </section>

      {(isLoading || ordered.length > 0) && !isError ? (
        <section className="tv-section tv-section--paper" aria-labelledby="platforms-title">
          <div className="tv-wrap">
            <SectionHead eyebrow="Product & platform work" id="platforms-title" title="Products, platforms and prototypes." split
              lead="Software we have designed and engineered, with the challenge, approach and capabilities behind each." />
            {isLoading ? (
              <div className="ip-workgrid" aria-busy="true">
                {Array.from({ length: 3 }, (_, i) => <div key={i} className="tv-skel" style={{ height: 320 }} />)}
              </div>
            ) : (
              <div className="ip-casegrid">
                {ordered.map((p, i) => (
                  <CaseEntry key={p.slug} project={p} services={services} layout={i === 0 ? 'feature' : 'stack'} delay={(i % 2) * 100} />
                ))}
              </div>
            )}
          </div>
        </section>
      ) : null}

      <CtaBand title="Your venture could be next." lead="Tell us what you are building. We will show you how we would approach it." />
    </TvPage>
  );
};

export default Work;
