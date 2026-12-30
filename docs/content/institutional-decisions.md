# Institutional Decisions Log — Alqaser Public Website

**Date recorded:** 2026-12-30
**Recorded by:** Request owner decisions during Phase 1 execution on `main`

| # | Decision area | Status | Decision / chosen default | Implementation note |
|---|---|---|---|---|
| 1 | Archive photos & consent | **Answered (provisional shortlist)** | Select curated JPG/PNG photos only (no `heic-convert` installed) from `C:\Users\abdal\Desktop\ارشيف المؤسسة -20261230T085337Z-1-001`. Subject to owner confirmation that identifiable people and rights holders consent to public publication. | `sharp@0.35.6` pre-flight confirmed HEIC/HEVC decoding is unavailable (`libde265` not built in). Four distinct JPG photos staged in gitignored `private-assets/archive-selected/` and recorded by SHA-256 in `apps/web/scripts/photo-manifest.json`. Raw originals stay out of Git. |
| 2 | Approved news & event items | **Deferred** | Leave `NEWS_POSTS` empty for now; supply approved items later. | Task `1.7` completed with `NEWS_POSTS = []` unchanged and this recorded deferral note. |
| 3 | English `draft_translation` policy | **Answered** | Keep English routes live and show a visible `"Draft translation"` notice/badge on `/en` until institutional translation review is completed. | Uses existing `dict.reviewMode.badgeDraftTranslation` dictionary string on `/en` pages via a compact notice banner. |
| 4 | Official opening hours | **Answered** | Keep `"Daily except Friday, 9:00 AM to 1:00 PM"` (`يومياً عدا الجمعة، من 9:00 صباحاً حتى 1:00 ظهراً`) and align all docs to match. | Matches `registry.ts` and `FaqSection.tsx`; reconcile `docs/content/content-inventory.md`, `docs/frontend/page-specification.md`, and `CHANGELOG.md`. |
| 5 | Privacy policy approval vs interim gating | **Answered (interim gating)** | Keep privacy policy clearly marked as a draft with `noIndex: true` and add `/*/privacy` to production `robots.txt` `disallow` until approved legal text is provided. | Approved legal text remains deferred (`3.2`); production indexing stays blocked on `/ar/privacy` and `/en/privacy`. |
| 6 | Registration mode (WhatsApp vs NestJS API) | **Answered (interim default)** | Keep WhatsApp handoff and defer NestJS API integration until an approved HTTPS endpoint is ready. | `NEXT_PUBLIC_API_BASE_URL` remains unset; CSP `connect-src` stays scoped to `'self'`. No backend receipt or database save is claimed. |
| 7 | Final production domain | **Deferred** | Defer final domain configuration until institutional confirmation. | Leave `NEXT_PUBLIC_SITE_URL` unset on Preview (Vercel URL fallback); domain cutover (`3.3`) remains pending. |

## HEIC pre-flight evidence (`2026-12-30`)

- Sample tested: `صور_/Alqaser Space/IMG_6380.HEIC`
- Installed `sharp`: `0.35.6`
- Result: failed with `heif: Error while loading plugin: Support for this compression format has not been built in: HEVC (a suitable decoder plugin is libde265) (11.6003)`.
- Resolution: use native JPG/JPEG/PNG archive photos per Decision #1 without adding `heic-convert`.

## Selected archive photo shortlist (JPG, EXIF-stripped WebP derivatives)

| Asset ID | Archive filename | Staged raw path (gitignored) | Output WebP | Category |
|---|---|---|---|---|
| `archive-hall-wide` | `صور_/Alqaser Space/IMG_2771.jpg` | `private-assets/archive-selected/archive-hall-wide.jpg` | `apps/web/public/images/alqaser/archive-hall-wide.webp` | `space` |
| `archive-study-tables` | `صور_/مساحة الطلاب/IMG_7278.JPG` | `private-assets/archive-selected/archive-study-tables.jpg` | `apps/web/public/images/alqaser/archive-study-tables.webp` | `study` |
| `archive-study-rows` | `صور_/Alqaser Space/IMG_2871.jpg` | `private-assets/archive-selected/archive-study-rows.jpg` | `apps/web/public/images/alqaser/archive-study-rows.webp` | `study` |
| `archive-mentorship` | `صور_/Alqaser Space/IMG_8611.JPG` | `private-assets/archive-selected/archive-mentorship.jpg` | `apps/web/public/images/alqaser/archive-mentorship.webp` | `events` |
