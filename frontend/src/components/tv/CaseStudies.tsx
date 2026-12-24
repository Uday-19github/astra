import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { ArrowUpRight } from 'lucide-react';
import { getActiveProjects } from '@/services/portfolio.service';
import { getActiveServices } from '@/services/services.service';
import { decorateProject, type Project } from '@/data/projects';
import { cn } from '@/lib/utils';
import { Reveal } from './Reveal';
import './cases.css';
import type { ClientProject } from '@/data/clientProjects';
import type { PillarKey } from './content';

/** Strip HTML from CMS rich text and shorten to a readable excerpt. */
export function plain(text: string | undefined, max = 220): string {
  const s = (text || '').replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
  if (s.length <= max) return s;
  return s.slice(0, s.lastIndexOf(' ', max)).replace(/[,;:.]$/, '') + '…';
}

export function useProjects() {
  const query = useQuery({ queryKey: ['activeProjects'], queryFn: getActiveProjects });
  const projects = useMemo(
    () => (Array.isArray(query.data) ? query.data.map(decorateProject).filter((p): p is Project => Boolean(p?.slug)) : []),
    [query.data],
  );
  return { ...query, projects };
}

export function useServiceNames() {
  const { data } = useQuery({ queryKey: ['activeServices'], queryFn: () => getActiveServices() });
  return useMemo(() => {
    const map = new Map<string, string>();
    (Array.isArray(data) ? data : []).forEach((s) => s?.slug && map.set(s.slug, s.title));
    return map;
  }, [data]);
}

/** Editorial case-study entry. Only fields present in the CMS are shown — nothing is inferred. */
export function CaseEntry({ project, services, layout = 'stack', delay = 0 }: {
  project: Project;
  services: Map<string, string>;
  layout?: 'feature' | 'stack';
  delay?: number;
}) {
  const capabilities = (project.serviceSlugs || []).map((s) => services.get(s)).filter(Boolean) as string[];
  const tags = capabilities.length ? capabilities : (project.technologies || []).slice(0, 4);
  const challenge = plain(project.challenges?.[0] || '', 180);
  const approach = plain(project.description || project.longDescription, layout === 'feature' ? 260 : 170);
  const deliverables = (project.keyFeatures || []).slice(0, 3);
  const outcomes = (project.stats || []).filter((s) => s?.value && s?.label).slice(0, 3);
  const meta = [project.client, project.industry || project.category].filter(Boolean);

  return (
    <Reveal as="article" delay={delay} className={cn('tv-case', `tv-case--${layout}`)}>
      <Link to={`/work/${project.slug}`} className="tv-case__media tv-media" aria-label={`Read case study: ${project.title}`} tabIndex={-1}>
        {project.thumbnail ? <img src={project.thumbnail} alt="" loading="lazy" decoding="async" /> : null}
      </Link>
      <div className="tv-case__body">
        {meta.length ? <p className="tv-case__meta">{meta.join('  ·  ')}</p> : null}
        <h3 className="tv-h3 tv-case__title">
          <Link to={`/work/${project.slug}`}>{project.title}<ArrowUpRight aria-hidden /></Link>
        </h3>
        <dl className="tv-case__facts">
          {challenge ? (<div><dt>Challenge</dt><dd>{challenge}</dd></div>) : null}
          {approach ? (<div><dt>Our approach</dt><dd>{approach}</dd></div>) : null}
          {layout === 'feature' && deliverables.length ? (
            <div><dt>Deliverables</dt><dd><ul>{deliverables.map((d) => <li key={d}>{plain(d, 90)}</li>)}</ul></dd></div>
          ) : null}
        </dl>
        {outcomes.length ? (
          <div className="tv-case__outcomes" aria-label="Reported outcomes">
            {outcomes.map((o) => (
              <div key={o.label}><strong>{o.value}</strong><span>{o.label}</span></div>
            ))}
          </div>
        ) : null}
        {tags.length ? <div className="tv-tags">{tags.slice(0, 5).map((t) => <span key={t} className="tv-tag">{t}</span>)}</div> : null}
      </div>
    </Reveal>
  );
}

/** Clearly marked slot for a case study that has not been published yet. */
export function CasePlaceholder({ n }: { n: number }) {
  return (
    <div className="tv-placeholder tv-case-ph">
      <strong>Case study {String(n).padStart(2, '0')} — to be published</strong>
      <p className="tv-small">
        Client, industry, challenge, approach, capabilities, deliverables and verified outcomes appear here once a project
        is published in the CMS portfolio.
      </p>
    </div>
  );
}

/* ---------- Client engagements (verified, from src/data/clientProjects) ---------- */

export const CLIENT_SERVICE: Record<string, { label: string; pillar: PillarKey }> = {
  'web-development': { label: 'Website Development', pillar: 'build' },
  'marketplace-design': { label: 'Marketplace Design', pillar: 'build' },
  branding: { label: 'Brand Identity', pillar: 'position' },
  'brand-strategy': { label: 'Brand Strategy', pillar: 'position' },
  'digital-presence': { label: 'Digital Presence', pillar: 'position' },
  'digital-marketing': { label: 'Digital Marketing', pillar: 'scale' },
};

export function clientPillar(item: ClientProject): PillarKey {
  return CLIENT_SERVICE[item.service]?.pillar || 'position';
}

function clientHref(item: ClientProject): { href: string; label: string } {
  if ('website' in item && item.website) return { href: item.website, label: 'Visit website' };
  if ('instagram' in item && item.instagram) return { href: `https://www.instagram.com/${item.instagram}/`, label: 'View on Instagram' };
  return { href: `https://www.instagram.com/tech_vistar/p/${'post' in item ? item.post : ''}/`, label: 'View the work' };
}

export function ClientEntry({ item, layout = 'stack', delay = 0 }: { item: ClientProject; layout?: 'feature' | 'stack'; delay?: number }) {
  const service = CLIENT_SERVICE[item.service] || { label: item.service.replace(/-/g, ' '), pillar: 'position' as PillarKey };
  const link = clientHref(item);
  const avatar = 'avatar' in item ? item.avatar : undefined;
  return (
    <Reveal as="article" delay={delay} className={cn('tv-case', 'tv-client', `tv-case--${layout}`)}>
      <a href={link.href} target="_blank" rel="noopener noreferrer" className="tv-client__media" tabIndex={-1} aria-hidden>
        {avatar ? (
          <span className="tv-client__avatar">
            <img src={item.logo} alt="" loading="lazy" decoding="async"
              style={{ transform: `scale(${120 / avatar.size}) translate(-${avatar.x}px, -${avatar.y}px)` }} />
          </span>
        ) : (
          <img src={item.logo} alt="" loading="lazy" decoding="async" />
        )}
      </a>
      <div className="tv-case__body">
        <p className="tv-case__meta">{item.industry}  ·  <span className={`tv-client__pillar tv-client__pillar--${service.pillar}`}>{service.pillar}</span></p>
        <h3 className="tv-h3 tv-case__title">
          <a href={link.href} target="_blank" rel="noopener noreferrer">
            {item.name}<ArrowUpRight aria-hidden /><span className="tv-sr"> — {link.label} (opens in a new tab)</span>
          </a>
        </h3>
        <dl className="tv-case__facts">
          <div><dt>Engagement</dt><dd>{item.summary}</dd></div>
          <div><dt>Capability</dt><dd>{service.label}</dd></div>
        </dl>
      </div>
    </Reveal>
  );
}
