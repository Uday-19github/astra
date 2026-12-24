import { CmsHref } from '@/components/common/CmsHref';
import { ArrowRight } from 'lucide-react';
import { PageHeader } from '@/components/ui/PageHeader';
import {
  DEFAULT_INDUSTRIES_LANDING_CMS,
  IndustriesLandingCmsConfig,
} from '@/types/pagesCms';

interface IndustriesLandingHeroProps {
  landing: IndustriesLandingCmsConfig;
  backgroundImage: string;
  onExplore?: () => void;
}

export const IndustriesLandingHero = ({
  landing,
  backgroundImage,
  onExplore,
}: IndustriesLandingHeroProps) => {
  const hero = landing.hero;
  const ctaText =
    hero.ctaText?.trim() || DEFAULT_INDUSTRIES_LANDING_CMS.hero.ctaText;
  const ctaLink =
    hero.ctaLink?.trim() || DEFAULT_INDUSTRIES_LANDING_CMS.hero.ctaLink;

  const title = hero.subtitle?.trim() ? (
    <>
      {hero.title}
      <br />
      <span className="hero-highlight-text--static inline-block font-black">
        {hero.subtitle}
      </span>
    </>
  ) : (
    hero.title || 'Industries we serve'
  );


  const action = <>{ctaText}<ArrowRight aria-hidden="true" size={16} /></>;
  return (
    <PageHeader title={title} description={hero.description} backgroundImage={backgroundImage}>
      {ctaText && (ctaLink.startsWith('#') && onExplore
        ? <button type="button" className="tv-btn tv-btn--ink" onClick={onExplore}>{action}</button>
        : <CmsHref href={ctaLink} className="tv-btn tv-btn--ink">{action}</CmsHref>)}
    </PageHeader>
  );
};

export default IndustriesLandingHero;
