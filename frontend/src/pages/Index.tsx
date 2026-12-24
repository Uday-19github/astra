import { JsonLd } from '@/components/JsonLd';
import { PageSeo } from '@/components/common/PageSeo';
import { useHomeCms } from '@/contexts/HomeCmsContext';
import { buildCanonical } from '@/lib/seoResolve';
import { seoFromItem } from '@/lib/seoAdmin';
import { DEFAULT_HOME_CMS } from '@/types/homeCms';
import { CtaBand, TvPage } from '@/components/tv/Primitives';
import {
  HomeApproach,
  HomeAudiences,
  HomeHero,
  HomeIntro,
  HomePillars,
  HomeWhy,
  HomeWork,
} from '@/components/home/HomeSections';

const LEGACY_HOME_TITLES = /technology-first growth|technology with precision/i;

const Index = () => {
  const { seo } = useHomeCms();
  // Titles saved under the previous positioning give way to the current brand line.
  const title = seo.seoTitle && !LEGACY_HOME_TITLES.test(seo.seoTitle) ? seo.seoTitle : DEFAULT_HOME_CMS.seo.seoTitle;

  return (
    <TvPage>
      <PageSeo
        defaults={{
          title,
          description: seo.seoDescription || DEFAULT_HOME_CMS.seo.seoDescription,
          url: buildCanonical('/'),
        }}
        seo={{ ...seoFromItem(seo as unknown as Record<string, unknown>), ...(title !== seo.seoTitle ? { seoTitle: title, ogTitle: title, twitterTitle: title } : {}) }}
      />
      <JsonLd />
      <HomeHero />
      <HomeIntro />
      <HomePillars />
      <HomeApproach />
      <HomeAudiences />
      <HomeWork />
      <HomeWhy />
      <CtaBand id="contact" />
    </TvPage>
  );
};

export default Index;
