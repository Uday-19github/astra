/**
 * TechVistar brand content — positioning, pillars, method and audiences.
 * Single source for copy shared across the home page and inner pages.
 * No client names, figures or claims live here: project evidence comes from the CMS.
 */

export type PillarKey = 'build' | 'position' | 'scale';

export interface Pillar {
  key: PillarKey;
  index: string;
  name: string;
  verb: string;
  summary: string;
  value: string;
  capabilities: string[];
  outcomes: string[];
}

export const PILLARS: Pillar[] = [
  {
    key: 'build',
    index: '01',
    name: 'Build',
    verb: 'Build the foundation',
    summary:
      'We turn ideas into functional business foundations through technology, product development and digital infrastructure.',
    value:
      'A venture is only as strong as what it stands on. We design and engineer the products, platforms and systems that let a business operate, serve customers and grow without rebuilding later.',
    capabilities: [
      'Product and MVP Development',
      'Website Development',
      'Application Development',
      'Digital Infrastructure',
      'Business Technology Solutions',
    ],
    outcomes: ['A working product in market', 'Infrastructure that carries growth', 'Systems your team can run'],
  },
  {
    key: 'position',
    index: '02',
    name: 'Position',
    verb: 'Establish the position',
    summary:
      'We help businesses establish their identity, communicate their value and build a meaningful market presence.',
    value:
      'Good products are overlooked when nobody understands why they matter. We clarify what a business stands for, who it serves and how it should show up — then build the identity and presence to match.',
    capabilities: [
      'Brand Strategy',
      'Brand Identity',
      'Creative Direction',
      'Digital Presence',
      'Marketing Strategy',
      'Content and Communication',
    ],
    outcomes: ['A clear, defensible market position', 'A brand teams apply consistently', 'Messaging customers understand'],
  },
  {
    key: 'scale',
    index: '03',
    name: 'Scale',
    verb: 'Accelerate the growth',
    summary:
      'We help businesses strengthen their growth systems and reach new customers through strategic execution.',
    value:
      'Growth comes from systems, not campaigns. We build the acquisition, conversion and automation engines that turn attention into customers, and keep improving them with evidence.',
    capabilities: [
      'Growth Strategy',
      'Digital Marketing',
      'Performance Marketing',
      'Customer Acquisition',
      'Marketing Automation',
      'Growth Optimisation',
    ],
    outcomes: ['Repeatable customer acquisition', 'Measured, compounding improvements', 'Less manual work per customer'],
  },
];

/** Map an existing CMS service onto a pillar. Known slugs first, then keywords. */
const SERVICE_PILLAR: Record<string, PillarKey> = {
  'custom-software-development': 'build',
  'web-development': 'build',
  'mobile-app-development': 'build',
  'saas-platforms': 'build',
  'product-platform-engineering': 'build',
  cloud: 'build',
  'cloud-infrastructure': 'build',
  devops: 'build',
  ai: 'build',
  'ai-automation': 'build',
  automation: 'build',
  'enterprise-ai-integration': 'build',
  'documentation-research': 'build',
  branding: 'position',
  'creative-design': 'position',
  'product-design': 'position',
  'ui-ux-design': 'position',
  'digital-marketing': 'scale',
  'revenue-web-conversion-systems': 'scale',
};

export function pillarForService(service: { slug?: string; title?: string; category?: string }): PillarKey {
  const slug = service.slug || '';
  if (SERVICE_PILLAR[slug]) return SERVICE_PILLAR[slug];
  const text = `${slug} ${service.title || ''} ${service.category || ''}`.toLowerCase();
  if (/(market|growth|seo|conversion|revenue|acquisition|ads|performance|social)/.test(text)) return 'scale';
  if (/(brand|design|creative|ux|ui|identity|content|communication)/.test(text)) return 'position';
  return 'build';
}

export interface Step {
  index: string;
  title: string;
  summary: string;
  detail: string;
  outputs: string[];
}

/** Home page methodology (five stages). */
export const APPROACH: Step[] = [
  {
    index: '01',
    title: 'Understand',
    summary: 'Understand the business, market, challenges and opportunities.',
    detail:
      'We start with the business, not the brief: the model, the customer, the competitive landscape and the constraints that will shape every decision after.',
    outputs: ['Stakeholder interviews', 'Market and competitor review', 'Current-state audit'],
  },
  {
    index: '02',
    title: 'Strategise',
    summary: 'Identify priorities, establish direction and create a clear roadmap.',
    detail:
      'We decide what matters most, what to defer and how success will be measured, so the work that follows has a direction everyone agrees on.',
    outputs: ['Priorities and success measures', 'Positioning direction', 'Phased roadmap'],
  },
  {
    index: '03',
    title: 'Build',
    summary: 'Develop the products, brand assets, technology and foundations required.',
    detail:
      'Product, brand and technology are built together by one team, so the identity, the experience and the system underneath it are consistent from the start.',
    outputs: ['Product and platform', 'Brand identity and assets', 'Digital infrastructure'],
  },
  {
    index: '04',
    title: 'Execute',
    summary: 'Bring the strategy to life through coordinated execution.',
    detail:
      'Launches, campaigns and operational changes are sequenced and coordinated, with clear owners and a shared view of progress.',
    outputs: ['Launch plan', 'Go-to-market execution', 'Team enablement'],
  },
  {
    index: '05',
    title: 'Optimise & Scale',
    summary: 'Measure performance, identify opportunities and continuously improve.',
    detail:
      'We read the evidence, find where the system is leaking or under-performing and improve it — then extend what works into new channels and markets.',
    outputs: ['Performance reporting', 'Experiment backlog', 'Growth iterations'],
  },
];

/** Our Approach page methodology (Discover → Optimise). */
export const METHOD: Step[] = [
  {
    index: '01',
    title: 'Discover',
    summary: 'Build a shared, evidence-based understanding of the business and its market.',
    detail:
      'We study the business model, the customer, the competition and the current product, brand and growth systems. We talk to the people who run the business and, where possible, the people who buy from it.',
    outputs: ['Business and market context', 'Customer and competitor insight', 'Audit of product, brand and channels'],
  },
  {
    index: '02',
    title: 'Define',
    summary: 'Turn what we learned into priorities, positioning and a roadmap.',
    detail:
      'We agree on the problem worth solving first, the position the business should own and the measures that will tell us it is working. Everything is sequenced into a roadmap with clear phases.',
    outputs: ['Strategic priorities', 'Positioning and narrative', 'Roadmap and success measures'],
  },
  {
    index: '03',
    title: 'Build',
    summary: 'Create the product, brand and technology the strategy requires.',
    detail:
      'One integrated team designs and engineers what the roadmap calls for — products, platforms, identity systems, websites and the infrastructure that ties them together.',
    outputs: ['Products and platforms', 'Brand and digital presence', 'Infrastructure and integrations'],
  },
  {
    index: '04',
    title: 'Launch',
    summary: 'Take it to market in a coordinated, measured way.',
    detail:
      'We plan the launch with the same care as the build: sequencing releases, preparing channels and content, and putting the measurement in place before the first customer arrives.',
    outputs: ['Launch and release plan', 'Channel and campaign readiness', 'Analytics and reporting'],
  },
  {
    index: '05',
    title: 'Optimise',
    summary: 'Measure, learn and improve — then scale what works.',
    detail:
      'After launch the work shifts to evidence. We review performance on a regular cadence, run focused improvements and extend proven approaches into new channels, segments and markets.',
    outputs: ['Performance reviews', 'Experiments and iterations', 'Scaling plan'],
  },
];

export interface Audience {
  index: string;
  name: string;
  context: string;
  challenges: string[];
  focus: PillarKey[];
}

export const AUDIENCES: Audience[] = [
  {
    index: '01',
    name: 'Startups & Founders',
    context: 'Turning an idea into a business that customers recognise and pay for.',
    challenges: [
      'Validating an idea before committing the budget',
      'Building a first product that can grow beyond launch',
      'Establishing credibility with customers and partners early',
    ],
    focus: ['build', 'position'],
  },
  {
    index: '02',
    name: 'Emerging Businesses',
    context: 'Moving from early traction to a dependable, repeatable business.',
    challenges: [
      'Replacing early workarounds with proper systems',
      'Sharpening a brand that grew up without a plan',
      'Finding acquisition channels that work consistently',
    ],
    focus: ['position', 'scale'],
  },
  {
    index: '03',
    name: 'Growing Companies',
    context: 'Strengthening market position while the business expands.',
    challenges: [
      'Keeping product, brand and marketing aligned as teams grow',
      'Reducing manual work that slows every new customer',
      'Entering new segments without diluting the core',
    ],
    focus: ['build', 'scale'],
  },
  {
    index: '04',
    name: 'Established Enterprises',
    context: 'Modernising how an established business builds, sells and serves.',
    challenges: [
      'Digital transformation without disrupting operations',
      'Launching new ventures or lines with startup speed',
      'Connecting legacy systems with modern customer experiences',
    ],
    focus: ['build', 'position', 'scale'],
  },
];

export const DIFFERENTIATORS = [
  {
    title: 'Strategy-led execution',
    body: 'Every deliverable traces back to a business objective. We decide why before we decide what, and we measure against it after.',
  },
  {
    title: 'Integrated business capabilities',
    body: 'Product, brand and growth sit in one partnership, so nothing gets lost between agencies and every piece is built to work with the others.',
  },
  {
    title: 'Technology and creativity together',
    body: 'Engineers and designers work from the same strategy, so the experience customers see and the system underneath it are designed as one.',
  },
  {
    title: 'Focused on long-term growth',
    body: 'We build foundations meant to last beyond launch — systems, brands and processes your business can keep extending.',
  },
  {
    title: 'Structured, collaborative delivery',
    body: 'Clear phases, shared priorities and regular reviews. You always know what is being done, why, and what comes next.',
  },
];

export const INSIGHT_TOPICS = [
  { key: 'growth', name: 'Business Growth', desc: 'How growth systems are designed, measured and improved.' },
  { key: 'technology', name: 'Technology', desc: 'Product, platform and infrastructure decisions for growing businesses.' },
  { key: 'brand', name: 'Brand Strategy', desc: 'Positioning, identity and how brands earn attention.' },
  { key: 'markets', name: 'Market Trends', desc: 'Shifts in markets, channels and customer behaviour worth acting on.' },
  { key: 'ventures', name: 'Startups & Ventures', desc: 'Lessons on taking ideas from first version to established business.' },
];

export const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'What We Do', to: '/services', menu: true },
  { label: 'Our Approach', to: '/approach' },
  { label: 'Industries', to: '/industries' },
  { label: 'Our Work', to: '/work' },
  { label: 'Insights', to: '/insights' },
  { label: 'About Us', to: '/about' },
] as const;

export const PRIMARY_CTA = { label: "Let's Build Together", to: '/contact' } as const;
