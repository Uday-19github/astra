import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { ArrowUpRight } from 'lucide-react';
import { getPublicPagesConfig } from '@/services/pages.service';
import { mergePagesCmsConfig, DEFAULT_ABOUT_CMS } from '@/types/pagesCms';
import { seoFromItem } from '@/lib/seoAdmin';
import { PageSeo } from '@/components/common/PageSeo';
import { buildCanonical } from '@/lib/seoResolve';
import { CtaBand, Eyebrow, PageHero, SectionHead, TextLink, TvPage } from '@/components/tv/Primitives';
import { Reveal } from '@/components/tv/Reveal';
import { HeroArt, PillarGlyph } from '@/components/tv/Art';
import { GrowthEquation } from '@/components/home/HomeArt';
import { DIFFERENTIATORS, PILLARS } from '@/components/tv/content';
import '@/components/tv/pages.css';
import '@/components/tv/page-art.css';

const VISION = 'A world where ambitious ideas are not held back by the distance between strategy, technology and execution.';
const MISSION = 'To partner with founders and businesses to build strong foundations, establish meaningful market positions and create sustainable growth.';

const BELIEFS = [
  { title: 'Isolated services rarely build businesses', body: 'A website, a campaign or an app is a means, not an outcome. Growth comes from the right combination of strategy, technology, positioning and execution — working together.' },
  { title: 'Foundations decide how far a business can go', body: 'Shortcuts taken early become constraints later. We build products, brands and systems meant to carry the business through its next stages.' },
  { title: 'Position is earned, not declared', body: 'Customers decide what a brand stands for. We help businesses make a clear promise and then deliver on it consistently, across every touchpoint.' },
  { title: 'Growth is a system to improve', body: 'Sustainable growth comes from measuring, learning and refining — not from one-off pushes. We build the habit of improvement into the work.' },
];

const LEGACY_ABOUT = /technology-first|astra|अस्त्र/i;

const About = () => {
  const { data: pagesConfig } = useQuery({ queryKey: ['pages-config'], queryFn: getPublicPagesConfig });
  const about = mergePagesCmsConfig(pagesConfig).about;
  // CMS text is used once it has been customised for the current positioning.
  const custom = (value: string | undefined, fallback: string, stock: string) =>
    value?.trim() && value.trim() !== stock && !LEGACY_ABOUT.test(value) ? value.trim() : fallback;
  const vision = custom(about.vision?.text, VISION, DEFAULT_ABOUT_CMS.vision.text);
  const mission = custom(about.mission?.text, MISSION, DEFAULT_ABOUT_CMS.mission.text);
  const seoTitle = about.seoTitle && !LEGACY_ABOUT.test(about.seoTitle) ? about.seoTitle : 'About Us | TechVistar';
  const seoDescription = about.seoDescription && !LEGACY_ABOUT.test(about.seoDescription)
    ? about.seoDescription
    : 'TechVistar is a venture scaling and growth partner. Learn what we stand for and how we think about building, positioning and scaling businesses.';

  return (
    <TvPage>
      <PageSeo
        seo={{ ...seoFromItem(about as unknown as Record<string, unknown>), seoTitle, seoDescription }}
        defaults={{ title: seoTitle, description: seoDescription, url: buildCanonical('/about') }}
      />
      <PageHero
        eyebrow="About TechVistar"
        title="A venture scaling and growth partner."
        lead="TechVistar partners with startups, founders and established businesses to build, position and scale their ventures through technology, strategic thinking, brand development and growth execution."
        aside={<div className="pa pa--hero"><HeroArt /></div>}
      />

      <section className="tv-section tv-section--white" aria-labelledby="about-intro">
        <div className="tv-wrap tv-split">
          <Reveal>
            <Eyebrow>Who we are</Eyebrow>
            <h2 id="about-intro" className="tv-h2 tv-balance tv-mt-s">Successful businesses need more than isolated services.</h2>
            <div className="ip-about-art"><GrowthEquation active={null} /></div>
          </Reveal>
          <div style={{ display: 'grid', gap: 28 }}>
            <Reveal as="p" delay={80} className="ip-statement">
              They need the right <em>strategy</em>, <em>technology</em>, <em>positioning</em> and <em>execution</em> to grow.
            </Reveal>
            <Reveal as="p" delay={160} className="tv-lead tv-pretty">
              TechVistar brings these capabilities together under one growth partnership. We work with ambitious teams
              to transform ideas into market-ready ventures, build meaningful brands and create sustainable growth
              opportunities.
            </Reveal>
          </div>
        </div>
      </section>

      <section className="tv-section tv-section--paper" aria-labelledby="about-vm">
        <div className="tv-wrap">
          <SectionHead eyebrow="Vision & mission" id="about-vm" title="Why we exist, and what we do about it." wide />
          <Reveal className="ip-duo">
            <div>
              <p className="ip-label">Vision</p>
              <p className="ip-duo__text">{vision}</p>
            </div>
            <div>
              <p className="ip-label">Mission</p>
              <p className="ip-duo__text">{mission}</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="tv-section tv-section--white" aria-labelledby="about-beliefs">
        <div className="tv-wrap tv-split">
          <div className="tv-sticky">
            <Reveal>
              <Eyebrow>Our philosophy</Eyebrow>
              <h2 id="about-beliefs" className="tv-h2 tv-balance tv-mt-s">How we think about business growth.</h2>
              <p className="tv-lead tv-mt-s">Four convictions shape how we choose, plan and deliver work.</p>
            </Reveal>
          </div>
          <ul className="ip-principles" style={{ gridTemplateColumns: '1fr' }}>
            {BELIEFS.map((b, i) => (
              <Reveal as="li" key={b.title} delay={i * 60}>
                <span className="tv-index">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="tv-h3">{b.title}</h3>
                <p>{b.body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="tv-section tv-section--dark" aria-labelledby="about-caps">
        <div className="tv-wrap">
          <SectionHead eyebrow="Our capabilities" id="about-caps" title="Three pillars, one partnership." split
            lead="Capabilities are organised around the outcomes a business needs, and combined around each objective." />
          <div className="ip-model">
            {PILLARS.map((p, i) => (
              <Reveal key={p.key} delay={i * 100}>
                <PillarGlyph kind={p.key} />
                <h3 className="tv-h3">{p.index} — {p.name}</h3>
                <p>{p.summary}</p>
                <p style={{ marginTop: 18 }}>
                  <Link to={`/services#${p.key}`} className="tv-link">Explore {p.name.toLowerCase()}<ArrowUpRight aria-hidden /></Link>
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="tv-section tv-section--white" aria-labelledby="about-diff">
        <div className="tv-wrap">
          <SectionHead eyebrow="What sets the partnership apart" id="about-diff" title="How we work with the businesses we partner with." wide />
          <ul className="ip-principles">
            {DIFFERENTIATORS.map((d, i) => (
              <Reveal as="li" key={d.title} delay={(i % 2) * 80}>
                <span className="tv-index">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="tv-h3">{d.title}</h3>
                <p>{d.body}</p>
              </Reveal>
            ))}
            <Reveal as="li" delay={80}>
              <span className="tv-index">→</span>
              <h3 className="tv-h3">Join the team</h3>
              <p>We are always interested in people who want to build, position and scale ventures with us.</p>
              <div style={{ marginTop: 16 }}><TextLink to="/careers">View careers</TextLink></div>
            </Reveal>
          </ul>
        </div>
      </section>

      <CtaBand />
    </TvPage>
  );
};

export default About;
