# JOLLE — Website Redesign

A full visual and motion redesign of the existing Joelle Specialized Center for Dental Care and Cosmetic Dentistry website.

## Current development branch

`redesign/joelle-brand-preserving`

## Project principles

- Preserve the original clinic information, service descriptions, contact details, articles, and approved media.
- Redesign the presentation, layout, responsive behavior, transitions, and motion system.
- Do not invent clinical claims, doctors, prices, credentials, or patient results.
- Keep the current production website untouched until the new version is reviewed and approved.

## Phase 1 implementation

- Next.js App Router, React, and TypeScript.
- Arabic homepage layout with responsive navigation.
- Framer Motion entrance, scroll-linked parallax, staged section reveals, chapter navigation, hover, and accordion interactions.
- Interactive before/after comparison sliders using six original image pairs.
- Services, AI information, hotline, success stories, flexible payment, articles, FAQ, and contact sections.
- Booking modal UI (not connected to a booking backend yet).

## Original content and assets

The current implementation references image files hosted by the existing website at `joellesc.iq/wp-content/uploads`. The assets are referenced in place for this first phase; they have not yet been copied into this repository.

English and Kurdish language links temporarily point to the existing site while their full content is audited and migrated.

## Items requiring owner review

- The first FAQ answer on the current Arabic homepage appears unrelated to its question. It is preserved verbatim in this build until the clinic confirms the intended answer.
- The Kurdish homepage currently contains unrelated legacy template sections. Those sections should be reviewed before migration rather than silently copied or rewritten.
- The current AI panel on the original site displays a "Soon" state. The new AI action is therefore shown as unavailable until a real analysis workflow is connected.
- The booking form is a visual prototype only. It does not submit or store patient information.

## Development

```bash
npm install
npm run dev
```

## Verification

```bash
npm run typecheck
npm run build
```

The current production website remains unchanged. Review the redesign branch before merging or deploying.
