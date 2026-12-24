import { ArrowUpRight } from 'lucide-react';
import type { ClientProject } from '@/data/clientProjects';

export function ClientProjects({ items }: { items: ClientProject[] }) {
  if (!items.length) return null;
  return (
    <section aria-labelledby="client-heading" className="bg-white border-b border-slate-200">
      <div className="mx-auto max-w-7xl px-6 py-12 sm:px-12 md:px-14 lg:px-16">
        <h2 id="client-heading" className="mb-8 text-3xl md:text-4xl font-semibold tracking-tight text-[var(--brand-primary)]">
          Client projects
        </h2>
        <div className="grid gap-x-10 gap-y-9 md:grid-cols-2 lg:grid-cols-3">
          {items.map(item => (
            <article key={item.name} className="flex flex-col items-start border-t border-slate-200 pt-3">
              <div className="flex h-32 w-full items-center justify-center">
                {item.avatar ? (
                  <div className="size-24 overflow-hidden rounded-full">
                    <img src={item.logo} alt="" loading="lazy" decoding="async" className="max-w-none origin-top-left"
                      style={{ transform: `scale(${96 / item.avatar.size}) translate(-${item.avatar.x}px, -${item.avatar.y}px)` }} />
                  </div>
                ) : item.logo ? <img src={item.logo} alt="" loading="lazy" decoding="async" className="max-h-24 w-48 max-w-full object-contain"/> :
                  <span aria-hidden="true" className="max-w-[14rem] text-center text-2xl font-semibold tracking-tight text-[var(--brand-primary)]">{item.name}</span>}
              </div>
              <div className="text-xs font-bold tracking-wide uppercase text-blue-700">{item.industry}</div>
              <h3 className="mt-2 text-xl font-semibold tracking-tight text-slate-900">{item.name}</h3>
              <p className="mb-4 mt-2 text-base leading-relaxed text-slate-600">{item.summary}</p>
              <a className="mt-auto inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-blue-700 hover:underline"
                href={item.website ?? (item.instagram
                  ? `https://www.instagram.com/${item.instagram}/`
                  : `https://www.instagram.com/tech_vistar/p/${item.post}/`)}
                target="_blank" rel="noopener noreferrer" aria-label={item.website
                  ? 'Visit website for '+item.name+' (opens in a new tab)'
                  : 'View on Instagram — '+item.name+' (opens in a new tab)'}>
                {item.website ? 'Visit website' : 'View on Instagram'} <ArrowUpRight size={16} aria-hidden/>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
