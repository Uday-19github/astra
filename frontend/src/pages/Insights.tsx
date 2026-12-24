import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { PageSeo } from '@/components/common/PageSeo';
import { buildCanonical } from '@/lib/seoResolve';
import { subscribeNewsletter } from '@/services/newsletter.service';
import { useToast } from '@/hooks/use-toast';
import { CtaBand, Eyebrow, PageHero, TvPage } from '@/components/tv/Primitives';
import { Reveal } from '@/components/tv/Reveal';
import { INSIGHT_TOPICS } from '@/components/tv/content';
import '@/components/tv/pages.css';
import '@/components/tv/insights.css';
import { InsightSignal } from '@/components/tv/PageArt';

const Insights = () => {
  const { toast } = useToast();
  const [topic, setTopic] = useState<string>('all');
  const [email, setEmail] = useState('');
  const [state, setState] = useState<'idle' | 'sending' | 'done'>('idle');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setState('sending');
    try {
      await subscribeNewsletter({ email, source: 'blog_popup' });
      setState('done');
      setEmail('');
    } catch (reason) {
      setState('idle');
      toast({
        title: 'Subscription failed',
        description: reason instanceof Error ? reason.message : 'Please check your email and try again.',
        variant: 'destructive',
      });
    }
  };

  const topics = topic === 'all' ? INSIGHT_TOPICS : INSIGHT_TOPICS.filter((t) => t.key === topic);

  return (
    <TvPage>
      <PageSeo
        defaults={{
          title: 'Insights | TechVistar',
          description: 'TechVistar perspectives on business growth, technology, brand strategy, market trends and building ventures.',
          url: buildCanonical('/insights'),
        }}
      />
      <PageHero
        eyebrow="Insights"
        title="Perspectives on building, positioning and scaling ventures."
        lead="Considered thinking on growth, technology, brand and markets — written for founders and leadership teams making decisions about what to build next."
        aside={<InsightSignal topics={INSIGHT_TOPICS.map((t) => t.name)} />}
      />

      <section className="tv-section tv-section--white" aria-labelledby="ins-topics-title">
        <div className="tv-wrap">
          <div className="ins-masthead">
            <Reveal>
              <Eyebrow>The editorial programme</Eyebrow>
              <h2 id="ins-topics-title" className="tv-h2 tv-balance tv-mt-s">Five subjects we write about.</h2>
            </Reveal>
            <div className="ip-filters" role="group" aria-label="Filter by subject">
              <button type="button" className="ip-filter" aria-pressed={topic === 'all'} onClick={() => setTopic('all')}>All subjects</button>
              {INSIGHT_TOPICS.map((t) => (
                <button key={t.key} type="button" className="ip-filter" aria-pressed={topic === t.key} onClick={() => setTopic(t.key)}>{t.name}</button>
              ))}
            </div>
          </div>

          <div className="ins-shelf">
            {topics.map((t, i) => (
              <Reveal as="article" key={t.key} delay={(i % 3) * 80} className="ins-column">
                <header>
                  <span className="tv-index">{String(INSIGHT_TOPICS.indexOf(t) + 1).padStart(2, '0')}</span>
                  <h3 className="tv-h3">{t.name}</h3>
                  <p>{t.desc}</p>
                </header>
                <div className="tv-placeholder ins-slot">
                  <strong>First article in preparation</strong>
                  <p className="tv-small">Articles on {t.name.toLowerCase()} will be published here.</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="tv-section tv-section--paper" aria-labelledby="ins-sub-title">
        <div className="tv-wrap tv-split">
          <Reveal>
            <Eyebrow>TechVistar Insights</Eyebrow>
            <h2 id="ins-sub-title" className="tv-h2 tv-balance tv-mt-s">Receive new perspectives as they are published.</h2>
            <p className="tv-lead tv-mt-s">Occasional, considered and free of promotion. Unsubscribe at any time.</p>
          </Reveal>
          <Reveal delay={100}>
            {state === 'done' ? (
              <div className="ip-success" role="status">
                <strong className="tv-h4">You are subscribed.</strong>
                <p className="tv-small">New insights will arrive in your inbox as they are published.</p>
              </div>
            ) : (
              <form className="tv-form ins-form" onSubmit={submit}>
                <div className="tv-field">
                  <label className="tv-label" htmlFor="ins-email">Email address</label>
                  <input id="ins-email" className="tv-input" type="email" required autoComplete="email"
                    placeholder="you@company.com" value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>
                <button type="submit" className="tv-btn tv-btn--ink" disabled={state === 'sending'}>
                  {state === 'sending' ? 'Subscribing…' : 'Subscribe'}<ArrowRight aria-hidden />
                </button>
                <p className="tv-small">We use your email only to send TechVistar Insights. See our <a href="/privacy" className="tv-link" style={{ fontSize: 'inherit' }}>privacy policy</a>.</p>
              </form>
            )}
          </Reveal>
        </div>
      </section>

      <CtaBand title="Have a question worth exploring?" lead="If a growth, technology or brand question is on your mind, we are happy to talk it through." cta="Start a Conversation" />
    </TvPage>
  );
};

export default Insights;
