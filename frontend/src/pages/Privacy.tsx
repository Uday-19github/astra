import { PageSeo } from '@/components/common/PageSeo';
import { buildCanonical } from '@/lib/seoResolve';
import { Link } from 'react-router-dom';
import { PageHero, TvPage } from '@/components/tv/Primitives';
import '@/components/tv/pages.css';

export default function Privacy() {
  return (
    <TvPage>
      <PageSeo defaults={{
        title: 'Privacy Policy | TechVistar',
        description: 'How TechVistar handles project inquiries, applications, newsletter requests and site usage.',
        url: buildCanonical('/privacy'),
      }} />
      <PageHero eyebrow="Legal" title="Privacy notice" />
      <section className="tv-section tv-section--white">
        <div className="tv-wrap">
          <div className="ip-prose">
            <h2>Project inquiries</h2>
            <p>We use the name, email, phone number, company, project details and service choices you submit to assess your request and contact you. Please leave passwords and confidential client records out of your message.</p>
            <h2>Applications</h2>
            <p>Our hiring team uses your application, experience, contact details and résumé to evaluate your suitability for a role. Only include information relevant to your application.</p>
            <h2>Newsletter</h2>
            <p>When you subscribe, we record your email and the source of the signup. To stop receiving updates, contact us using the link below.</p>
            <h2>Storage and site usage</h2>
            <p>Our site uses a database for submissions and Cloudinary for uploaded files. Hosting services process requests to operate the site. Workspace sign-in uses a session cookie. When enabled, Google Analytics and Microsoft Clarity help us understand page usage and interactions.</p>
            <h2>Questions and requests</h2>
            <p>For access, correction, retention or deletion inquiries, use the email listed on our <Link to="/contact">contact page</Link>. Tell us which request or application you mean, without attaching identity documents to your first message.</p>
          </div>
        </div>
      </section>
    </TvPage>
  );
}
