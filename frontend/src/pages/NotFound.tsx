import { Link, useLocation } from 'react-router-dom';
import { PageSeo } from '@/components/common/PageSeo';
import { buildCanonical } from '@/lib/seoResolve';
import { Btn, PageHero, TvPage } from '@/components/tv/Primitives';
import { NAV_ITEMS } from '@/components/tv/content';
import '@/components/tv/pages.css';

const NotFound = () => {
  const location = useLocation();
  return (
    <TvPage>
      <PageSeo
        seo={{ robotsIndex: false, robotsFollow: false }}
        defaults={{
          title: 'Page not found | TechVistar',
          description: 'The page you requested does not exist or may have been moved.',
          url: buildCanonical(location.pathname),
        }}
      />
      <PageHero
        eyebrow="Error 404"
        title="This page is not available."
        lead="The address may have changed, or the page may have moved. Everything else is still where you would expect it."
        aside={<div className="tv-actions"><Btn to="/" variant="ink">Back to home</Btn><Btn to="/contact" variant="ghost">Contact us</Btn></div>}
      />
      <section className="tv-section tv-section--white tv-section--tight">
        <div className="tv-wrap">
          <p className="ip-label">Continue to</p>
          <ul className="ip-index">
            {NAV_ITEMS.filter((n) => n.to !== '/').map((n, i) => (
              <li key={n.to}><Link to={n.to}><span className="tv-index">{String(i + 1).padStart(2, '0')}</span>{n.label}</Link></li>
            ))}
          </ul>
        </div>
      </section>
    </TvPage>
  );
};

export default NotFound;
