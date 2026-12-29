# Alqaser Frontend — Design Research & Direction

## Creative direction

A premium, documentary-led educational identity: strong editorial type, confident whitespace, warm paper neutrals, deep ink/navy, and a cyan-to-blue accent sampled from the official Alqaser crest. The public website uses the institution’s own photography as the primary visual language instead of generic education stock imagery.

The visual direction is informed by award-winning higher-education redesigns that emphasize audience-first information architecture, authentic photography, clear program discovery, high-visibility actions, consistent transitions, and mobile usability. Examples reviewed:

- Wellesley College website redesign (CASE Circle of Excellence Gold, 2025): https://www.case.org/awards/circle-excellence/2025/wellesley-college-website-redesign
- Texas Christian University core website redevelopment (CASE Circle of Excellence Gold, 2026): https://www.case.org/awards/circle-excellence/2026/core-website-redevelopment

These are references for design principles, not templates to copy.

## Photography

- `focus.jpg`: main photo-led hero.
- `hall.jpg`: about and study-space feature.
- `workshop.jpg`: training and program imagery.
- `team.jpg`: collective team image; no individual profiles are invented.
- `pita.jpg`: published partnership documentation.

All original images are preserved under `assets/source-media/`; web delivery uses optimized WebP versions under `apps/web/public/images/alqaser/`.

## Motion approach

The existing IntersectionObserver reveal component and CSS transitions are retained for this release. This avoids a second animation runtime for simple fades and reveals, keeps JavaScript small, and honors `prefers-reduced-motion`. Motion for React remains a suitable extension if a future interaction needs shared-layout transitions, gesture support, or more complex orchestration.

- Motion for React: https://motion.dev/docs/react
- Scroll-triggered animation patterns: https://motion.dev/docs/react-scroll-animations
- Reduced-motion support: https://motion.dev/docs/react-use-reduced-motion

## Next.js and Vercel

- Next.js App Router uses `/[locale]` for Arabic and English.
- Metadata alternates supply canonical and language URLs.
- `outputFileTracingRoot` points to the monorepo root so `packages/contracts` remains available.
- Vercel Root Directory is `apps/web`; enable source files outside the root directory.
- Current Vercel Node.js releases support 26.x, 24.x, and 22.x; new projects default to 26.x. The package engine range allows Node 26.

References:
- Next.js internationalization: https://nextjs.org/docs/app/guides/internationalization
- Next.js Image: https://nextjs.org/docs/app/api-reference/components/image
- Next.js metadata: https://nextjs.org/docs/app/api-reference/functions/generate-metadata
- Next.js monorepo output tracing: https://nextjs.org/docs/app/api-reference/config/next-config-js/output
- Vercel build configuration: https://vercel.com/docs/builds/configure-a-build
- Vercel Node.js versions: https://vercel.com/docs/functions/runtimes/node-js/node-js-versions
- WCAG 2.2: https://www.w3.org/TR/WCAG22/
