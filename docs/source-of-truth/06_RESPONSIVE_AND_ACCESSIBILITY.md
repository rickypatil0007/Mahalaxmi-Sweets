# 06 — Responsive Design & Accessibility Specification

> **Parent Authority:** [`00_MASTER_SOURCE_OF_TRUTH.md`](00_MASTER_SOURCE_OF_TRUTH.md)  
> **Document Version:** 1.0  
> **Last Updated:** 2026-12-24  
> **Applied Skills:** `design-spatial`, `ui-a11y`, `fixing-accessibility`, `wcag-audit-patterns`, `ui-ux-pro-max`, `mobile-design` *(adapted touch/thumb ergonomics)*, `high-end-visual-design`, `tailwind-design-system`

---

## 1. Mobile-First Responsive Strategy

Build **mobile styles as the default baseline** (`320px+`), progressively enhancing layout richness, asymmetry, and spacing upward via `min-width` media queries (`sm`, `md`, `lg`, `xl`, `2xl`). Never design desktop-first and hack-shrink it afterward.

### Core Fluid Foundations
- **Viewport Meta Tag:** `<meta name="viewport" content="width=device-width, initial-scale=1" />` (never disable pinch-to-zoom with `user-scalable=no` or `maximum-scale=1` — violates WCAG 2.2 AA!).
- **Viewport Height Safety:** Always use `min-h-[100dvh]` (never `h-screen` / `100vh`) so iOS Safari and Android Chrome dynamic address bars never clip hero buttons or jump layout.
- **No `100vw` Trap:** Never use `width: 100vw` on sections or wrappers (includes scrollbar width on Windows/desktop → guarantees ~15px horizontal overflow). Always use `width: 100%`.
- **Body Overflow Backstop:** Apply `overflow-x: clip` (NOT `hidden`, which breaks `position: sticky`) on `body` as a **safety net only** — never a substitute for eliminating root-cause overflow.
- **Flex/Grid Shrink Guard:** Add `min-width: 0` on every flex/grid child holding text, images, or scrollable pills so long titles or strings never push tracks past the viewport.
- **Wrap Over Nowrap:** Header/filter/badge rows use `flex-wrap: wrap` (or explicit controlled horizontal overflow container for mobile category chips with edge fade cue and zero page-level overflow).

---

## 2. Six-Tier Breakpoint Matrix

| Device Class | Viewport Width | Tailwind Prefix | Outer Gutter | Grid Columns (Catalogue) | Navigation Mode |
| --- | --- | --- | --- | --- | --- |
| **Small Mobile** | `320px – 374px` | default | `16px` (`px-4`) | `1` column | Compact pill + Full-screen overlay |
| **Large Mobile** | `375px – 639px` | default / `sm` | `16px – 20px` | `1` col (`≥480px` optional tight `2` col ONLY if card titles & prices breathe cleanly — default `1` col for luxury feel!) | Compact pill + Full-screen overlay |
| **Tablet (Portrait & Compact)** | `640px – 1023px` | `sm:` / `md:` | `24px – 32px` | `2` columns (`gap-6`) | Compact pill + Full-screen overlay (`lg` switches to links) |
| **Laptop** | `1024px – 1279px` | `lg:` | `40px` | `3` columns (`gap-7`) | Floating Island desktop pill |
| **Desktop Monitor** | `1280px – 1535px` | `xl:` | `48px` | `3` columns (`gap-8`) — airy gallery elegance *(switch to `4` if catalogue ≥ 16 items & cards ≥ 280px wide)* | Floating Island desktop pill |
| **Wide-Screen / Ultrawide** | `1536px+` | `2xl:` | Centered max container `1360px – 1400px` | `3` or `4` columns centered (`gap-8`) — never stretch cards endlessly across `2560px`! | Floating Island desktop pill |

---

## 3. Section-by-Section Responsive Adaptation

| Section | Small/Large Mobile (`320–639px`) | Tablet (`640–1023px`) | Laptop / Desktop (`1024–1535px`) | Wide-Screen (`1536px+`) |
| --- | --- | --- | --- | --- |
| **Navbar** | Left compact wordmark + right `44×44` menu toggle; overlay menu full `100dvh`. | Same compact pill with generous spacing; wordmark stays unobstructed. | Single floating pill with logo, max 4 links, `Inquire` CTA; `flex-wrap` safe. | Centered pill capped inside max container width. |
| **Hero (`#top`)** | Vertical stack: Eyebrow → H1 → Intro → Stacked/wrapped full-width CTAs → Arched Photo below (`aspect-[4/5]` capped `max-w-[360px] mx-auto`). Zero cropped buttons! | Vertical stack or subtle 50/50 split on landscape tablet; ensure fold clarity at `768×1024`. | Asymmetric split (`55%` left text / `45%` right Mughal-arch photo), balanced vertically, `min-h-[min(100dvh,920px)]` so ultrawide monitors aren't awkwardly tall. | Centered max `1400px` split with serene warm ivory outer margins (ambient background continues full bleed). |
| **About (`#about`)** | Single column: heading → short verified copy → optional photo (`aspect-[4/3]`). Zero negative-margin overlaps. | `2`-column balanced or comfortable stacked editorial column (`max-w-[65ch]`). | Asymmetric `12`-col grid (`5` copy / `7` framed visual or vice versa), generous `gap-12 lg:gap-16`. | Centered max `1360px`, full-bleed Soft Cream band edge-to-edge. |
| **Signature Highlights (`#highlights`)** *(Conditional)* | Single-column stacked showcase cards with full-width images. | `2`-column pairing. | Alternating editorial split or asymmetric bento (`col-span-7` + `col-span-5`). | Max `1360px` inside full-bleed Deep Royal Maroon band. |
| **Sweets Catalogue (`#sweets`)** | Horizontally scrollable category strip (subtle right fade + touch snap) → `1`-col Double-Bezel cards. | Wrapped/scrollable category strip → `2`-col card grid. | Centered/left category rail with sliding `layoutId` indicator → `3`–`4` col grid (`min-width: 0`). | Max `1400px` centered grid; card width capped harmoniously (`~310–420px`). |
| **Product Detail View** | Full-width **bottom sheet** (`rounded-t-[28px]`, `max-h-[92dvh]`), stacked photo → info → sticky bottom `Call` / `Email` bar + visible `44×44` Close button. | Centered modal (`max-w-[680px]`) or tall sheet depending on viewport height. | Centered **2-col editorial modal** (`max-w-[920px]`), left photo fixed + right details scrollable (`max-h-[85dvh]`). | Same balanced `max-w-[920px]`–`980px` modal centered calmly over dark scrim. |
| **Contact & Inquiry (`#contact`)** | Single column: brand lockup → address/hours → stacked full-width `Call Now`, `Email Inquiry`, `Get Directions` buttons (`≥48px` height) → location card. | `2`-column info + location card; CTAs comfortably side-by-side if width allows. | Asymmetric `2`-col split (`5` details + action buttons / `7` location card or map launcher). | Centered max `1360px` on full-bleed Deep Royal Maroon Dark footer. |

---

## 4. Typography & Image Responsive Rules

### Typography Scaling
- Minimum body font size: **`16px` (`1rem`)** on mobile and desktop.
- Minimum eyebrow/micro metadata size: **`12px` (`0.75rem`)** — never microscopic `9px` or `10px` illegible luxury text!
- Use fluid `clamp()` scale from [`02_BRAND_AND_VISUAL_DIRECTION.md`](02_BRAND_AND_VISUAL_DIRECTION.md) so headings remain dramatic without overflowing `320px` screens (test long words like `MAHALAKSHMI` at `320px` — add `overflow-wrap: break-word` safety only as last resort; tune `clamp()` min cleanly!).
- Devanagari script blocks: add `+15%` line-height vs Latin and avoid tight negative letter-spacing (`letter-spacing: 0` strictly for Devanagari — negative tracking collapses connected *shirorekha* bars!).
- Price numerals: `font-variant-numeric: tabular-nums` so columns stay crisp and aligned.

### Image Handling
- Explicit `width`, `height`, and CSS `aspect-ratio` (`aspect-[4/3]` cards, `aspect-[4/5]` hero arch) on every image container so **zero CLS** occurs during loading and **zero photographs clip awkwardly**.
- Use `object-cover object-center` (or per-product `object-position` focal override in data if a hero sweet sits slightly off-center).
- Never stretch photos disproportionately (`height: auto` or locked aspect container).
- Decorative SVG jaali motifs scale cleanly via `viewBox` + `preserveAspectRatio`, never fixed pixel widths exceeding `100%`.

---

## 5. Accessibility Requirements (WCAG 2.2 Level AA)

Derived from `wcag-audit-patterns`, `fixing-accessibility`, and `ui-a11y`:

### 1. Perceivable
- **Colour Contrast:** ≥ `4.5:1` for normal text, ≥ `3:1` for large text (`≥24px` or `≥18.66px` bold) and UI boundaries/focus indicators. All pairings verified mathematically in [`02_BRAND_AND_VISUAL_DIRECTION.md`](02_BRAND_AND_VISUAL_DIRECTION.md).
- **Color Independence:** Never convey availability, dietary status, or active tab state by colour alone — pair with text labels (`Available`, `Seasonal`, `Active` underline/pill) and icons.
- **Image Alternatives:** Every meaningful sweet photograph gets descriptive `alt` text (e.g., `"Kaju Katli diamond pieces arranged on a warm stone tray"` — concrete, zero emojis, zero `"image of"` prefix). Purely decorative SVG jaali/paisley/grain elements get `aria-hidden="true" focusable="false"`.
- **Zoom & Reflow:** Usable at **200% browser zoom** and **400% zoom (`320px` CSS equivalent)** without content loss or horizontal scroll.

### 2. Operable
- **Skip Link:** Provide a visually hidden `"Skip to main content"` / `"Skip to sweets catalogue"` link as the very first focusable element inside `<body>`, appearing clearly on keyboard focus.
- **Keyboard Access:** 100% of interactive controls (nav links, mobile menu toggle, category tabs, product detail triggers, copy-email button, modal close, action links) must be native `<button>` or `<a href>` elements — **never** clickable `<div>`/`<span>` hacks!
- **Logical Tab Order & No Positive `tabindex`:** Tab order matches visual reading order. Never use `tabindex > 0`.
- **Visible Focus Rings:** Distinct, high-contrast `:focus-visible` indicator (e.g., `2px solid #0F4C4C` or `#C5A059` on dark maroon, `outline-offset: 3px`) with ≥ `3:1` contrast against adjacent surfaces.
- **Modal & Drawer Focus Management:**
  - Opening Product Detail or Mobile Nav moves initial focus inside dialog (to heading/close button).
  - Keyboard focus is **trapped** inside the open dialog (`inert` / `aria-hidden` on background content).
  - `Escape` key closes the dialog/menu immediately.
  - Closing restores focus precisely to the element that triggered opening.
- **Motion Sensitivity:** Full `prefers-reduced-motion: reduce` support (`05_INTERACTION_AND_MOTION.md`).

### 3. Understandable
- **Document & Mixed-Language Markup:** `<html lang="en">` on the root (or `en-IN`), and wrap any verified Devanagari text span in `<span lang="hi">…</span>` or `<span lang="mr">…</span>` so screen readers switch pronunciation accurately.
- **Accessible Labels & Names:** Icon-only buttons (`Close`, `Menu`, `Copy Email`) include descriptive `aria-label` (e.g., `"Close Kaju Katli details"`). Meaningful links never say `"Click here"` — use `"View details for <Sweet Name>"`, `"Call Mahalakshmi Sweets"`, `"Get directions on Google Maps"`.
- **Live Announcements:** Filter updates (`"Showing 4 sweets"`), empty states, and `"Email address copied"` use a polite `aria-live="polite"` region.

### 4. Robust
- **Semantic Landmarks:** Exactly one `<header>`, `<nav aria-label="Primary">`, `<main id="main-content">`, logical `<section aria-labelledby="...">` elements, and `<footer>`.
- **Heading Hierarchy:** Exactly one `<h1>` (Hero headline); sequential `<h2>` → `<h3>` nesting with zero skipped levels.
- **Accessible Modal Semantics:** Prefer native `<dialog>` or a battle-tested accessible primitive (e.g., Radix Dialog / Headless UI / React Aria) with `role="dialog"`, `aria-modal="true"`, `aria-labelledby`, and `aria-describedby`.
- **List Semantics:** Navigation links, catalogue cards, and ingredient tags use `<ul>`/`<li>` markup where appropriate.

---

## 6. Touch & Mobile Interaction Requirements

*(Adapting universal ergonomics from `mobile-design` & `ui-a11y`)*

- **Minimum Touch Target:** **`44×44px` minimum** (`min-h-11 min-w-11`), targeting **`48×48px`** for primary CTAs (`Call Now`, `Email Inquiry`, `Get Directions`, `Explore Our Sweets`) and modal close buttons.
- **Target Spacing:** At least `8px` gap between adjacent tappable controls (category chips, card buttons, footer links) to prevent accidental mis-taps.
- **Hover-vs-Tap Parity:** No essential information (price, unit, sweet name, `View Details`, ingredients) may ever be hidden behind hover-only overlays.
- **Button Fallback for Gestures:** If a mobile bottom sheet supports pull-down swipe dismissal, an explicit visible `44×44px` Close (`×`) button MUST also exist.
- **Thumb-Zone Ergonomics:** Inside mobile Product Detail drawer, place `Call to Inquire` / `Email` in a comfortable bottom sticky bar with `padding-bottom: env(safe-area-inset-bottom)` for iOS home-indicator clearance.
- **Direct OS Protocols:** Valid `tel:+91...` and `mailto:...` links invoke native mobile dialer/mail client smoothly (never rendered with fake placeholder numbers on production!).

---

## 7. Mandatory Overflow & Aspect-Ratio Testing Matrix

*(Enforcing `design-spatial` Section 4 blocking gate)*

Before Phase 4/5 sign-off, verify **`document.documentElement.scrollWidth - document.documentElement.clientWidth === 0`** AND visually inspect screenshots across every viewport below (no overlapping text, no clipped photos, no cut-off buttons, no stuck animations):

| Test ID | Viewport (`W × H`) | Aspect / Device Analogue | Key Focus Check |
| --- | --- | --- | --- |
| R-01 | `320 × 568` | Small phone (compact SE / older Android) | `scrollWidth === 0`, H1 wrapping, nav toggle, bottom sheet sticky bar |
| R-02 | `360 × 800` | Common Indian budget/mid Android phone | Card readability, category chip scroll, tap-to-call sizing |
| R-03 | `390 × 844` | Modern iPhone portrait | Hero `100dvh` balance, safe-area inset, modal drawer dismissal |
| R-04 | `430 × 932` | Large phone portrait | Image aspect integrity, comfortable vertical rhythm |
| R-05 | `768 × 1024` | Tablet portrait (iPad) | `2`-col grid symmetry, Hero split transition, nav pill width |
| R-06 | `1024 × 768` | Tablet landscape / compact laptop | Floating desktop pill doesn't wrap awkwardly or clip, `3`-col grid |
| R-07 | `1280 × 720` | Standard laptop (short vertical fold!) | Hero headline + CTAs + photo visible cleanly above the fold! |
| R-08 | `1440 × 900` | Desktop monitor | Editorial asymmetry, macro-whitespace balance, modal height scroll |
| R-09 | `1920 × 1080` | Full HD wide desktop | Max-width container harmony, full-bleed background bands |
| R-10 | `2560 × 1080` | Ultrawide `21:9` monitor | Zero stretched images or awkward edge-pinned floating elements |
| R-11 | `1280 × 720` @ **200% zoom** | WCAG resize / low-vision test | Clean single/2-col reflow, zero overlap or clipped controls |
| R-12 | `844 × 390` | Mobile landscape | Modal right-column scrolls cleanly, hero doesn't trap buttons |
