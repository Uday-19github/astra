import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Btn, Eyebrow, SectionHead, TextLink } from '@/components/tv/Primitives';
import { Reveal, useReveal } from '@/components/tv/Reveal';
import { HeroArt } from '@/components/tv/Art';
import { useFrameScroll, useInView } from '@/components/tv/motion';
import type { PillarKey } from '@/components/tv/content';
import { ApproachMorph, GrowthEquation, MaturityCurve, OnePartner, PillarScene } from './HomeArt';
import { ClientEntry } from '@/components/tv/CaseStudies';
import { clientProjects } from '@/data/clientProjects';
import { APPROACH, AUDIENCES, DIFFERENTIATORS, PILLARS } from '@/components/tv/content';
import { cn } from '@/lib/utils';
import './home.css';

/* 01 — Hero */
export function HomeHero() {
  const [focus, setFocus] = useState<PillarKey | null>(null);
  return (
    <section className="hm-hero" aria-labelledby="hm-hero-title">
      <div className="tv-wrap hm-hero__grid">
        <div className="hm-hero__copy">
          <span className="tv-fade-in"><Eyebrow>TechVistar <i aria-hidden>|</i> Venture Scaling &amp; Growth</Eyebrow></span>
          <h1 id="hm-hero-title" className="tv-display hm-hero__title">
            <span className="tv-line-mask"><span style={{ ['--d' as string]: '120ms' }}>Building Ventures.</span></span>
            <span className="tv-line-mask"><span style={{ ['--d' as string]: '240ms' }}><em>Enabling Growth.</em></span></span>
          </h1>
          <p className="tv-lead hm-hero__lead tv-fade-in" style={{ ['--d' as string]: '520ms' }}>
            We partner with ambitious founders and businesses to build strong foundations, establish meaningful market
            presence and accelerate growth through technology, strategy and execution.
          </p>
          <div className="tv-actions tv-fade-in" style={{ ['--d' as string]: '680ms' }}>
            <Btn to="/contact" variant="primary">Let&apos;s Build Together</Btn>
            <Btn to="/services" variant="ghost">Explore Our Capabilities</Btn>
          </div>
        </div>
        <div className="hm-hero__art tv-fade-in" style={{ ['--d' as string]: '200ms' }}>
          <HeroArt focus={focus} />
        </div>
      </div>
      <div className="tv-wrap">
        <ol className="hm-hero__ledger">
          {PILLARS.map((p, i) => (
            <li key={p.key} className="tv-fade-in" style={{ ['--d' as string]: `${820 + i * 90}ms` }}>
              <Link
                to={`/services#${p.key}`}
                onMouseEnter={() => setFocus(p.key)}
                onMouseLeave={() => setFocus(null)}
                onFocus={() => setFocus(p.key)}
                onBlur={() => setFocus(null)}
              >
                <span className="tv-index">{p.index}</span>
                <strong>{p.name}</strong>
                <span>{p.verb}</span>
                <ArrowRight aria-hidden />
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* 02 — Brand introduction */
const INGREDIENTS = ['Strategic clarity', 'Technology', 'Market positioning', 'Consistent execution'];

export function HomeIntro() {
  const [active, setActive] = useState<number | null>(null);
  return (
    <section className="tv-section tv-section--white hm-intro" aria-labelledby="hm-intro-title">
      <div className="tv-wrap tv-split">
        <Reveal>
          <Eyebrow index="01">Our perspective</Eyebrow>
          <h2 id="hm-intro-title" className="tv-h2 tv-balance hm-intro__title">Growth Requires More Than Good Ideas.</h2>
          <div className="hm-intro__art">
            <GrowthEquation active={active} />
          </div>
        </Reveal>
        <div className="hm-intro__body">
          <Reveal as="p" delay={100} className="hm-intro__big tv-pretty">
            Building a successful business requires the right combination of strategic clarity, technology, market
            positioning and consistent execution.
          </Reveal>
          <Reveal as="p" delay={180} className="tv-lead tv-pretty">
            TechVistar brings these capabilities together to help ambitious businesses move forward with confidence.
          </Reveal>
          <Reveal delay={240}>
            <ul className="hm-intro__list">
              {INGREDIENTS.map((x, i) => (
                <li
                  key={x}
                  className={cn(active === i && 'is-on')}
                  onMouseEnter={() => setActive(i)}
                  onMouseLeave={() => setActive(null)}
                >
                  <span className="tv-index">{String(i + 1).padStart(2, '0')}</span>{x}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* 03 — Three pillars */
export function HomePillars() {
  return (
    <section id="services" className="tv-section tv-section--paper hm-pillars" aria-labelledby="services-heading">
      <div className="tv-wrap">
        <SectionHead
          index="02"
          eyebrow="Three strategic pillars"
          id="services-heading"
          title="From Foundation to Scale."
          lead="Every engagement is organised around three connected outcomes. Capabilities are combined around your objective — not sold as isolated services."
          split
        />
        <div className="hm-pillars__grid">
          {PILLARS.map((p, i) => (
            <Reveal as="article" key={p.key} delay={i * 110} className={`hm-pillar hm-pillar--${p.key}`}>
              <div className="hm-pillar__scene">
                <span className="tv-index">{p.index}</span>
                <PillarScene kind={p.key} />
              </div>
              <h3 className="hm-pillar__name">{p.name}</h3>
              <p className="hm-pillar__sum">{p.summary}</p>
              <p className="hm-pillar__cap-label">Capabilities</p>
              <ul className="tv-list" style={{ ['--dot' as string]: `var(--tv-${p.key})` }}>
                {p.capabilities.map((c) => <li key={c}>{c}</li>)}
              </ul>
              <TextLink to={`/services#${p.key}`} className="hm-pillar__link">Explore {p.name.toLowerCase()}</TextLink>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 04 — Approach: scroll (or choose a stage) and nine points re-organise into each stage. */
export function HomeApproach() {
  const lineRef = useReveal<HTMLDivElement>();
  const blockRef = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<Array<HTMLLIElement | null>>([]);
  const manual = useRef<number | null>(null);
  const [stage, setStage] = useState(0);
  const stageRef = useRef(0);

  useFrameScroll(() => {
    const block = blockRef.current;
    if (!block) return;
    if (manual.current != null) {
      if (Math.abs(window.scrollY - manual.current) < 160) return;
      manual.current = null;
    }
    const vh = window.innerHeight;
    let next = 0;
    if (window.innerWidth < 960) {
      const mid = vh * 0.6;
      let best = Infinity;
      stepRefs.current.forEach((el, i) => {
        if (!el) return;
        const r = el.getBoundingClientRect();
        const d = Math.abs(r.top + r.height / 2 - mid);
        if (d < best) { best = d; next = i; }
      });
    } else {
      // Spread the five stages across the whole time the block is on screen:
      // from its top reaching 85% of the viewport until its bottom reaches 35%.
      const r = block.getBoundingClientRect();
      const p = (vh * 0.85 - r.top) / (vh * 0.5 + r.height);
      const n = APPROACH.length;
      const raw = Math.max(0, Math.min(n - 1, Math.floor(p * n)));
      // Hysteresis: only move once the boundary is passed by a clear margin.
      const cur = stageRef.current;
      next = raw;
      if (raw !== cur && Math.abs(p * n - (raw > cur ? raw : cur)) < 0.12) next = cur;
    }
    if (next !== stageRef.current) {
      stageRef.current = next;
      setStage(next);
    }
  });

  const choose = (i: number) => {
    manual.current = window.scrollY;
    stageRef.current = i;
    setStage(i);
  };

  return (
    <section className="tv-section tv-section--white hm-approach" aria-labelledby="hm-approach-title">
      <div className="tv-wrap">
        <SectionHead
          index="03"
          eyebrow="Our approach"
          id="hm-approach-title"
          title="A Structured Approach to Building What's Next."
          lead="Five stages take a business from understanding to compounding growth. Each stage has clear outputs, so progress is always visible."
          split
          wide
        />
        <div ref={blockRef} className="hm-approach__block" style={{ ['--stage' as string]: stage }}>
          <div className="hm-morph">
            <ApproachMorph stage={stage} label={APPROACH[stage].title} />
          </div>
          <div ref={lineRef} className="tv-reveal tv-reveal--fade hm-steps">
            <div className="hm-steps__rail" aria-hidden><span /></div>
            <ol>
              {APPROACH.map((s, i) => (
                <li
                  key={s.index}
                  ref={(el) => { stepRefs.current[i] = el; }}
                  className={cn('hm-step', i === stage && 'is-active', i < stage && 'is-done')}
                  style={{ ['--i' as string]: i }}
                >
                  <span className="hm-step__node" aria-hidden />
                  <span className="tv-index">{s.index}</span>
                  <h3 className="tv-h3">
                    <button type="button" className="hm-step__btn" aria-pressed={i === stage} onClick={() => choose(i)}>
                      {s.title}
                    </button>
                  </h3>
                  <p>{s.summary}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
        <Reveal className="hm-approach__more"><TextLink to="/approach">See how we work</TextLink></Reveal>
      </div>
    </section>
  );
}

/* 05 — Who we work with */
export function HomeAudiences() {
  const byKey = Object.fromEntries(PILLARS.map((p) => [p.key, p.name]));
  const rowsRef = useRef<HTMLDivElement>(null);
  const [inViewRow, setInViewRow] = useState(0);
  const [hover, setHover] = useState<number | null>(null);

  useFrameScroll(() => {
    const rows = rowsRef.current?.querySelectorAll<HTMLElement>('[data-aud]');
    if (!rows?.length) return;
    const mid = window.innerHeight * 0.58;
    let best = Infinity;
    let next = 0;
    rows.forEach((el, i) => {
      const r = el.getBoundingClientRect();
      const d = r.top <= mid && r.bottom >= mid ? 0 : Math.min(Math.abs(r.top - mid), Math.abs(r.bottom - mid));
      if (d < best) { best = d; next = i; }
    });
    setInViewRow(next);
  });
  const active = hover ?? inViewRow;

  return (
    <section className="tv-section tv-section--paper hm-aud" aria-labelledby="hm-aud-title">
      <div className="tv-wrap">
        <SectionHead
          index="04"
          eyebrow="Who we work with"
          id="hm-aud-title"
          title="Built for Ambitious Businesses."
          lead="Different stages bring different problems. We shape each partnership around where a business is today and where it needs to be next."
          split
        />
        <div className="hm-aud__body">
        <div className="hm-aud__curve">
          <MaturityCurve names={AUDIENCES.map((a) => a.name)} active={active} />
        </div>
        <div ref={rowsRef} className="hm-aud__rows">
          {AUDIENCES.map((a, i) => (
            <Reveal
              as="article"
              key={a.name}
              delay={i * 60}
              className={cn('hm-aud__row', i === active && 'is-active')}
              data-aud={i}
              onMouseEnter={() => setHover(i)}
              onMouseLeave={() => setHover(null)}
            >
              <span className="tv-index">{a.index}</span>
              <div className="hm-aud__name">
                <h3 className="tv-h3">{a.name}</h3>
                <p>{a.context}</p>
              </div>
              <div className="hm-aud__ch">
                <p className="hm-aud__label">Challenges we help address</p>
                <ul>{a.challenges.map((c) => <li key={c}>{c}</li>)}</ul>
              </div>
              <div className="hm-aud__focus">
                <p className="hm-aud__label">Primary focus</p>
                <div className="tv-tags">{a.focus.map((f) => <span key={f} className={`tv-tag hm-focus hm-focus--${f}`}>{byKey[f]}</span>)}</div>
              </div>
            </Reveal>
          ))}
        </div>
        </div>
      </div>
    </section>
  );
}

/* 06 — Selected work: verified client engagements, one per pillar */
const HOME_CLIENTS = ['GM Pharma', 'ARIKAP', 'Alegria Spaces'];

export function HomeWork() {
  const picks = HOME_CLIENTS.map((n) => clientProjects.find((c) => c.name === n)).filter(Boolean) as typeof clientProjects;
  const [lead, ...rest] = picks.length ? picks : clientProjects.slice(0, 3);

  return (
    <section className="tv-section tv-section--white hm-work" aria-labelledby="hm-work-title">
      <div className="tv-wrap">
        <SectionHead
          index="05"
          eyebrow="Selected work"
          id="hm-work-title"
          title="Strategy in Action."
          lead="Engagements across building, positioning and scaling — from a manufacturer's web presence to a professional-services identity and ongoing growth marketing."
          split
        />
        <div className="hm-work__grid">
          {lead ? <ClientEntry item={lead} layout="feature" /> : null}
          <div className="hm-work__pair">
            {rest.map((c, i) => <ClientEntry key={c.name} item={c} delay={i * 120} />)}
          </div>
        </div>
        <Reveal className="hm-work__more"><Btn to="/work" variant="ghost">View all work</Btn></Reveal>
      </div>
    </section>
  );
}

/* 07 — Why TechVistar */
export function HomeWhy() {
  const [integrated, setIntegrated] = useState(false);
  const [figRef, inView] = useInView<HTMLDivElement>(0.45);
  const touched = useRef(false);
  useEffect(() => {
    if (!inView || touched.current) return;
    const id = window.setTimeout(() => { if (!touched.current) setIntegrated(true); }, 1100);
    return () => window.clearTimeout(id);
  }, [inView]);
  const change = (next: boolean) => {
    touched.current = true;
    setIntegrated(next);
  };
  return (
    <section className="tv-section tv-section--dark hm-why" aria-labelledby="hm-why-title">
      <div className="tv-wrap tv-split">
        <div className="tv-sticky">
          <Reveal>
            <Eyebrow index="06">Why TechVistar</Eyebrow>
            <h2 id="hm-why-title" className="tv-h2 tv-balance hm-why__title">One Partner. Multiple Growth Capabilities.</h2>
            <p className="tv-lead hm-why__lead">
              Most businesses coordinate strategy, technology, brand and marketing across several providers. We bring
              them into one accountable partnership.
            </p>
          </Reveal>
          <div ref={figRef}>
            <OnePartner integrated={integrated} onChange={change} />
          </div>
        </div>
        <ol className="hm-why__list">
          {DIFFERENTIATORS.map((d, i) => (
            <Reveal as="li" key={d.title} delay={i * 60} className={cn('hm-why__item')}>
              <span className="tv-index">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3 className="tv-h3">{d.title}</h3>
                <p>{d.body}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
