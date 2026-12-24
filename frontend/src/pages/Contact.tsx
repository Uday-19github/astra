import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { submitContactForm } from '@/services/contact.service';
import { getPublicPagesConfig } from '@/services/pages.service';
import { getActiveOffices } from '@/services/office.service';
import { mergePagesCmsConfig, DEFAULT_CONTACT_CMS } from '@/types/pagesCms';
import { seoFromItem } from '@/lib/seoAdmin';
import { PageSeo } from '@/components/common/PageSeo';
import { buildCanonical } from '@/lib/seoResolve';
import { resolvePrimaryEmail, resolveSitePhone } from '@/lib/siteContact';
import { useFooterContent } from '@/hooks/useFooterContent';
import { Eyebrow, PageHero, SectionHead, TvPage } from '@/components/tv/Primitives';
import { Reveal } from '@/components/tv/Reveal';
import { TvFaq } from '@/components/tv/Faq';
import '@/components/tv/pages.css';
import { ConnectArt } from '@/components/tv/PageArt';

/**
 * Enquiry types. `value` is the inquiry label the existing form has always sent; it is
 * mapped to the backend `serviceInterested` enum exactly as before.
 */
const ENQUIRY_TYPES: Array<{ label: string; value: string }> = [
  { label: 'Product or MVP', value: 'Custom Software Development' },
  { label: 'Website', value: 'Web Development' },
  { label: 'Mobile application', value: 'Mobile Development' },
  { label: 'Automation & AI', value: 'AI Automation' },
  { label: 'Brand & design', value: 'Design Services' },
  { label: 'Marketing & growth', value: 'Digital Marketing' },
  { label: 'Something else', value: 'Other' },
];

const SERVICE_MAPPING: Record<string, string> = {
  'Digital Marketing': 'digital-marketing',
  'Custom Software Development': 'custom-software-development',
  'Web Development': 'web-development',
  'Mobile Development': 'mobile-development',
  'AI Automation': 'ai-automation',
  'Design Services': 'ui-ux',
  Other: 'other',
};

// ?service=<slug> deep links from service pages pre-select the closest enquiry type.
const SERVICE_PARAM: Record<string, string> = {
  'digital-marketing': 'Digital Marketing', 'custom-software-development': 'Custom Software Development',
  'web-development': 'Web Development', 'mobile-app-development': 'Mobile Development',
  'ai-automation': 'AI Automation', ai: 'AI Automation', automation: 'AI Automation',
  'ui-ux-design': 'Design Services', branding: 'Design Services',
};

const LEGACY_CONTACT = /start your project|technology-first/i;

export const Contact = () => {
  const { data: pagesConfig } = useQuery({ queryKey: ['pages-config'], queryFn: getPublicPagesConfig });
  const merged = mergePagesCmsConfig(pagesConfig);
  const contact = merged.contact;
  const websiteSettings = merged.websiteSettings;
  const footer = useFooterContent();
  const officeHours = contact.office.hours?.trim() || websiteSettings.workingHours;
  const officeAddress = contact.office.address?.trim() || websiteSettings.address;
  const contactEmail = resolvePrimaryEmail(websiteSettings) || contact.contactInfo.email;
  const contactPhone = resolveSitePhone(websiteSettings) || contact.contactInfo.phone;
  const { data: offices = [] } = useQuery({ queryKey: ['public-offices'], queryFn: getActiveOffices });
  const { toast } = useToast();

  const requested = new URLSearchParams(window.location.search).get('service') || '';
  const validService = /^[a-z0-9-]{1,80}$/.test(requested);
  const initialInquiry = validService ? (Object.prototype.hasOwnProperty.call(SERVICE_PARAM, requested) ? SERVICE_PARAM[requested] : 'Other') : 'Web Development';
  const initialMessage = validService ? 'I am interested in ' + requested.replace(/-/g, ' ') + '. My goal is ' : '';
  const blank = { name: '', email: '', phone: '', company: '', inquiryType: initialInquiry, message: initialMessage };
  const [formData, setFormData] = useState(blank);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  const set = (field: keyof typeof blank) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await submitContactForm({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        company: formData.company,
        serviceInterested: SERVICE_MAPPING[formData.inquiryType] || 'other',
        message: formData.message,
      });
      toast({ title: 'Inquiry received', description: 'We will respond within one business day where possible.' });
      setFormData({ ...blank, inquiryType: 'Web Development', message: '' });
      setSent(true);
    } catch (reason) {
      const err = reason instanceof Error ? reason : new Error('Submission failed');
      toast({ title: 'Unable to send', description: err.message || 'Please try again or email us directly.', variant: 'destructive' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const seoTitle = contact.seoTitle && !LEGACY_CONTACT.test(contact.seoTitle) ? contact.seoTitle : 'Contact | TechVistar';

  return (
    <TvPage>
      <PageSeo
        seo={{ ...seoFromItem(contact as unknown as Record<string, unknown>), seoTitle }}
        defaults={{
          title: seoTitle,
          description: contact.seoDescription || DEFAULT_CONTACT_CMS.seoDescription || 'Start a conversation with TechVistar about building, positioning or scaling your venture.',
          url: buildCanonical('/contact'),
        }}
      />
      <PageHero
        eyebrow="Start a conversation"
        title="Let's Build Something That Moves Business Forward."
        lead="Tell us where your business is today and where it needs to go. We read every enquiry and reply within one business day where possible."
        aside={<ConnectArt />}
      />

      <section className="tv-section tv-section--paper" id="contact-form-section" aria-labelledby="form-title">
        <div className="tv-wrap ip-contact">
          <Reveal>
            <Eyebrow>Direct contact</Eyebrow>
            <div className="ip-contact__details tv-mt-m">
              {contactEmail ? (
                <div><p className="ip-label">Email</p><a href={`mailto:${contactEmail}`}>{contactEmail}</a></div>
              ) : null}
              {contactPhone ? (
                <div><p className="ip-label">Telephone</p><a href={`tel:${contactPhone.replace(/\s/g, '')}`}>{contactPhone}</a></div>
              ) : null}
              {officeAddress ? (
                <div>
                  <p className="ip-label">{contact.office.heading?.trim() || 'Office'}</p>
                  <address>{officeAddress}</address>
                  {officeHours ? <p className="tv-small">{officeHours}</p> : null}
                </div>
              ) : null}
              <div>
                <p className="ip-label">Registered entity</p>
                <address>TechVistar Solutions Pvt. Ltd.</address>
              </div>
              {footer.socialLinks.length ? (
                <div>
                  <p className="ip-label">Follow</p>
                  <div className="tv-tags">
                    {footer.socialLinks.map((s) => (
                      <a key={s.url} href={s.url} target="_blank" rel="noopener noreferrer" className="tv-tag" style={{ textTransform: 'capitalize' }}>
                        {s.platform}<ArrowUpRight width={13} height={13} aria-hidden />
                      </a>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          </Reveal>

          <Reveal delay={100} className="ip-contact__form">
            <h2 id="form-title" className="tv-h3" style={{ fontSize: 'clamp(26px, 2.4vw, 34px)' }}>
              {contact.cta.title?.trim() && !LEGACY_CONTACT.test(contact.cta.title) ? contact.cta.title : 'Tell us about your venture'}
            </h2>
            <p className="tv-body">A few details help us prepare a useful first conversation. Fields marked * are required.</p>

            {sent ? (
              <div className="ip-success" role="status" aria-live="polite">
                <strong className="tv-h4">Thank you — your enquiry has been received.</strong>
                <p className="tv-small">We will reply to the email address you provided, usually within one business day.</p>
                <button type="button" className="tv-link" onClick={() => setSent(false)} style={{ justifySelf: 'start', border: 0, background: 'none', cursor: 'pointer' }}>
                  Send another enquiry <ArrowRight aria-hidden />
                </button>
              </div>
            ) : (
              <form className="tv-form" onSubmit={handleSubmit}>
                <fieldset className="ip-types">
                  <legend className="tv-label">What would you like to discuss?</legend>
                  {ENQUIRY_TYPES.map((t) => (
                    <label key={t.value}>
                      <input type="radio" name="inquiryType" value={t.value} checked={formData.inquiryType === t.value}
                        onChange={() => setFormData((p) => ({ ...p, inquiryType: t.value }))} />
                      <span>{t.label}</span>
                    </label>
                  ))}
                </fieldset>
                <div className="tv-form__row">
                  <div className="tv-field">
                    <label className="tv-label" htmlFor="c-name">Full name *</label>
                    <input id="c-name" className="tv-input" required minLength={2} autoComplete="name" value={formData.name} onChange={set('name')} />
                  </div>
                  <div className="tv-field">
                    <label className="tv-label" htmlFor="c-email">Work email *</label>
                    <input id="c-email" className="tv-input" type="email" required autoComplete="email" value={formData.email} onChange={set('email')} />
                  </div>
                </div>
                <div className="tv-form__row">
                  <div className="tv-field">
                    <label className="tv-label" htmlFor="c-phone">Phone *</label>
                    <input id="c-phone" className="tv-input" type="tel" required autoComplete="tel"
                      pattern="(?=(?:[^0-9]*[0-9]){7})(?=.{7,25}$)\+?[0-9 \(\)\-]+"
                      title="Use at least seven digits and up to 25 characters, with an optional leading plus"
                      placeholder="Include country code" value={formData.phone} onChange={set('phone')} />
                  </div>
                  <div className="tv-field">
                    <label className="tv-label" htmlFor="c-company">Company <small>(optional)</small></label>
                    <input id="c-company" className="tv-input" autoComplete="organization" value={formData.company} onChange={set('company')} />
                  </div>
                </div>
                <div className="tv-field">
                  <label className="tv-label" htmlFor="c-message">Where is the business today, and what do you want to achieve? *</label>
                  <textarea id="c-message" className="tv-input" required rows={5} value={formData.message} onChange={set('message')} />
                </div>
                <p className="tv-small">
                  By sending this form you agree to be contacted by TechVistar about your enquiry. See our{' '}
                  <a href="/privacy" style={{ textDecoration: 'underline', textUnderlineOffset: 3 }}>privacy policy</a>.
                </p>
                <div>
                  <button type="submit" className="tv-btn tv-btn--primary" disabled={isSubmitting}>
                    {isSubmitting ? 'Sending…' : 'Send enquiry'}<ArrowRight aria-hidden />
                  </button>
                </div>
              </form>
            )}
          </Reveal>
        </div>
      </section>

      {offices.length ? (
        <section className="tv-section tv-section--white" aria-labelledby="offices-title">
          <div className="tv-wrap">
            <SectionHead eyebrow="Locations" id="offices-title" title="Where to find us." />
            <div className="ip-offices">
              {offices.map((o, i) => (
                <Reveal as="article" key={o._id || o.officeId} delay={i * 80}>
                  {o.badge ? <p className="ip-label">{o.badge}</p> : null}
                  <h3 className="tv-h3">{o.name}</h3>
                  <address style={{ whiteSpace: 'pre-line' }}>{o.address}</address>
                  <p style={{ marginTop: 14 }}>
                    <a className="tv-link" href={`https://maps.google.com/?q=${encodeURIComponent(o.name + ' ' + o.address)}`} target="_blank" rel="noopener noreferrer">
                      View on map<ArrowUpRight aria-hidden />
                    </a>
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="tv-section tv-section--white" aria-labelledby="faq-title" style={offices.length ? { borderTop: '1px solid var(--tv-line-cool)' } : undefined}>
        <div className="tv-wrap tv-split">
          <Reveal>
            <Eyebrow>Before we start</Eyebrow>
            <h2 id="faq-title" className="tv-h2 tv-balance tv-mt-s">Common questions.</h2>
            <p className="tv-lead tv-mt-s">If your question is not here, ask it in the form — we are glad to answer.</p>
          </Reveal>
          <TvFaq page="contact" limit={6} />
        </div>
      </section>
    </TvPage>
  );
};

export default Contact;
