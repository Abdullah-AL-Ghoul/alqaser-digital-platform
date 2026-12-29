# Design System — Alqaser Educational Space (`FE-P1` / `FE-P2`)

**Direction:** Mode C — Architectural Light-First Editorial Institutional  
**Location:** `apps/web/src/app/globals.css` (Tailwind CSS v4 `@theme inline` + CSS custom properties)  

## 1. Brand Philosophy

The visual language balances institutional credibility, documentary warmth, and restrained digital clarity. Rather than replicating the legacy site's dark-stripe bands and rounded arch hero or applying generic AI gradients, it derives its identity from three real brand anchors:

1. **The official crest (`legacy archive: public/img/logo.jpg`)** — preserved unaltered in original proportions and circular blue-to-cyan gradient.
2. **Fortress battlements (`FortressDivider` / `FortressCrestRule`)** — a minimal geometric hairline echoing the crest's crown, replacing chunky CSS stripe patterns.
3. **Warm paper & graphite contrast** — dignified warm ivory canvas (`#F7F6F2`) anchored by deep navy-graphite (`#0B1736`) for institutional focus sections and footer.

## 2. Color Tokens (HEX, RGB & Semantic Roles)

| Token | HEX | RGB | Role | Contrast Notes |
|---|---|---|---|---|
| `--alq-navy` | `#0B1736` | `rgb(11, 23, 54)` | Primary dark anchor bands, footer, secondary CTA | ~16.5:1 vs `#F7F6F2` |
| `--alq-navy-elevated` | `#12224A` | `rgb(18, 34, 74)` | Cards inside dark navy sections | ~14.2:1 vs `#F7F6F2` |
| `--alq-navy-border` | `#233866` | `rgb(35, 56, 102)` | Hairlines inside dark bands | Decorative border |
| `--alq-blue` | `#1532C8` | `rgb(21, 50, 200)` | Primary action CTA & active state (adapted from logo `#1634EE`) | ~7.6:1 vs white |
| `--alq-blue-hover` | `#0F25A0` | `rgb(15, 37, 160)` | Primary button hover state | ~9.8:1 vs white |
| `--alq-cyan-brand` | `#0EFCFE` | `rgb(14, 252, 254)` | Original logo cyan sample (reference only; never text on light) | Reference token |
| `--alq-cyan-luminous` | `#14E4F2` | `rgb(20, 228, 242)` | High-contrast highlight strictly on dark `#0B1736` bands | ~11.8:1 vs `#0B1736` |
| `--alq-cyan-ink` | `#076C7D` | `rgb(7, 108, 125)` | Accessible cyan eyebrows, icons & accents on light paper | ~5.8:1 vs white, ~5.3:1 vs `#F7F6F2` |
| `--alq-canvas` | `#F7F6F2` | `rgb(247, 246, 242)` | Warm alabaster page canvas | Default background |
| `--alq-surface` | `#FFFFFF` | `rgb(255, 255, 255)` | Elevated cards, drawers, forms | Card surface |
| `--alq-stone-warm` | `#EFEDE6` | `rgb(239, 237, 230)` | Alternating section rhythm band | Soft warm neutral |
| `--alq-ink` | `#0F1A33` | `rgb(15, 26, 51)` | Headings & primary body copy | ~15.7:1 vs `#F7F6F2` |
| `--alq-ink-secondary` | `#3F4C67` | `rgb(63, 76, 103)` | Body prose & descriptions | ~7.8:1 vs `#F7F6F2` |
| `--alq-ink-muted` | `#58647D` | `rgb(88, 100, 125)` | Captions, hints, metadata | ~5.3:1 vs `#F7F6F2` |
| `--alq-border` | `#D5DBE6` | `rgb(213, 219, 230)` | Hairline dividers & card borders | Non-text divider |
| `--alq-success-fg` / `bg` | `#0D6647` / `#E7F6F0` | — | Verified/success indicators (always paired with icon + text) | WCAG AA compliant |
| `--alq-warning-fg` / `bg` | `#824D00` / `#FDF4E1` | — | Pending review / draft / consent flags | WCAG AA compliant |
| `--alq-danger-fg` / `bg` | `#A51E16` / `#FDECEB` | — | Form & API errors | WCAG AA compliant |
| `--alq-info-fg` / `bg` | `#12439E` / `#EAF0FD` | — | Enrollment rule & integration notices | WCAG AA compliant |

## 3. Typography (Self-Hosted via `@fontsource`)

No external Google Fonts DNS requests at runtime or build time — critical for limited bandwidth and reproducible builds.

- **Arabic display & headings:** `Alexandria` (`600`, `700`, `800`), line-height `1.32`.
- **Arabic body & UI:** `IBM Plex Sans Arabic` (`400`, `500`, `600`, `700`), line-height `1.78`, target measure `35–50ch`.
- **English display & body:** `Inter` (`400`, `500`, `600`, `700`), line-height `1.16` (headings) / `1.65` (body), target measure `55–68ch`.
- **Numerals:** Western Arabic numerals (`0-9`) with `font-variant-numeric: tabular-nums` (`.alq-tabular`).
- **BiDi safety:** `.alq-ltr` (`direction: ltr; unicode-bidi: isolate`) on phone numbers, emails, handles, and legacy numeric badges.
- **No Kashida (`ـ`)** anywhere in UI labels or headings.

## 4. Spacing, Radii, Elevation & Breakpoints

- Container widths: `max-w-3xl` (narrow reading/privacy/news), `max-w-6xl` (default), `max-w-7xl` (wide editorial grids).
- Section padding: compact (`py-12 md:py-16`), default (`py-16 md:py-24`), spacious (`py-20 md:py-28`).
- Radii: `rounded-md` (badges), `rounded-lg` (buttons/inputs), `rounded-xl` (alerts/icon boxes), `rounded-2xl` (cards/media frames), `rounded-3xl` (Final CTA anchor), `rounded-full` (logo/eyebrow pill only).
- Breakpoints (mobile-first Tailwind defaults): `sm: 640px`, `md: 768px`, `lg: 1024px`, `xl: 1280px`, `2xl: 1536px`.
- Z-index scale: base `0`, sticky `20`, header `40`, drawer `60`, modal/lightbox `80`, toast `100`.

## 5. Motion Principles

- Restrained CSS transitions + progressive-enhancement `IntersectionObserver` (`MotionReveal`) — zero heavy JS animation libraries.
- Easing: `cubic-bezier(0.2, 0, 0, 1)`; durations `150ms` (fast), `250ms` (medium), `400ms` (slow).
- Press feedback: `.alq-pressable:not(:disabled):active { transform: scale(0.96); }`.
- Full `@media (prefers-reduced-motion: reduce)` guard replacing movement with gentle opacity/instant state.
- Content defaults to `data-reveal="visible"` so text is always readable even if JS is blocked or slow.

## 6. Component Inventory

| Layer | Components |
|---|---|
| Brand | `BrandLogo`, `FortressDivider`, `FortressCrestRule`, `StatusBadge` |
| Layout | `Container`, `Section`, `SiteHeader`, `SiteFooter`, `SkipLink`, `DirectionShell`, `ReviewModeBanner` |
| Navigation | `LanguageSwitcher`, `MobileNavDrawer` (Radix Dialog), `Breadcrumbs` |
| Actions & Typography | `Button` (`primary`, `secondary`, `outline`, `ghost`, `link`, `destructive`, `inverse`), `LinkButton`, `IconButton`, `SectionHeading` |
| Forms | `FormField`, `TextInput`, `TextArea`, `SelectField`, `CheckboxField` |
| UI Primitives | `AlqaserAccordion` (Radix Accordion), `Pagination`, `Skeleton`, `PageSkeleton` |
| Feedback & Media | `EmptyState`, `MediaFrame`, `MotionReveal`, `ToastProvider` |
| Feature Modules | `GalleryClient` (Radix Dialog Lightbox + keyboard nav), `ProgramCatalogClient`, `ShareArticleActions`, `ApplicationFormClient` |
| Homepage Sections | `HeroSection`, `IntroSection`, `MetricsSection`, `ServicesSection`, `ProgramsPreviewSection`, `SpaceGallerySection`, `PartnersPreviewSection`, `FinalCtaSection` |

## 7. Public release refinement

The public release restores the five original institutional photographs, preserves the separate source impact indicators, and removes internal review badges from published content. Homepage imagery uses a stronger documentary frame, a restrained glass-like brand stamp, deep navy impact cards, and subtle hover motion. No new mission statement, testimonials, event history, or current partner commitments are invented.

## 8. RTL / LTR Conventions

- `<html lang="ar" dir="rtl">` for `/ar/**` and `<html lang="en" dir="ltr">` for `/en/**`, rendered server-side with zero layout flash.
- Radix `DirectionProvider` wraps the shell for direction-aware primitives.
- All spacing/alignment utilities use CSS logical properties (`ms-*`, `me-*`, `ps-*`, `pe-*`, `inset-inline-*`, `text-start`, `text-end`).
- Directional arrow and chevron icons flip automatically based on `locale === 'ar'`.
