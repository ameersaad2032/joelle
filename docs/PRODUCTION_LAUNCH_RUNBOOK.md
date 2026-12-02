# JOELLE — Production release runbook

## Release candidate

- Target: https://joellesc.iq
- Preview: https://ameersaad2032.github.io/joelle/
- Production branch: `main`
- Release candidate branch: `release/joelle-production`
- Rendering: Next.js static export on GitHub Pages
- Languages: Arabic, English, Sorani Kurdish

## Current-state warning

The official domain currently serves the center's existing website. This release candidate must not replace it until the center authorizes the launch, the existing website is backed up, and the domain owner approves the DNS and hosting change.

## Production configuration included

1. Environment-aware base path: `/joelle` for preview builds and the domain root for production.
2. Canonical URLs and language alternates for Arabic, English, and Sorani Kurdish.
3. Fail-closed indexing: preview builds are noindex and disallow crawling; only an explicitly marked production build can be indexed.
4. A 15-route localized production sitemap and a matching robots file.
5. Automated route, canonical, robots, sitemap, and brand-mark checks.
6. A manual production workflow with a required custom-domain confirmation input.
7. Preview builds upload a review artifact instead of overwriting the shared GitHub Pages deployment.

## Launch prerequisites — management / domain-owner approval

- [ ] Center management approves the design, content, services, clinical imagery, and patient-image usage rights.
- [ ] The center confirms the official Arabic, English, and Kurdish names, address, phone, email, and booking destination.
- [ ] The clinical lead approves treatment information and patient-result captions.
- [ ] The existing website and database are backed up and the rollback process is tested.
- [ ] The domain owner authorizes replacing the current website and controls the DNS zone.
- [ ] GitHub Pages is configured for `joellesc.iq` in repository settings.
- [ ] DNS is updated by the domain owner according to GitHub Pages' current custom-domain instructions.
- [ ] HTTPS is available and enforced before launch.
- [ ] The center provides its approved analytics / tag-manager ID if external reporting is required.

## Build and deployment

1. Merge the reviewed production pull request into `main` only after management approval.
2. Confirm the Pages custom domain and DNS are ready. Do not dispatch deployment before this point.
3. In GitHub Actions, run **Build and deploy JOELLE production** on `main`.
4. Leave `confirm_domain` false to build and verify the production artifact without publishing it.
5. Set `confirm_domain` true only when the domain owner confirms domain configuration and authorizes replacing the current website.
6. Verify the deployment URL, HTTPS, canonical URLs, robots file, sitemap, and all 15 routes.

## Post-launch acceptance

- [ ] Arabic homepage and four service pages load.
- [ ] English homepage and four service pages load.
- [ ] Sorani Kurdish homepage and four service pages load.
- [ ] Appointment form opens and WhatsApp is correctly prefilled.
- [ ] Phone and map links work on mobile and desktop.
- [ ] Images, fonts, reduced-motion behavior, keyboard navigation, and mobile safe-area spacing work on real devices.
- [ ] Google Search Console is verified and the sitemap is submitted.
- [ ] Analytics events are checked without collecting names, phone numbers, or treatment details.
- [ ] Reception receives and confirms a real test inquiry.

## Rollback

If the launch causes a critical issue, pause further deployments and restore the previous website from the verified backup or revert the approved DNS/hosting change with the domain owner. Keep the previous site backup until the new release is accepted.

## Known limitations

- No analytics provider ID is configured; events currently enter the page data layer only.
- GitHub Pages is static hosting; it does not provide a private appointment database or patient-record system.
- The appointment flow opens WhatsApp for the visitor to review and send. A WhatsApp handoff is not a confirmed appointment.
- GitHub Pages limits server-side controls, security headers, and advanced caching. If the center requires backend booking, dynamic content management, or custom security headers, host the approved build on a managed platform with those capabilities.
