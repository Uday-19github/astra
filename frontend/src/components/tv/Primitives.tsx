import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Reveal } from './Reveal';
import { LineField } from './Art';
import { PRIMARY_CTA } from './content';

/* ---------- Page shell ---------- */
export function TvPage({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn('tv-root', className)}>
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <Navbar />
      <main id="main-content">{children}</main>
      <Footer />
    </div>
  );
}

/* ---------- Eyebrow ---------- */
export function Eyebrow({ children, index, className, plain }: { children: ReactNode; index?: string; className?: string; plain?: boolean }) {
  return (
    <span className={cn('tv-eyebrow', plain && 'tv-eyebrow--plain', className)}>
      {index ? <b>{index}</b> : null}
      {children}
    </span>
  );
}

/* ---------- Section heading ---------- */
export function SectionHead({
  eyebrow,
  index,
  title,
  lead,
  split,
  wide,
  as: Tag = 'h2',
  id,
  className,
}: {
  eyebrow?: ReactNode;
  index?: string;
  title: ReactNode;
  lead?: ReactNode;
  split?: boolean;
  wide?: boolean;
  as?: 'h1' | 'h2' | 'h3';
  id?: string;
  className?: string;
}) {
  return (
    <div className={cn('tv-head', split && 'tv-head--split', wide && 'tv-head--wide', className)}>
      <Reveal className="tv-head__title">
        {eyebrow ? <Eyebrow index={index}>{eyebrow}</Eyebrow> : null}
        <Tag id={id} className="tv-h2 tv-balance">{title}</Tag>
      </Reveal>
      {lead ? <Reveal delay={120} as="p" className="tv-lead tv-pretty">{lead}</Reveal> : null}
    </div>
  );
}

/* ---------- Buttons ---------- */
type BtnVariant = 'primary' | 'ink' | 'ghost' | 'light' | 'ghost-light';

export function Btn({
  to,
  href,
  children,
  variant = 'ghost',
  size,
  icon = 'right',
  className,
  onClick,
  type,
  disabled,
}: {
  to?: string;
  href?: string;
  children: ReactNode;
  variant?: BtnVariant;
  size?: 'sm';
  icon?: 'right' | 'diag' | 'none';
  className?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
  disabled?: boolean;
}) {
  const cls = cn('tv-btn', `tv-btn--${variant}`, size === 'sm' && 'tv-btn--sm', className);
  const glyph = icon === 'none' ? null : icon === 'diag' ? <ArrowUpRight className="tv-diag" aria-hidden /> : <ArrowRight aria-hidden />;
  if (to) return <Link to={to} className={cls} onClick={onClick}>{children}{glyph}</Link>;
  if (href) return <a href={href} className={cls} onClick={onClick} {...(/^https?:/.test(href) ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{children}{glyph}</a>;
  return <button type={type || 'button'} className={cls} onClick={onClick} disabled={disabled}>{children}{glyph}</button>;
}

export function TextLink({ to, children, className }: { to: string; children: ReactNode; className?: string }) {
  return <Link to={to} className={cn('tv-link', className)}>{children}<ArrowRight aria-hidden /></Link>;
}

/* ---------- Inner page hero ---------- */
export function PageHero({
  eyebrow,
  title,
  lead,
  aside,
  dark,
  children,
}: {
  eyebrow: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  aside?: ReactNode;
  dark?: boolean;
  children?: ReactNode;
}) {
  return (
    <header className={cn('tv-phero', dark && 'tv-phero--dark', aside && 'tv-phero--art')}>
      <svg className="tv-phero__lines" aria-hidden preserveAspectRatio="none" viewBox="0 0 100 100">
        {[25, 50, 75].map((x) => <line key={x} x1={x} x2={x} y1="0" y2="100" vectorEffect="non-scaling-stroke" />)}
      </svg>
      <div className="tv-wrap" style={{ position: 'relative' }}>
        <div className="tv-phero__grid">
          <div>
            <span className="tv-fade-in" style={{ ['--d' as string]: '60ms' }}><Eyebrow>{eyebrow}</Eyebrow></span>
            <h1 className="tv-h1 tv-phero__title tv-balance">
              <span className="tv-line-mask"><span style={{ ['--d' as string]: '120ms' }}>{title}</span></span>
            </h1>
          </div>
          {(lead || aside) ? (
            <div className="tv-phero__aside tv-fade-in" style={{ ['--d' as string]: '320ms' }}>
              {lead ? <p className="tv-lead tv-pretty">{lead}</p> : null}
              {aside}
            </div>
          ) : null}
        </div>
        {children}
      </div>
    </header>
  );
}

/* ---------- Closing call to action ---------- */
export function CtaBand({
  eyebrow = 'Start a conversation',
  title = 'Have a Vision Worth Building?',
  lead = "Let's turn your next business opportunity into something meaningful.",
  cta = 'Start a Conversation',
  to = PRIMARY_CTA.to,
  secondary,
  id,
}: {
  eyebrow?: ReactNode;
  title?: ReactNode;
  lead?: ReactNode;
  cta?: string;
  to?: string;
  secondary?: { label: string; to: string };
  id?: string;
}) {
  return (
    <section className="tv-cta tv-section tv-section--dark" id={id} aria-labelledby={id ? `${id}-title` : 'cta-title'}>
      <LineField className="tv-cta__art" />
      <div className="tv-wrap">
        <div className="tv-cta__inner">
          <Reveal>
            <Eyebrow className="tv-cta-eyebrow">{eyebrow}</Eyebrow>
            <h2 id={id ? `${id}-title` : 'cta-title'} className="tv-display tv-cta__title tv-balance" style={{ fontSize: 'clamp(42px, 6.2vw, 96px)' }}>{title}</h2>
          </Reveal>
          <Reveal delay={150} className="tv-cta__side">
            <p className="tv-lead" style={{ color: 'var(--tv-text-inv-2)' }}>{lead}</p>
            <div className="tv-actions">
              <Btn to={to} variant="light">{cta}</Btn>
              {secondary ? <Btn to={secondary.to} variant="ghost-light">{secondary.label}</Btn> : null}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
