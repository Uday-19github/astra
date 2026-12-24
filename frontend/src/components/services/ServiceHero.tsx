import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Check } from 'lucide-react';
import { Service, getServiceHeroImage } from '@/data/services';
import './directory.css';

export function ServiceHero({ service }: { service: Service }) {
  return (
    <section className="service-lead border-b border-slate-200 pt-24 md:pt-32 pb-12 md:pb-16">
      <div className="mx-auto w-[88%] max-w-[1320px]">
        <Link to="/services" className="inline-flex gap-2 items-center text-blue-700 font-semibold">
          <ArrowLeft size={18}/> All services
        </Link>
        <div className="grid items-center gap-10 md:grid-cols-[1.35fr_1fr] mt-8">
          <div className="min-w-0 space-y-6">
            <span className="dir-label">{service.category}</span>
            <h1>{service.title}</h1>
            <p className="text-lg text-slate-600 leading-relaxed">{service.heroTagline?.trim() || service.shortDescription}</p>
            {!!service.benefits?.length && <ul className="space-y-2">
              {service.benefits.map((item,i) => <li key={i} className="flex gap-3 items-start">
                <Check size={18} aria-hidden className="text-blue-700 shrink-0 mt-1"/>{item}
              </li>)}
            </ul>}
            <Link className="inline-flex items-center rounded-full gap-3 px-6 py-4 text-white bg-[var(--brand-button)] hover:bg-blue-900 font-semibold"
              to={'/contact?service='+encodeURIComponent(service.slug)}>
              Start a project <ArrowUpRight size={18}/>
            </Link>
          </div>
          <img src={getServiceHeroImage(service)} alt="" className="w-full object-contain max-h-[420px] aspect-[5/4]"/>
        </div>
      </div>
    </section>
  );
}
