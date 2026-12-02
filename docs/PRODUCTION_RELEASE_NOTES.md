# JOELLE — Production release candidate

This branch prepares the reviewed redesign for a controlled production launch.

## Included

- Environment-aware site origin and base path for preview versus the official domain.
- Canonical URLs and language alternates for Arabic, English, and Sorani Kurdish.
- Fail-closed indexing policy: preview remains noindex; only an explicit production build can be indexed.
- A localized 15-route production sitemap and robots file.
- Automated smoke checks for routes, canonical URLs, indexing policy, robots, sitemap, and brand mark.
- Correct document language and direction for English and Sorani routes after hydration.
- Removed duplicate Google Fonts import and deferred off-screen case images.
- Preview builds upload an artifact rather than replacing the shared Pages deployment.
- Manual production deployment gated by custom-domain confirmation.

## Before launch

The official domain already serves the center's existing website. Do not publish to it until management approves the redesign, the existing site is backed up, and the domain owner confirms DNS and GitHub Pages settings.

See `docs/PRODUCTION_LAUNCH_RUNBOOK.md`.
