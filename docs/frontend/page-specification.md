# Page Specification — Alqaser Public Website

All public routes are served under `/[locale]` (`ar` default RTL, `en` LTR) using the Next.js App Router. The official logo and five original photographs from the previously published Alqaser website are restored and served as optimized WebP media.

| Route | Purpose | Primary Composition | Content / Interaction |
|---|---|---|---|
| `/[locale]` | Official homepage | Asymmetric photo-led hero → story split → four separate impact cards → services → program feature → three-frame gallery → partners → final CTA | Original published copy, photography, metrics; metrics never combined |
| `/[locale]/about` | Institution story | Photo hero → story statement → vision + student-first feature → numbered service rows → team photograph | Uses published vision and story; no proposed mission is presented as official |
| `/[locale]/programs` | Educational catalog | Intro → filters/catalog → responsive program feature or empty state | Published program record; current cohort is closed |
| `/[locale]/programs/[slug]` | Program detail | Breadcrumbs → cover photo and description → facts rail | Shows 100 published training hours; directs visitors to contact while registration is closed |
| `/[locale]/news` | News and events | Editorial listing or refined empty state | No fabricated posts or dates |
| `/[locale]/news/[slug]` | News detail template | Article layout, metadata, share actions | Localized 404 for missing/unpublished records |
| `/[locale]/partners` | Published partner references | Partner cards + original PITA documentation graphic + partnership CTA | Describes references as they appeared in the previous published site; does not invent active commitments |
| `/[locale]/gallery` | Institutional gallery | Responsive masonry-style grid + lightbox | Five original public images; keyboard navigation and localized captions |
| `/[locale]/join` | Applications and partnership inquiries | Unified form + administrative review notice | Never fabricates success; live submission requires deployed NestJS API |
| `/[locale]/contact` | Contact information | Location context + contact cards + inquiry CTA | Address, hours, email, WhatsApp, Instagram reproduced from the published source |
| `/[locale]/privacy` | Privacy information | Plain-language structured notice | Clearly marked in preparation and kept noindex until institutional policy approval |
| `/[locale]/[...notFound]` | Not found | Branded recovery state | Localized navigation; no stack traces |

## Shared behavior

- `/` redirects to `/ar`.
- Language switching preserves equivalent route when available.
- All page content supports RTL/LTR and logical CSS properties.
- Next.js Image serves optimized WebP media with stable aspect ratios.
- `MotionReveal` progressively enhances content with `IntersectionObserver`; reduced-motion devices retain static content.
- The registration interface reports endpoint unavailability rather than success until the backend endpoint exists.
