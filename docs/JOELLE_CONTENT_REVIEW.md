# JOELLE — Active medical and informational copy review

## Scope

The active static routes render `JoelleLivingFilmExperience`, `ServiceDetailPage`, and the Arabic/English/Sorani Kurdish dictionaries in `lib/joelle-locales.ts`. The review covers the live homepage, four service detail pages, appointment form wording, patient-result notes, and the corresponding three-language labels.

## Review outcome

- The active service descriptions explain the purpose of each service without promising a particular clinical result.
- The service pages state that suitability is determined after clinical examination and review of the patient's health history.
- The result gallery states that results vary by person and that the images are examples from the center's archive.
- The appointment form explains that it prepares a WhatsApp message for the visitor to review and send; it does not claim that a booking is confirmed.
- The active Arabic, English, and Sorani Kurdish copy does not make a pain-free, guaranteed, fixed-duration, or 100%-success claim.

## Content controls to retain

1. Keep clinical suitability conditional on examination and the treating dentist's assessment.
2. Keep before/after images described as examples; do not imply that every patient will achieve the same result.
3. Avoid guaranteed outcomes, unverified patient counts, treatment-time promises, and unsupported payment/financing claims.
4. Keep the WhatsApp handoff distinct from an appointment confirmation.
5. Have the center's clinical lead approve any future treatment-specific claims, prices, financing details, doctor credentials, and patient testimonials before publication.

## Legacy content warning

`lib/content.ts` contains older promotional statements (including numerical satisfaction/guarantee claims, an unverified transformation count, and urgent-care/payment promises). The active routes above do not use that legacy content file. Do not reconnect it to the active site without documentary verification and clinical/management approval.
