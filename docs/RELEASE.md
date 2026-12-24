# TechVistar release and recovery

Use Node 24 and npm 11. Install each subproject using npm ci. Never serve a development server publicly. See backend/.env.example and frontend/.env.example. Keep local secrets in ignored .env files or inject per process. No real keys belong in the frontend except explicitly public identifiers.

## API

Use a unique MONGODB_URI with an explicit database name per environment. Configure the three Cloudinary fields from a separate staging account. Generate independent random 32-byte signing values using a secret manager. Both JWT fields are required for compatibility with existing configuration. Access tokens expire after 15 minutes by default. No automatic refresh endpoint exists. A remembered session retains its cookie only through the same expiry. Logging out increments the account session version and ends all sessions. This upgrade requires signing in again. Use same-site HTTPS hosts for reliable cookie delivery. Allow only exact UI origins in CLIENT_URL. Cross-site cookies may be restricted by browsers.

Set NODE_ENV=production, bind to the intended interface and confirm the actual proxy chain before setting TRUST_PROXY_HOPS. Use zero behind no proxy. Render configuration assumes one trusted hop and direct API access restricted to that proxy. Rate limits are process-local. Add shared enforcement before deploying multiple replicas. Keep diagnostics in private logs. Alert on readiness errors, login throttling and contact failures.

From backend run npm run type-check, npm test, npm run build, npm start. Confirm GET /api/health responds 200 with status ok. Startup has bounded server-selection retries. Failure stops production. Development can report degraded 503. Never run a fixture loader on a live database. For first admin creation use one-time ALLOW_ADMIN_BOOTSTRAP=yes plus DEFAULT_ADMIN_EMAIL and a strong unique DEFAULT_ADMIN_PASSWORD (16 characters minimum, 72 UTF-8 bytes maximum) in the operator process, then node dist/database/seedAdmin.js. Unset those variables immediately. The web process never requires them.

Local fixture verification requires a fresh disposable MongoDB on 127.0.0.1, database techvistar_audit, NODE_ENV=test and ALLOW_LOCAL_RESEED=yes. Only use the compiled seedData, seedIndustries and seedOffices scripts on an empty disposable instance. They replace collections. Use the bootstrap script with qa@example.com and a generated disposable password. Then unset both opt-ins, set NODE_ENV=production, PORT=5018, BIND_HOST=127.0.0.1 and CLIENT_URL=http://localhost:8097 in the server process. Start the compiled server without bootstrap credentials. From a separate test process set PORT, SMOKE_LOCAL=yes, DEFAULT_ADMIN_EMAIL and DEFAULT_ADMIN_PASSWORD to the test account and run npm run test:production. The test writes one synthetic inquiry and checks the default five-failure login limit. For a separate local BSON restore rehearsal set MONGODB_URI to that disposable audit DB and run node scripts/rehearse-recovery.mjs. Dispose of the entire temporary instance after the tests.

## Frontend

From frontend run npm run type-check, npm run lint and npm run build. Set VITE_API_BASE_URL before building to the HTTPS API origin without /api. Only local tests should use http://localhost:5018. Set VITE_SITE_URL to the approved site. Set the public Cloudinary name to the matching staging or production account. Leave tracking IDs empty without approval. Preview using npm run preview -- --host localhost --port 8097. Test login, browser refresh, dashboard, export, contact, careers and signed-out redirect. Never promote an artifact built for loopback.

## Recovery and rollout

From the repository root run `node backend/scripts/release-check.mjs frontend` with the public build variables, then `node backend/scripts/release-check.mjs backend` in the trusted API environment after compilation. Never expose backend secrets to the frontend build. The script reads injected variables and local storage permissions only. It makes no network requests. A successful check still requires the external evidence below.

For this release configure INQUIRY_NOTIFY_TO as one monitored staff mailbox. The feature stays off when unset. After a successful save the API sends an alert containing the staff inbox link without customer fields. SMTP delivery is best effort. There is no automatic retry queue. Monitor the inbox directly and alert on delivery errors. Verify arrival with a synthetic submission in authorized staging before launch.

Keep a release record outside Git with the credential retirement timestamp, restore rehearsal outcome, tested asset access and deletion, controlled inbox and reset confirmation, verified public origin, DNS and TLS checks, and rollback owner. Keep credentials, applicant files and password reset links out of that record.

- Before any production change, have the database owner rotate the exposed credential, review access history, grant a dedicated least-privilege principal and verify the old credential is retired. Do not reuse the original download. Check other copies and remotes separately.
- Configure encrypted managed snapshots and point-in-time recovery where supported. Proposed policy pending approval is daily snapshots retained for 30 days with a separate restricted restore role. Agree acceptable loss and restoration time with the owner. Record snapshot ID, timestamp, application revision, schema version and media inventory. Protect Cloudinary assets separately.
- Rehearse into a new isolated cluster with outgoing mail, automation and external writes disabled. Compare counts, indexes, unique constraints and sampled content. Test admin sign-in, reads and a synthetic write. Capture recovery time and sign-off. The local BSON test covers one synthetic collection only.
- Deploy to staging first. Use backward-compatible migrations and keep the previous compatible build available. For an incident, stop writers, preserve the failing state and obtain explicit approval before cluster cutover. Restore into a new target, validate, update the secret reference, invalidate old sessions and monitor. Never overwrite the source during rehearsal.
- No deployment is authorized. Cloudinary upload/delivery, SMTP, managed snapshots, external origins and end-user performance require separate staging verification. Mail variables alone do not implement delivery.

## Staff access and recovery

New accounts require the one-time bootstrap opt-in described above. For restricted staff, set BOOTSTRAP_ROLE and BOOTSTRAP_NAME as well. An existing account is never overwritten. The original staff accounts keep their assigned admin role. Provision and review grants separately before a release. Set disabled on an account to suspend access and increment sessionVersion before reinstating it. No live accounts were modified.

|Role|Granted scope|
|---|---|
|admin and legacy superadmin|All administrative actions including permanent deletion|
|manager|Operational dashboard, content, configuration, inquiries, hiring and media. Permanent deletion denied.|
|editor|Catalog and FAQ editing, media uploads and page configuration reads|
|sales|Inquiries and newsletter lists, individual status updates and bulk status actions|
|recruiter|Jobs, applications and résumé delivery|
|viewer|Catalog and FAQ reads only|

The API enforces the policy on each protected request. UI filtering covers navigation and global search. Some shared list controls remain visible to restricted roles, and unauthorized requests return 403. Tailor these controls before onboarding restricted staff.

For email recovery configure MAIL_HOST, MAIL_PORT, MAIL_USER, MAIL_PASS and a verified MAIL_FROM sender. The first CLIENT_URL must be the correct trusted UI host. Use port 465 for implicit TLS or a STARTTLS-enabled port. Reset links expire after 15 minutes and invalidate existing sessions when used. No credentials or links should be logged. Without SMTP the page gives an unavailable message. In local tests npm run test:staff requires the same isolated smoke environment and an explicit CLIENT_URL. It captures mail in process, writes test staff records, changes fixture SEO and disables its temporary accounts. Never run verification against a deployed database.

For media, configure the backend Cloudinary credentials and matching frontend public name. Mount a private durable UPLOAD_DIR for résumé originals, restrict access, define retention and include it in recovery. File type checks are not malware scanning. Validate signed access, deletion and recovery with approved staging assets before collecting real applicant data. Review the privacy copy, storage practices and tracking consent before launch.

The CI workflow runs builds, tests and high-severity dependency checks without deploying. Its Linux runner configuration has not been exercised in this local Windows session.
