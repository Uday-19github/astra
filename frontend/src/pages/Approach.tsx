import { useEffect, useState } from 'react';
import { PageSeo } from '@/components/common/PageSeo';
import { buildCanonical } from '@/lib/seoResolve';
import { CtaBand, Eyebrow, PageHero, SectionHead, TvPage } from '@/components/tv/Primitives';
import { Reveal } from '@/components/tv/Reveal';
import { METHOD } from '@/components/tv/content';
import '@/components/tv/pages.css';
import { MethodMorph } from '@/components/tv/PageArt';

const MODEL = [
  {
    index: 'A',
    title: 'Start focused',
    body: 'Engagements begin with the priority that matters most — a product, a position or a growth system — scoped so value arrives early.',
  },
  {
    index: 'B',
    title: 'Expand with evidence',
    body: 'Each phase ends with a review of what was learned and what changed. The next phase is chosen on that evidence, not on a fixed upfront plan.',
  },
  {
    index: 'C',
    title: 'Stay accountable',
    body: 'One team owns strategy and execution together, with shared priorities, regular reviews and a clear view of progress for everyone involved.',
  },
];

const PRINCIPLES = [
  { title: 'Business before deliverables', body: 'We define the business outcome first and choose the work that moves it, rather than starting from a list of services.' },
  { title: 'Evidence over assumption', body: 'Customer insight, market data and performance metrics inform decisions at every stage.' },
  { title: 'Integrated by default', body: 'Product, brand and growth decisions are made together so they reinforce each other.' },
  { title: 'Built to be owned', body: 'Systems, assets and documentation are handed over in a form your team can run and extend.' },
];

const Approach = () => {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const nodes = METHOD.map((s) => document.getElementById(`stage-${s.index}`)).filter(Boolean) as HTMLElement[];
    if (!('IntersectionObserver' in window) || !nodes.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(nodes.indexOf(e.target as HTMLElement));
        });
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);

  return (
    <TvPage>
      <PageSeo
        defaults={{
          title: 'Our Approach | TechVistar',
          description: 'How TechVistar works: discover, define, build, launch and optimise — a structured, collaborative method for building and scaling ventures.',
          url: buildCanonical('/approach'),
        }}
      />
      <PageHero
        eyebrow="Our approach"
        title="A structured method for building what's next."
        lead="Five stages take a venture from understanding to compounding growth. The structure keeps everyone aligned; the evidence gathered at each stage decides what happens next."
      >
        <MethodMorph labels={METHOD.map((s) => s.title)} />
      </PageHero>

      <nav className="ip-method__nav" aria-label="Method stages">
        <div className="tv-wrap">
          <ol>
            {METHOD.map((s, i) => (
              <li key={s.index}>
                <a href={`#stage-${s.index}`} aria-current={active === i ? 'step' : undefined}>
                  <span className="tv-index">{s.index}</span>{s.title}
                </a>
              </li>
            ))}
          </ol>
        </div>
      </nav>

      {METHOD.map((s, i) => (
        <section
          key={s.index}
          id={`stage-${s.index}`}
          className={`tv-section ${i % 2 ? 'tv-section--paper' : 'tv-section--white'} ip-stage`}
          aria-labelledby={`stage-${s.index}-title`}
        >
          <div className="tv-wrap ip-stage__grid">
            <Reveal className="ip-stage__num" aria-hidden>{s.index}</Reveal>
            <Reveal className="ip-stage__body" delay={80}>
              <Eyebrow>Stage {s.index} of {String(METHOD.length).padStart(2, '0')}</Eyebrow>
              <h2 id={`stage-${s.index}-title`} className="tv-h2">{s.title}</h2>
              <p className="tv-lead tv-pretty">{s.summary}</p>
              <p className="tv-body tv-pretty">{s.detail}</p>
            </Reveal>
            <Reveal className="ip-stage__out" delay={160}>
              <p className="ip-label">Typical outputs</p>
              <ul>{s.outputs.map((o) => <li key={o}>{o}</li>)}</ul>
            </Reveal>
          </div>
        </section>
      ))}

      <section className="tv-section tv-section--dark" aria-labelledby="model-title">
        <div className="tv-wrap">
          <SectionHead
            eyebrow="Long-term partnership model"
            id="model-title"
            title="A partnership that grows with the business."
            lead="Most ventures need different things at different moments. The partnership is designed to change shape as the business does."
            split
          />
          <div className="ip-model">
            {MODEL.map((m, i) => (
              <Reveal key={m.title} delay={i * 100}>
                <span className="tv-index" style={{ color: 'var(--tv-sky)' }}>{m.index}</span>
                <h3 className="tv-h3">{m.title}</h3>
                <p>{m.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="tv-section tv-section--white" aria-labelledby="principles-title">
        <div className="tv-wrap tv-split">
          <Reveal>
            <Eyebrow>Working principles</Eyebrow>
            <h2 id="principles-title" className="tv-h2 tv-balance tv-mt-s">What stays constant across every stage.</h2>
          </Reveal>
          <ul className="ip-principles">
            {PRINCIPLES.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i * 70}>
                <span className="tv-index">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="tv-h3">{p.title}</h3>
                <p>{p.body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand title="Ready to define what comes next?" lead="Every partnership starts with a conversation about the business — where it is, and where it needs to go." />
    </TvPage>
  );
};

export default Approach;
