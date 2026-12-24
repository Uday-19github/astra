import { PageHeader } from '@/components/ui/PageHeader';
import { CmsHref } from '@/components/common/CmsHref';
import { ArrowRight } from 'lucide-react';
import { SolutionsLandingCmsConfig } from '@/types/pagesCms';

interface SolutionsLandingHeroProps {
  landing: SolutionsLandingCmsConfig;
  backgroundImage: string;
  onExplore?: () => void;
}

export const SolutionsLandingHero = ({
  landing,
  backgroundImage,
  onExplore,
}: SolutionsLandingHeroProps) => {
  const hero = landing.hero;
  const ctaText = hero.ctaText?.trim() || 'Explore Solutions';
  const ctaLink = hero.ctaLink?.trim() || '#all-solutions';

  const title = hero.title?.trim() || 'Enterprise Solutions';
  const eyebrow = hero.eyebrow?.trim() || 'Our Capabilities';
  const description =
    hero.description?.trim() ||
    'Deploying robust business automation, production-grade intelligence models, and highly secure cloud environments built to scale operations.';


  const action = <>{ctaText}<ArrowRight aria-hidden="true" size={16} /></>;
  return (
    <PageHeader title={title} subtitle={eyebrow} description={description} backgroundImage={backgroundImage}>
      {ctaText && (ctaLink.startsWith('#') && onExplore
        ? <button type="button" className="tv-btn tv-btn--ink" onClick={onExplore}>{action}</button>
        : <CmsHref href={ctaLink} className="tv-btn tv-btn--ink">{action}</CmsHref>)}
    </PageHeader>
  );
};

export default SolutionsLandingHero;
