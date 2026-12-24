import { BrandSculpture } from './BrandSculpture';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Plus } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { getActiveProjects } from '@/services/portfolio.service';
import { decorateProject } from '@/data/projects';
import { TechnologyMarks } from './hero/HeroBrandLogos';
import './editorial.css';

const goals = [
  ['Launch a product', 'custom-software-development', 'Custom software development', 'Start with one task your customer needs to complete. Prototype that journey, test it with users and use the findings to define a first release.'],
  ['Reduce manual work', 'ai-automation', 'AI & automation', 'Map the handoffs between your tools. Pick a repetitive step, define when a person should review it and compare time and error rates before expanding.'],
  ['Convert more visitors', 'web-development', 'Website development', 'Trace the path from a landing page to an inquiry. Remove friction on mobile and measure completed inquiries against the current site.'],
  ['Reach mobile users', 'mobile-app-development', 'Mobile app development', 'Identify what customers need on the move. Test the most frequent actions on real devices before investing in secondary features.'],
  ['Refresh our identity', 'branding', 'Branding & creative', 'Compare the message on your website, product and sales materials. Build a visual system your team can apply consistently across all three.'],
];

export function Intro() {
  return <div className="tv">
    <div className="tv-intro">
      <div>
        <div className="tv-label">Design & engineering studio</div>
        <h1>Software built for<br/><span>how you work.</span></h1>
        <p>We design and build web platforms, mobile apps and AI workflows that connect your customers, teams and tools.</p>
        <div className="tv-actions">
          <Link className="tv-primary" to="/contact">Start a project <ArrowUpRight/></Link>
          <Link to="/work">Our work <ArrowRight/></Link>
        </div>
      </div>
      <BrandSculpture />
    </div>
    <div className="tv-marks"><strong>Our technology stack</strong><TechnologyMarks/></div>
  </div>;
}

export function Discovery() {
  const [goal, choose] = useState(goals[0]);
  const {data} = useQuery({queryKey:['activeProjects'], queryFn:getActiveProjects});
  const work = Array.isArray(data) ? data.map(decorateProject).filter(p => p?.featured && p.thumbnail).slice(0,3) : [];
  return <div className="tv">
    <section id="services" className="tv-block">
      <div className="tv-label">Service finder</div>
      <h2>What do you want to achieve?</h2>
      <div className="tv-split">
        <div>{goals.map(item => <button key={item[1]} aria-pressed={goal===item} onClick={()=>choose(item)}>{item[0]} <ArrowRight/></button>)}</div>
        <div className="tv-result" aria-live="polite">
          <h3>{goal[2]}</h3><p>{goal[3]}</p>
          <Link to={'/services/'+goal[1]}>Explore this service <ArrowUpRight/></Link>
        </div>
      </div>
      <div className="tv-actions"><Link to="/services">All services <ArrowRight/></Link><Link to="/industries">Explore industries <ArrowRight/></Link></div>
    </section>
    {work.length>0 && <section className="tv-block">
      <div className="tv-label">Portfolio</div><h2>Selected work</h2>
      <div className="tv-work">{work.map(p => p && <Link key={p.slug} to={'/work/'+p.slug}>
        <img loading="lazy" src={p.thumbnail} alt=""/>{p.title} <ArrowUpRight/></Link>)}</div>
    </section>}
    <section id="project-faq" className="tv-block tv-split scroll-mt-24">
      <div><div className="tv-label">Working together</div><h2>Before we start</h2></div>
      <div>{[
        ['What should I include in a brief?', 'Describe who needs help, what slows them down today and how you would measure success. Include any deadline, budget range or existing software we should consider.'],
        ['How do we plan the first release?', 'Agree on one measurable goal, sketch the main workflow, then build and test a small release. Review the result with users before prioritizing the next set of features.'],
        ['What affects cost and timing?', 'The number of user roles, integrations, data migrations and approval steps all affect scope. A prototype can help resolve unknowns before you commit to a full build.'],
        ['Can we start with a single workflow?', 'Yes. Tell us which step takes the most time, which tools it involves and who checks the result. Leave out passwords and customer records.'],
      ].map(([q,a])=><details key={q}><summary>{q}<Plus/></summary><p>{a}</p></details>)}</div>
    </section>
  </div>;
}
