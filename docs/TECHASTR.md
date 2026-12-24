# TECHASTR brand migration

The dedicated branch is codex/techastr. The pre-migration application checkpoint is 26ad6df. Untracked local design archives, design.py and the six design folders remain outside the application commit.

## Approved artwork and implementation

The source horizontal-color.png has the same SHA-256 hash as the PNG in local design set 6. The six horizontal and symbol SVG variants in frontend/public/brand are exact copies from that set. Use horizontal-color on white, horizontal-white on navy, and horizontal-black for one-color printing. The color symbol is the square app mark. The master SVGs have no text font dependency.

Run node frontend/scripts/render-hero.mjs to regenerate the raster derivatives and reflection mask from the approved paths. The navy portion is one connected path. The accent is a second path. The hero composites two transparent WebPs without rotating either shape. Gradients, edge strokes and ten offset layers simulate glass and depth. Reduced motion and devices reporting at most two logical processors display static pieces. The full combined WebPs are available as standalone artwork. No runtime 3D dependency was added.

Brand configuration lives in frontend/src/lib/brand.ts and frontend/src/brand.css. Primary navy is #082B55, secondary and accent blue #2563EB, hover #1649BA, white background #FFFFFF, cool surface #F2F7FF, secondary text #435471 and border #DCE3EE. Dark surfaces use #061B35 and #082B55 with #96BCFF focus. Existing project artwork, third-party icons and semantic status colors remain.

## Scope and compatibility

The application now includes branded navigation, admin shell and sign-in, loading and recovery, error pages, public copy, job applications, defaults, structured data, favicon, install icons, sharing image, dashboard exports and account recovery email. Selected page copy is normalized on public reads. No database migration is required. Saved admin content and client records remain original. Review custom uploaded artwork, rich media, historic testimonials and filenames before public release. The original quotation wording remains in stored documents. Brackets in supplied static testimonials indicate an editorial name substitution. Verify permission before publishing those quotes or existing claims such as the footer rating.

Keep the existing canonical host, sitemap and robots URLs, company mailboxes, social URLs and @TechVistar handle until ownership of replacements is confirmed. Preserve TechVistar Solutions Pvt. Ltd. as supplied. A deployment with MAIL_FROM already configured should review its display name separately. The local default changes only the display name. The logo in email is hosted on CLIENT_URL and will require a reachable public frontend when deployed.

Internal exceptions include package and infrastructure names, MongoDB URLs, Cloudinary folders and asset tests, storage keys and theme events, whyJoinTechVistar request/model properties, route verification hosts, compatibility matchers and historical documentation. The existing local TECHASTR SVG aliases stay available for saved URLs. Prior hero images have been removed from the public bundle. No new domain, DNS change, live deployment, real email delivery or production database access occurred.

The route inventory has no separate client sign-in, client portal, invoice or proposal generator, standalone maintenance screen or AI assistant to migrate. New CRM, marketing and AI features remain future work.

## Domain change only if separately approved

Inventory indexed URLs, redirects and high-value backlinks first. Verify both properties in Search Console and back up the existing routing configuration. Prepare a one-to-one permanent redirect map retaining paths and query strings. Test for loops, chains and missing pages. Change the site URL configuration, canonical defaults, static sharing metadata, organization URL, sitemap and robots references together. Submit the new sitemap and applicable address change in Search Console. Request updates to important backlinks. Monitor indexing, clicks, crawl errors and referral traffic, retaining the old host and redirects. Treat email and legal changes as separate decisions.

## Verification record

- Both production builds, frontend type-check, backend compiler and media test suites passed. ESLint reported 0 errors and 25 existing Fast Refresh warnings. Vite retained its bundle size and Zod annotation warnings.
- Compiled local API, throwaway MongoDB and Chrome were used for login, dashboard, public pages, recovery, navigation, detail pages, application form and 404. The generated PDF had TECHASTR in the file name and title and embedded image data. The mail test intercepted transport and checked subject, text, logo and matching reset links. Real SMTP and cloud media were not exercised.
- The first browser sweep revealed blank CMS titles. The final build was retested for About, Careers, Industries, Contact, a job page, home, legacy CMS display and static assets. The earlier admin screenshot and export preceded final shared token references and static metadata tweaks. No authentication behavior changed.
- Local cold-cache homepage samples at 1440, 768 and 390 pixels measured LCP 3012, 440 and 404 ms and CLS 0, 0.00012 and 0.00037. The earlier symbol measured 2644, 2612 and 532 ms. Cache and machine load vary. The desktop result misses the 2500 ms target. Dashboard CLS was 0.343 and remains an open issue. No field metrics or ranking guarantees.
- The two new hero layers total 82,850 bytes desktop and 24,604 bytes mobile versus 116,262 and 33,254 bytes. The reflection mask adds 161 bytes. Browser testing confirmed both layers, the alignment, accent, reflection and idle animations and no animations under reduced motion. No horizontal overflow at the three homepage widths. Public legacy CMS test returned the new name and horizontal logo.
