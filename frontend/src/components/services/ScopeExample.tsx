const examples: Record<string, [string, string, string]> = {
  'web-development': [
    'Visitors start an inquiry but leave before sending it.',
    'Prototype a mobile landing page, a shorter form and a confirmation screen. Test keyboard navigation and error recovery.',
    'Compare completed inquiries per form start, split by device.',
  ],
  'mobile-app-development': [
    'Field staff lose work when their connection drops.',
    'Build a single offline form with local drafts, a sync queue and a visible retry option.',
    'Track how many tasks sync successfully after reconnection.',
  ],
  'ai-automation': [
    'Staff spend hours routing the same types of requests.',
    'Test a classifier on anonymized examples. Route uncertain requests to a reviewer and log corrections.',
    'Compare time to assignment and the percentage of incorrect routes.',
  ],
  'custom-software-development': [
    'Approvals stall because nobody knows who owns the next step.',
    'Replace one spreadsheet with a request form, role-based approval queue and decision history.',
    'Compare median approval time and the number of overdue requests.',
  ],
  branding: [
    'Different teams present the same business in inconsistent ways.',
    'Audit current materials and test a shared identity guide on a sales deck and landing page.',
    'Record how many revisions each asset needs before sign-off.',
  ],
  'digital-marketing': [
    'Traffic is rising but the sales team cannot identify which campaigns produce qualified inquiries.',
    'Agree on qualification criteria, tag one campaign and connect its form to a source report.',
    'Compare cost per qualified inquiry across campaign sources.',
  ],
  'ui-ux-design': [
    'New users abandon setup before they reach their first task.',
    'Map the points where users get stuck and test a clickable onboarding prototype with representative users.',
    'Measure unassisted task completion and time to first success.',
  ],
};

export function ScopeExample({ slug }: { slug: string }) {
  const example = examples[slug];
  if (!example) return null;
  return <section className="rounded-3xl p-6 md:p-8 bg-[#081b38] text-white">
    <h2 className="font-semibold text-2xl tracking-tight text-white">Example project scope</h2>
    <dl className="mt-6 space-y-5">
      {['Problem', 'First release', 'How to measure it'].map((label,i) =>
        <div key={label}>
          <dt className="text-blue-200 font-semibold mb-1">{label}</dt>
          <dd className="leading-relaxed">{example[i]}</dd>
        </div>)}
    </dl>
  </section>;
}
