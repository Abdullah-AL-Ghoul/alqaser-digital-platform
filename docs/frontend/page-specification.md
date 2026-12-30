# Page Specification — Alqaser Public Website

All routes are served under `/[locale]` (`ar` default RTL, `en` LTR) using the Next.js App Router. The site reuses the official brand assets and five previously published institutional photographs.

## Homepage sequence

Student-centred hero → student benefits and application journey → institutional story → services → published programmes → separate impact metrics → documentary gallery → published partner references → student FAQ → final student/contact call to action.

## Route inventory

| Route | Purpose | Editorial composition | Content and interaction |
|---|---|---|---|
| `/[locale]` | Homepage | Student-led hero → benefits → story → services → programmes → impact → gallery → references → CTA | Documented institutional content; source metrics remain separate |
| `/[locale]/about` | Institution story | Documentary masthead → story → vision/student-priority feature → service rows → team photograph | Published story, vision, and services |
| `/[locale]/programs` | Educational catalogue | Shared editorial masthead → enrollment notice → programme cards and result count | Verified records only; actual registration state shown explicitly |
| `/[locale]/programs/[slug]` | Programme detail | Breadcrumb/status → narrative description and media → facts rail | Duration, audience, schedule, eligibility, and registration state from source record |
| `/[locale]/gallery` | Photo archive | Shared masthead → category filter buttons → responsive image grid → accessible lightbox | Nine published/curated images (five original + four EXIF-stripped archive derivatives), alt text, captions, filtering, live count, keyboard navigation |
| `/[locale]/partners` | Published references | Shared masthead → historical-source note → numbered reference cards → PITA documentation → inquiry CTA | No implication that a historical reference proves an active partnership |
| `/[locale]/news` | News and events | Shared masthead → verified article listing or honest empty state | No fabricated posts, photos, participant names, or dates |
| `/[locale]/news/[slug]` | Article detail | Article layout, metadata, sharing controls | Localized 404 for missing or unpublished records |
| `/[locale]/join` | Applications | Form and transparent review/WhatsApp notice | No receipt or acceptance claim before a live backend exists |
| `/[locale]/contact` | Contact | Location context, published channels, inquiry CTA | Confirmed hours: daily except Friday, 9:00 AM to 1:00 PM (confirm seat availability before visiting) |
| `/[locale]/privacy` | Privacy information | Draft notice plus a clear explanation of the WhatsApp application handoff | Marked in preparation and kept noindex pending institutional approval; explains that the site does not currently store application details and the visitor must press Send in WhatsApp |
| `/[locale]/[...notFound]` | Recovery | Branded localized recovery screen | Safe navigation back to useful content |

## Shared behaviour

- `/` redirects to `/ar`.
- Language switching preserves equivalent routes where available.
- All pages support RTL/LTR and logical CSS properties.
- A keyboard-visible skip link targets the focusable main landmark on every locale route.
- The homepage FAQ uses Radix UI accordion disclosures (`@radix-ui/react-accordion`) with localized questions and answers, and the first item open by default.
- Next.js Image serves optimized WebP media with stable aspect ratios and responsive `sizes`.
- Motion is progressive enhancement and respects `prefers-reduced-motion`.
- Registration uses the WhatsApp handoff until a verified backend endpoint is deployed.
- The public site does not invent testimonials, participant outcomes, events, current partnership commitments, or aggregate impact totals.


## Performance and discovery requirements

- CI browser smoke tests run against the optimized production build, not `next dev`.
- The homepage prioritizes the hero photograph and defers below-the-fold photographs.
- All localized public routes expose canonical, Arabic/English hreflang, descriptions, and social-card metadata.
- Preview is always noindex and blocked by its robots policy; the draft privacy page is excluded from the production sitemap.
