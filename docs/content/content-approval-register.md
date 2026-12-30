# Public Content Register

The request owner explicitly authorized reuse of the imagery and public institutional information already published on the previous Alqaser website. This release therefore uses the original public materials as source content for the redesigned site.

## Content handling
- Reproduce public source text faithfully; editorial translations may be used for the English interface.
- Preserve the original units and labels for every impact metric. Never sum unlike metrics or invent totals.
- Partner references describe what the previous public website stated; do not expand them into unverified current commitments.
- The 100-hour “Building Digital Presence” program reference is shown as a previously published track; current cohort registration remains closed.
- No fictional testimonials, participant names, dates, event reports, or news posts are introduced.
- The privacy page is clearly identified as informational/draft content until the institution publishes an approved policy.
- The application form must not show success unless a real API has accepted the request.

## Public source materials
- `public/index.html` from the previous website archive.
- Original institutional photos under `assets/source-media/`.
- Original logo artwork.
- Selected JPG/PNG archive derivatives generated via `apps/web/scripts/photo-manifest.json` (raw originals stay in gitignored `private-assets/archive-selected/`, EXIF stripped on export).

## Recorded institutional decisions (`2026-12-30`)
See [institutional-decisions.md](./institutional-decisions.md) for the signed status of all seven decisions:
- Archive shortlist: JPG/PNG only (no `heic-convert`); four curated archive photos added pending ongoing consent confirmation for identifiable people.
- News and events: deferred (`NEWS_POSTS` remains empty).
- English `draft_translation` copy: remains visible on `/en` with a `"Draft translation"` editorial notice badge.
- Opening hours: confirmed as daily except Friday, 9:00 AM to 1:00 PM.
- Privacy policy: interim draft with `noIndex: true` and `/*/privacy` disallowed in production `robots.txt` until approved legal text is delivered.
- Registration mode: WhatsApp handoff retained; NestJS API deferred.
- Final production domain: deferred.

## Technical exclusions
Publicly published photos and content are included. Local runtime databases, secrets, `.env` files, and private test artifacts remain excluded from Git.
