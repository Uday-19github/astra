import { Eyebrow } from '@/components/tv/Primitives';

interface PageHeaderProps {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  description?: React.ReactNode;
  /** Kept for CMS compatibility. The editorial hero is typographic, so background art is not drawn. */
  backgroundImage?: string;
  bgPosition?: string;
  bgSize?: string;
  children?: React.ReactNode;
}

/** Shared landing header — rendered in the TechVistar editorial hero style. */
export const PageHeader = ({ title, subtitle, description, children }: PageHeaderProps) => {
  return (
    <header className="tv-phero page-intro">
      <svg className="tv-phero__lines" aria-hidden preserveAspectRatio="none" viewBox="0 0 100 100">
        {[25, 50, 75].map((x) => <line key={x} x1={x} x2={x} y1="0" y2="100" vectorEffect="non-scaling-stroke" />)}
      </svg>
      <div className="tv-wrap" style={{ position: 'relative' }}>
        <div className="tv-phero__grid">
          <div>
            {subtitle ? <span className="tv-fade-in"><Eyebrow>{subtitle}</Eyebrow></span> : null}
            <h1 className="tv-h1 tv-phero__title tv-balance" style={{ color: 'var(--tv-text)', fontFamily: 'var(--tv-font-display)' }}>
              <span className="tv-line-mask"><span style={{ ['--d' as string]: '100ms' }}>{title}</span></span>
            </h1>
          </div>
          {description || children ? (
            <div className="tv-phero__aside tv-fade-in" style={{ ['--d' as string]: '300ms' }}>
              {description ? <p className="tv-lead tv-pretty">{description}</p> : null}
              {children ? <div>{children}</div> : null}
            </div>
          ) : null}
        </div>
      </div>
    </header>
  );
};
