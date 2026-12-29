# Performance & Technical SEO

## Delivery model

- CI builds the optimized Next.js output once, then Playwright starts that production build with `next start`. Development-server timings are not used as the production smoke baseline.
- The Next.js Turbopack bundle analyzer runs after the production build and writes a named snapshot to `.next/diagnostics/analyze`.
- CI archives the bundle graph, Playwright JSON report, failure traces, and full-page screenshots for Arabic/English desktop and mobile review. Artifacts are retained for 14 days.

## Homepage performance guardrails

- The hero photograph is a critical image and must retain high fetch priority.
- The student-space and editorial/gallery photographs below the fold remain lazy-loaded.
- Public optimized institutional images retain the existing per-file ceiling of 350,000 bytes, enforced by the unit governance test.
- The production-browser smoke budget caps observed decoded JavaScript chunk bytes on the homepage at 1,500,000 bytes and lab Largest Contentful Paint at 5,000 ms.
- The test reports the measured values in its Playwright annotation. These are CI lab guardrails, not field Core Web Vitals or a Lighthouse score.
- Self-hosted Fontsource fonts must not trigger Google Fonts network requests.

## Indexing and canonical policy

- Public production routes expose localized canonical URLs, Arabic/English hreflang alternatives, Open Graph metadata, Twitter large-image cards, and a meaningful description.
- Preview builds are intentionally `noindex, nofollow`; Preview `robots.txt` disallows all crawling and does not publish a sitemap directive.
- The production sitemap includes public route keys and approved programme/news records. The draft privacy page is excluded.
- Do not emit `lastModified` in sitemap entries until a reliable content-modified timestamp exists. A fixed repository date or `publishedAt` timestamp is not a substitute for an actual modification date.
- Keep the site origin derived from the approved production URL or the Vercel deployment origin. Do not introduce a guessed custom domain.

## Validation coverage

- Every public Arabic and English route: canonical, hreflang, meta description, Open Graph, Twitter metadata, and Preview robots policy.
- `/sitemap.xml` and `/robots.txt`: public route inclusion, localized alternates, privacy exclusion, and Preview crawl blocking.
- Homepage: hero-image priority, below-the-fold lazy loading, JavaScript chunk budget, LCP lab budget, and no external Google Fonts requests.
- Full-page screenshot capture: Arabic/English homepage at mobile and desktop, plus key editorial and student routes.

## Known limitations

- Browser-based visual review from the assistant session may be unavailable independently of the CI screenshot capture. A screenshot artifact is review evidence, not proof that a human visually approved the design.
- No Lighthouse score, CrUX field data, or real-user Core Web Vitals are claimed by this CI workflow.
