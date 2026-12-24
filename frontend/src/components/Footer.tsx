import { useState, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUp, Linkedin, Github, Instagram, Twitter, Youtube, Facebook, Dribbble } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { brand, signatureMark as logo } from '@/lib/brand';
import { subscribeNewsletter } from '@/services/newsletter.service';
import { useFooterContent } from '@/hooks/useFooterContent';
import { NAV_ITEMS, PILLARS } from '@/components/tv/content';
import '@/components/tv/chrome.css';

type SocialIcon = (props: { className?: string }) => JSX.Element;

const Glyph = (d: string): SocialIcon => ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true"><path d={d} /></svg>
);

const SOCIAL_ICONS: Record<string, SocialIcon> = {
  linkedin: Linkedin as SocialIcon,
  github: Github as SocialIcon,
  instagram: Instagram as SocialIcon,
  twitter: Twitter as SocialIcon,
  youtube: Youtube as SocialIcon,
  facebook: Facebook as SocialIcon,
  dribbble: Dribbble as SocialIcon,
  discord: Glyph('M20.3 4.4A19.8 19.8 0 0 0 15.4 3l-.6 1.2a18.3 18.3 0 0 0-5.5 0L8.7 3a19.7 19.7 0 0 0-4.9 1.4C.5 9 -.3 13.6.1 18.1a19.9 19.9 0 0 0 6 3l1.3-2a13 13 0 0 1-1.9-.9l.4-.3c3.9 1.8 8.2 1.8 12 0l.4.3-1.9.9 1.3 2a19.8 19.8 0 0 0 6-3c.5-5.2-.8-9.7-3.5-13.7zM8 15.3c-1.2 0-2.2-1.1-2.2-2.4s1-2.4 2.2-2.4 2.2 1.1 2.2 2.4-1 2.4-2.2 2.4zm8 0c-1.2 0-2.2-1.1-2.2-2.4s1-2.4 2.2-2.4 2.2 1.1 2.2 2.4-1 2.4-2.2 2.4z'),
  medium: Glyph('M4.1 6.4c0-.4-.1-.8-.5-1L2.2 4.5v-.3h6.2l4.7 10.5 4.2-10.5h5.9v.3l-1.6.8c-.1 0-.2.2-.2.3v10.5c0 .2.1.3.2.3l1.6.8v.3h-7.8v-.3l1.6-.8c.2-.1.2-.2.2-.3V7.3l-4.5 11.4h-.6L5.7 7.3v7.6c0 .3.1.6.3.8l2 2.5v.3H2.1v-.3l2-2.5c.2-.2.3-.5.3-.8V6.4z'),
  behance: Glyph('M22 7h-7V5.5h7V7zM9.4 10.8c.8-.4 1.3-1.1 1.3-2.1 0-1.8-1.4-2.7-3.7-2.7H2v11.9h5.3c2.4 0 4.5-1.2 4.5-3.6 0-1.5-.8-2.6-2.4-3.5zM5.2 8.1h2c1 0 1.6.4 1.6 1.2S8.1 10.5 7 10.5H5.2V8.1zm2.3 6.9H5.2v-2.8h2.4c1.2 0 1.9.5 1.9 1.4 0 1-.8 1.4-2 1.4zM16.9 15.4c2.2 0 3.8-1.1 3.9-3h-2.1c-.2.8-.9 1.3-1.8 1.3-1.3 0-2.1-1-2.1-2.5h6.2c.1-3.2-1.7-5.5-4.5-5.5-2.6 0-4.5 2-4.5 4.8 0 2.9 1.9 4.9 4.9 4.9zm-.4-7.4c1 0 1.7.7 1.9 1.8h-3.9c.2-1.1 1-1.8 2-1.8z'),
};

/** Stock dark backgrounds from earlier designs; anything else was chosen in the CMS and is honoured. */
const STOCK_BACKGROUNDS = new Set(['#05070b', '#020617', '#000000', '#0a0a0a']);

export const Footer = () => {
  const footer = useFooterContent();
  const { toast } = useToast();
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setIsSubmitting(true);
    try {
      await subscribeNewsletter({ email, source: 'footer' });
      toast({ title: 'Subscribed', description: 'You will receive TechVistar Insights in your inbox.' });
      setEmail('');
    } catch (reason) {
      const err = reason instanceof Error ? reason : new Error('Request failed');
      toast({ title: 'Subscription failed', description: err.message || 'Please check your email and try again.', variant: 'destructive' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const bg = footer.backgroundColor?.toLowerCase();
  const style: CSSProperties = {
    ...(bg && !STOCK_BACKGROUNDS.has(bg) ? { backgroundColor: footer.backgroundColor } : {}),
    ...(footer.backgroundImage ? { backgroundImage: `url(${footer.backgroundImage})`, backgroundSize: 'cover', backgroundPosition: 'center' } : {}),
  };
  const customLogo = footer.logo && footer.logo !== logo ? footer.logo : '';
  const navigate = [
    ...NAV_ITEMS.filter((n) => n.to !== '/'),
    { label: 'Solutions', to: '/solutions' },
    { label: 'Careers', to: '/careers' },
    { label: 'Contact', to: '/contact' },
  ];
  const serviceLinks = footer.serviceLinks.slice(0, 6);

  return (
    <footer className="tv-foot" style={style}>
      <div className="tv-wrap">
        <div className="tv-foot__lead">
          <p className="tv-foot__statement">
            Building Ventures.<br />
            <span>Enabling Growth.</span>
          </p>
          <Link to="/contact" className="tv-foot__mail">Start a conversation <ArrowRight aria-hidden /></Link>
        </div>

        <div className="tv-foot__grid">
          <div className="tv-foot__brand">
            <Link to="/" aria-label={`${brand.name} — Home`} className="tv-foot__logo">
              {customLogo ? (
                <><img src={customLogo} alt="" width={36} height={36} /><span>{footer.heading}</span></>
              ) : (
                <img src={brand.reversed} alt={brand.name} width={190} height={32} />
              )}
            </Link>
            <p>{footer.companyDescription}</p>
            <form className="tv-foot__news" onSubmit={handleNewsletterSubmit}>
              <label htmlFor="footer-news">{footer.newsletterHeading}</label>
              <p>{footer.newsletterDescription}</p>
              <div>
                <input
                  id="footer-news"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="Email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <button type="submit" disabled={isSubmitting} aria-label="Subscribe">
                  {isSubmitting ? '…' : <ArrowRight aria-hidden />}
                </button>
              </div>
            </form>
          </div>

          <nav className="tv-foot__col" aria-label="Footer">
            <h2>Navigate</h2>
            <ul>{navigate.map((l) => <li key={l.to}><Link to={l.to}>{l.label}</Link></li>)}</ul>
          </nav>

          <div className="tv-foot__col">
            <h2>Capabilities</h2>
            <ul>
              {PILLARS.map((p) => <li key={p.key}><Link to={`/services#${p.key}`}><small>{p.index}</small> {p.name}</Link></li>)}
            </ul>
            {serviceLinks.length ? (
              <ul className="tv-foot__minor">
                {serviceLinks.map((l) => <li key={l.href}><Link to={l.href}>{l.label}</Link></li>)}
              </ul>
            ) : null}
          </div>

          <div className="tv-foot__col">
            <h2>Contact</h2>
            <ul className="tv-foot__contact">
              {footer.email ? <li><a href={`mailto:${footer.email}`}>{footer.email}</a></li> : null}
              {footer.phone ? <li><a href={`tel:${footer.phone.replace(/\s/g, '')}`}>{footer.phone}</a></li> : null}
              {footer.address ? <li><address>{footer.address}</address></li> : null}
              {footer.workingHours ? <li className="tv-foot__hours">{footer.workingHours}</li> : null}
            </ul>
            {footer.socialLinks.length ? (
              <ul className="tv-foot__social" aria-label="Social media">
                {footer.socialLinks.map((s) => {
                  const Icon = SOCIAL_ICONS[s.platform.toLowerCase()];
                  if (!Icon) return null;
                  return (
                    <li key={s.platform + s.url}>
                      <a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={`${brand.name} on ${s.platform}`}>
                        <Icon className="tv-foot__icon" />
                      </a>
                    </li>
                  );
                })}
              </ul>
            ) : null}
          </div>
        </div>

        <div className="tv-foot__base">
          <p>
            {footer.copyright}
            {footer.bottomText ? ` ${footer.bottomText}` : ''}
          </p>
          <ul>
            <li><Link to="/privacy">Privacy Policy</Link></li>
            {footer.legalLinks.map((l) => (
              <li key={l.label + l.href}>
                {/^https?:/.test(l.href) ? <a href={l.href} target="_blank" rel="noopener noreferrer">{l.label}</a> : <Link to={l.href}>{l.label}</Link>}
              </li>
            ))}
            <li>
              <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="tv-foot__top">
                Back to top <ArrowUp aria-hidden />
              </button>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
