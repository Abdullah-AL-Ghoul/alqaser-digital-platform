# Design System — Alqaser Educational Space

**Direction:** Student-first editorial institutional experience
**Implementation:** Next.js 16 · React 19 · Tailwind CSS v4 · `apps/web/src/app/globals.css`

## 1. Experience principles

- The student is the primary audience; requesting a seat is the homepage's main conversion path.
- Editorial pages prioritize clear reading hierarchy, accurate programme status, and documented institutional content.
- Use documentary photography from previously published Alqaser material. Add student portraits, stories, and work showcases only when the institution supplies approved media and copy.
- Preserve the recognizable identity through deep navy, warm ivory, restrained gold, and the official cyan as a supporting accent.

## 2. Runtime color tokens

| Token | Runtime value | Role |
|---|---|---|
| `--alq-navy` | `#101A4F` | Primary dark anchor |
| `--alq-navy-elevated` | `#1A2668` | Elevated cards on navy |
| `--alq-navy-border` | `#34418A` | Borders on dark surfaces |
| `--alq-blue` | `#101A4F` | Primary action |
| `--alq-blue-hover` | `#223080` | Action hover state |
| `--alq-blue-soft` | `#FFF0C9` | Soft accent surface |
| `--alq-cyan-brand` | `#0EFCFE` | Original crest cyan; use sparingly |
| `--alq-cyan-luminous` | `#FFC233` | Gold highlight on dark surfaces (legacy token name) |
| `--alq-cyan-ink` | `#855400` | Accessible warm accent on light surfaces |
| `--alq-canvas` | `#FFF8EA` | Warm ivory page canvas |
| `--alq-surface` | `#FFFFFF` | Elevated cards and content surfaces |
| `--alq-stone` | `#ECEEF2` | Neutral support surface |
| `--alq-stone-warm` | `#F7EEDB` | Warm alternating surface |
| `--alq-ink` | `#101534` | Primary text |
| `--alq-ink-secondary` | `#3F4C67` | Body text |
| `--alq-ink-muted` | `#58647D` | Supporting metadata |
| `--alq-ink-inverse` | `#F7F6F2` | Text on dark surfaces |
| `--alq-ink-inverse-muted` | `#B8C5DE` | Supporting text on dark surfaces |

The runtime token `--alq-cyan-luminous` currently contains gold (`#FFC233`). Treat the name as legacy: do not use it for cyan text or infer its color from its name. Rename it consistently only in a dedicated token migration.

## 3. Typography

- Arabic display and headings: **Alexandria**.
- Arabic body and UI: **IBM Plex Sans Arabic**.
- English display and body: **Inter**.
- Use tabular numerals for counters and metadata where appropriate.
- Avoid adding font families for decorative variety. Create hierarchy through size, weight, measure, and spacing.

## 4. Editorial layout and components

- `EditorialPageHeader` is the shared page masthead for programme catalogues, the gallery, partner references, and news.
- The About page retains a documentary photo-led masthead.
- Programme cards prioritize title, audience, verified duration, publication state, and registration status.
- Programme details use a clear status badge and a facts rail for duration, audience, schedule, eligibility, and registration.
- Gallery uses responsive image cards, toggle buttons with `aria-pressed`, a live result count, and a Radix Dialog lightbox with keyboard navigation.
- Partner cards identify archive references from previously published materials. They must not imply an active relationship unless newly confirmed.
- Empty states offer useful routes without fabricating content.

## 5. Motion and accessibility

- Prefer `transform` and `opacity` for transitions; avoid scroll hijacking, autoplay carousels, heavy blur, and decorative motion.
- Honour `prefers-reduced-motion`; motion must never hide required content.
- Keep controls keyboard-operable with visible focus indicators, accurate ARIA semantics, localized labels, and RTL/LTR direction.
- Provide a keyboard-visible skip-to-content link and a programmatically focusable main landmark so keyboard users can bypass repeated navigation.
- Audit every public Arabic and English route against the WCAG 2.2 AA axe-core rule set in Playwright.
- Use logical CSS properties and responsive image `sizes` values.
- Keep page headings semantic and use exactly one page-level `h1` per route.

## 6. Content integrity and media

- Four published impact indicators remain separate by source label and unit.
- The published 100-hour programme retains its verified duration and closed registration status until a new cohort is confirmed.
- News and events remain empty until verified announcements are supplied.
- Historical partner references must be described as archive references, not live partnership commitments.
- Use the five previously published institutional photographs; do not invent testimonials, participant outcomes, student names, or event dates.

## 7. Motion system

The public site uses a lightweight progressive-enhancement system built from CSS transitions/keyframes and `IntersectionObserver`. It intentionally avoids a new animation runtime dependency.

- `MotionReveal` supports `up`, `down`, `start`, and `end` directions, logical RTL/LTR movement, bounded delay/duration/distance values, and viewport thresholds.
- Hero copy uses a short entrance stagger. Content cards use small, capped delays rather than a long cascading sequence.
- Impact cards, programme previews, partner references, and gallery cards reveal as they enter the viewport.
- The mobile drawer and gallery lightbox use short opacity/transform transitions; Radix continues to own focus management and dialog semantics.
- Motion targets `opacity` and `transform`; avoid animating layout dimensions or applying continuous scroll-linked movement to large surfaces.
- The `prefers-reduced-motion` setting disables entrance, drawer, lightbox, hover-lift, and scroll-reveal motion. Reveal content remains visible even when the preference changes while the page is open.
- If JavaScript or `IntersectionObserver` is unavailable, content stays visible rather than being left hidden.

Motion is an enhancement only: it must not delay access to calls to action, conceal content from assistive technology, or add unnecessary movement to student-facing forms.

## 8. Photography and visual storytelling

- Institutional images are resolved from the typed media registry; page components must not duplicate public image paths or write new alt text when an approved localized description already exists.
- The optional `focalPoint` metadata is a CSS object-position value for intentional cover crops. Keep it unset when no reliable focal point has been reviewed; `MediaFrame` falls back to the image center.
- `MediaFrame` supports a caption below the image or a high-contrast bottom overlay, with an optional localized category label. Use overlay captions for editorial story compositions and below-image captions where the image needs more breathing room.
- Build asymmetric compositions from the actual source ratios: give the lead student/study image visual priority and use supporting images for the space and training context. Keep mobile order linear and captions readable without hover.
- Preserve the original pixels, embedded marks, aspect ratio, and meaning. Use object positioning and framing only; do not fabricate subjects, remove context, or present documentary material as a staged campaign photograph.
- For future images, add the optimized derivative and a registry record, provide approved Arabic and English alt text/caption, specify dimensions and an optional reviewed focal point, then add a gallery entry. Do not publish an image by adding a bare path to a page component.
- Keep `next/image` responsive `sizes` accurate, preload only the above-the-fold hero image, and avoid eager-loading gallery or below-the-fold assets.
- Captions and category labels must remain visible on touch devices and with reduced motion enabled.

## 9. Performance and technical SEO

- Preload only the true above-the-fold critical imagery; keep student-space and gallery images lazy by default.
- Preserve the 350 KB per-file optimized-image guardrail for the existing published media inventory.
- Keep Arabic and English fonts self-hosted; avoid runtime Google Fonts requests.
- Maintain unique canonical, hreflang, title, description, Open Graph, and Twitter metadata per localized route.
- Exclude draft privacy content from the public sitemap. Preview deployments remain noindex and blocked in robots.txt.
- Do not add sitemap last-modified dates until a content record provides a true modified timestamp.
- Use the production build for browser smoke checks and retain bundle analysis/screenshots so performance regressions can be investigated.
