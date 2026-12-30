# Alqaser Image Inventory

All images below were supplied from the organization’s previously published website. The request owner explicitly confirmed that the photos are publicly published and authorized for reuse in the redesign.

| Asset | Original | Web delivery | Role | Notes |
|---|---|---|---|---|
| Logo | `assets/source-media/logo.jpg` | `apps/web/public/images/alqaser/logo-512.webp` | Brand | Preserve artwork and proportions. |
| Focus | `assets/source-media/focus.jpg` | `apps/web/public/images/alqaser/focus.webp` | Homepage hero / study | Source photo includes the existing public watermark. |
| Hall | `assets/source-media/hall.jpg` | `apps/web/public/images/alqaser/hall.webp` | Space / gallery | Genuine study-space photograph. |
| Workshop | `assets/source-media/workshop.jpg` | `apps/web/public/images/alqaser/workshop.webp` | Training / gallery | Genuine workshop photograph. |
| Team | `assets/source-media/team.jpg` | `apps/web/public/images/alqaser/team.webp` | About / gallery | Group photograph from public source. |
| PITA | `assets/source-media/pita.jpg` | `apps/web/public/images/alqaser/pita.webp` | Partners / documentation | Historical MOU graphic as published. |
| Archive hall wide | `private-assets/archive-selected/archive-hall-wide.jpg` (gitignored) | `apps/web/public/images/alqaser/archive-hall-wide.webp` | Gallery (`space`) | Selected from institution archive (`IMG_2771.jpg`), EXIF stripped. |
| Archive study tables | `private-assets/archive-selected/archive-study-tables.jpg` (gitignored) | `apps/web/public/images/alqaser/archive-study-tables.webp` | Gallery (`study`) | Selected from institution archive (`IMG_7278.JPG`), EXIF stripped. |
| Archive study rows | `private-assets/archive-selected/archive-study-rows.jpg` (gitignored) | `apps/web/public/images/alqaser/archive-study-rows.webp` | Gallery (`study`) | Selected from institution archive (`IMG_2871.jpg`), auto-rotated and EXIF stripped. |
| Archive mentorship | `private-assets/archive-selected/archive-mentorship.jpg` (gitignored) | `apps/web/public/images/alqaser/archive-mentorship.webp` | Gallery (`events`) | Selected from institution archive (`IMG_8611.JPG`), auto-rotated and EXIF stripped. |

The optimizer is `apps/web/scripts/optimize-images.mjs`; it reads `assets/source-media/` plus `apps/web/scripts/photo-manifest.json` (which records SHA-256 digests for raw archive originals stored in gitignored `private-assets/`) and writes EXIF-stripped WebP derivatives to `apps/web/public/images/alqaser/`.

## Photography presentation metadata

- `MEDIA_ASSETS` remains the source of truth for each public media path, intrinsic dimensions, localized alt text/caption, publication state, and optional `focalPoint`.
- The `focus` image retains its existing `center 42%` hero crop. The `team` image retains `center top` from its established team framing. Other assets use the center unless a later visual review justifies a crop adjustment.
- `MediaFrame` can render captions below the image or as a contrast-backed overlay with a localized category label; the overlay is used in the homepage's asymmetrical photo story.
- The homepage story is built from the existing study, space, and training photographs. It does not add synthetic photography or invent new event context.

## Adding a future photograph

1. Place the original in `assets/source-media/` and create its optimized delivery derivative using `apps/web/scripts/optimize-images.mjs`.
2. Add a typed record in `MEDIA_ASSETS` with source and delivery paths, intrinsic width/height, permission and approval status, localized alt text, and a concise factual caption.
3. Add an optional `focalPoint` only after checking the crop at mobile and desktop sizes; otherwise leave it unset.
4. Add the image to `GALLERY_ITEMS` with a truthful category and then include it in a page composition only where it adds distinct information.
5. Add regression coverage for the image's localized alternative text, responsive frame, and category/caption treatment.
