# JOELLE — Conversion tracking and campaign attribution

## What is implemented

The current Arabic, English, and Sorani Kurdish experiences emit first-party events to the standard browser `window.dataLayer` interface. The event payload is compatible with Google Tag Manager custom-event triggers and can be mapped to GA4 later.

No Google Analytics or Tag Manager ID is configured in this repository. Until the center supplies and approves a measurement ID/container, these events remain in the page's data layer and are **not sent to an analytics provider**.

## Events

| Event | Meaning | Suggested reporting |
| --- | --- | --- |
| `joelle_booking_form_open` | A visitor opened the appointment form | Booking interest |
| `joelle_booking_form_submit` | Required form fields passed validation and the visitor chose to continue | Form completion intent |
| `joelle_whatsapp_handoff` | The site handed the visitor to WhatsApp with a prepared message | WhatsApp contact intent |
| `joelle_phone_click` | A visitor tapped a telephone link | Call intent |
| `joelle_map_click` | A visitor opened the map link | Visit intent |
| `joelle_service_navigation` | A visitor opened a service page from a guide or related-service link | Service interest |

The WhatsApp handoff is **not** proof that a message was sent or that an appointment was confirmed. Confirmed appointments should be counted from the center's reception/booking records.

## Attribution fields

Events include the page path, locale, CTA position, service slug where relevant, and campaign attribution:

- `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`
- First landing path for the current browser session
- Referring hostname only (not the full referrer URL)

The same campaign/source summary and a short JOELLE reference code are appended to the prefilled WhatsApp message. This helps reception identify whether an inquiry came from the homepage or a specific service page and which campaign was involved.

Campaign attribution is held in session storage for the current browser session only. If storage is unavailable, attribution falls back to the current page/referrer.

## Privacy boundaries

- Names, phone numbers, email addresses, and treatment notes are never sent to the analytics data layer.
- The form still opens WhatsApp for the visitor to review and send; the site does not send the message automatically.
- Do not configure GTM variables to capture form field values or WhatsApp message text.
- Treat `joelle_whatsapp_handoff` as a contact-intent metric, not a confirmed booking.

## Activation checklist

1. Obtain the center's approved Google Tag Manager container ID or GA4 measurement ID.
2. Add the approved tag/container in the site's root layout (or via a consent-aware tag manager integration).
3. Create GTM Custom Event triggers for the event names above.
4. Map the safe fields to GA4 event parameters; do not map form fields or other personal data.
5. Mark `joelle_whatsapp_handoff` as a key event only if the dashboard clearly labels it as **WhatsApp contact intent**.
6. Re-test Arabic, English, Kurdish, desktop, and mobile before enabling production reporting.
