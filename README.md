# JOELLE — Aesthetic Dentistry

A bespoke digital experience for JOELLE Specialized Dental Center, Baghdad.

## Active creative direction

**A Journey Through Care** — a complete visual narrative that takes visitors from first impression to clinical understanding, specialist expertise, treatment discovery, published results, and appointment contact.

The visual language combines:
- JOELLE's approved Forest / Ivory / Sand / Ink identity.
- A restrained point-and-path motif inspired by NOQTA's idea of a point becoming a journey. NOQTA's palette and logo are not applied to JOELLE.
- Editorial composition, architectural spacing, real clinic-published case imagery, and carefully paced motion.
- Arabic-first typography with IBM Plex Sans Arabic and Inter.

## Phase 2 enhancements
- Keyboard-operable vertical service tabs with correct focus management.
- Branded SVG favicon, Open Graph share image, theme color, and font/image preconnect hints.
- Sticky editorial header that changes tone after the hero.
- Scroll-aware chapter rail on large screens.
- Interactive patient starting-point guide that routes visitors to a relevant service without making a diagnosis.
- Six selectable before/after cases using the exact image pairs published on the center's website.
- A guided starting-point scene with four selectable service paths; it routes to information and does not attempt diagnosis.
- Persistent mobile call / consultation dock.
- Dentist structured data and preview-safe no-index metadata.

## Experience architecture

1. Hero / first impression
2. The care journey
3. About JOELLE
4. Interactive services
5. Guided starting point — the NOQTA-inspired point-to-path interaction
6. Before / after case comparison
7. Appointment and contact

## Development
- Next.js static export
- React 19
- Framer Motion
- Lucide icons
- GitHub Pages preview deployment
- Responsive layouts and reduced-motion support

## Accuracy and trust
- Clinical imagery is referenced from JOELLE's published media library.
- No fabricated patient reviews, staff credentials, or clinical outcome guarantees are introduced.
- AI smile assessment is described as an initial visual review, not a medical diagnosis.
- Appointment request opens WhatsApp with a prepared message for the visitor to review and send; direct phone contact remains available.

## Preview
https://ameersaad2032.github.io/joelle/


## Phase 3 — Point-to-path interaction

The next chapter gives visitors an interactive, non-diagnostic starting point. Selecting a service moves the visual point around the JOELLE orbit and updates the relevant service summary and destination. The NOQTA influence remains a design principle, not a second brand identity.


## Phase 4 — Cinematic case archive

- The six published before/after pairs are presented as an editorial case archive.
- Case changes use a restrained crossfade and scale transition, with a rotating point-and-orbit marker and a large chapter index.
- The comparison slider remains keyboard-operable, with six selectable thumbnail tabs and previous/next controls.
- Case labels remain neutral visual identifiers; no treatment type or outcome is inferred from the imagery.


## Phase 5 — Service pages as individual journeys

- Replaced the generic service-detail layout with a cinematic editorial chapter system for all four service routes.
- Each route now carries its own visual motif, image treatment, service index, and localized call to action.
- Consultation focus points and the care journey use the published service-specific copy in Arabic, English, and Sorani Kurdish.
- FAQ items are keyboard-operable accordions; the page includes a reading-progress line, related-service navigation, and a mobile consultation dock.
- Medical copy remains informational and does not promise outcomes or imply that a procedure is suitable without clinical examination.
