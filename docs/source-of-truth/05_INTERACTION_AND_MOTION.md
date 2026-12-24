# 05 — Interaction & Motion System

> **Parent Authority:** [`00_MASTER_SOURCE_OF_TRUTH.md`](00_MASTER_SOURCE_OF_TRUTH.md)  
> **Document Version:** 1.0  
> **Last Updated:** 2026-12-24  
> **Applied Skills:** `emil-design-eng`, `motion-framer`, `ui-motion`, `scroll-experience`, `fixing-motion-performance`, `design-spells`, `high-end-visual-design`, `gsap-core`, `gsap-scrolltrigger`, `gsap-performance`

---

## 1. Motion Personality & Philosophy

- **Named Personality Seed (`ui-motion`):** **`Silk`** — composed, weighted, unhurried, and ceremonial. Like lifting the lid of a velvet-lined mithai box.
- **Anti-Bouncy Rule:** Zero rubbery cartoon springs, zero neon shimmer spam, zero dizzying rapid flips.
- **Payload Priority (`ui-motion`):** *Never delay the payload.* Sweet names, confirmed prices, and phone/email links must become legible rapidly — motion frames affordance and luxury pacing, never blocks reading.
- **Emil's Decision Framework (`emil-design-eng`):**
  - Rare / first-load hero reveal → May include tasteful ceremonial delight (`0.6–0.9s`).
  - Occasional modals/drawers/menu overlay → Crisp composed arrival & exit (`0.25–0.40s`).
  - Frequent UI (category tab clicks, button press, hover cards) → Fast, responsive (`0.12–0.28s`).
  - Keyboard-initiated shortcuts / focus rings → Instant (`0ms` delay).

---

## 2. Motion Architecture & Library Decision (Conflict-Free)

Per `00_MASTER_SOURCE_OF_TRUTH.md` and `fixing-motion-performance` / `design-taste-frontend`:

- **Primary Library (React Islands):** **Motion / Framer Motion** (`motion` / `framer-motion` — verify exact installed package in Phase 2 `package.json`). Handles: Hero choreography, `whileInView` reveals (`viewport={{ once: true, amount: 0.15 }}`), `layoutId` sliding category tab indicator, `AnimatePresence` filter transitions & Product Detail modal/bottom-sheet mount/exit, and smooth mobile overlay stagger.
- **Complementary Native Layer:** Pure **CSS transitions** for hover/focus/active states and optional progressive-enhancement CSS **`animation-timeline: view()`** where supported for lightweight scroll depth.
- **GSAP Rule:** **Do NOT install or mix GSAP with Motion/Framer Motion in MVP.** Keep `gsap-core`, `gsap-scrolltrigger`, and `gsap-performance` documented as an *escalation path only* if a future Phase 4+ standalone scrollytelling canvas is explicitly requested outside Motion component trees (with `gsap.context()` / cleanup and `gsap.matchMedia()`).
- **Smooth Scrolling Rule:** Use native CSS `scroll-behavior: smooth` (disabled automatically inside `@media (prefers-reduced-motion: reduce)`). Avoid heavy JS scroll-jacking libraries (no Locomotive Scroll / hijacked wheel velocity) that degrade mobile feel, accessibility, and Chrome scroll-to-anchor reliability.

---

## 3. Easing & Duration Token System

*(Curves adapted from `emil-design-eng` & `high-end-visual-design` — never use weak built-in `ease-in` or `linear` for UI entrances.)*

| Token Name | Value | Intended Use |
| --- | --- | --- |
| `--ease-silk-out` | `cubic-bezier(0.23, 1, 0.32, 1)` | Primary UI entrance, card reveals, hover lift, filter transitions (starts responsive, settles softly). |
| `--ease-drawer` | `cubic-bezier(0.32, 0.72, 0, 1)` | Modal/drawer slides, full-screen mobile navigation expansion. |
| `--ease-silk-inout` | `cubic-bezier(0.77, 0, 0.175, 1)` | On-screen morphing, shared `layoutId` category underline/pill glide. |
| `--spring-tactile` | `type: "spring", stiffness: 320, damping: 32, mass: 0.9` | Subtle non-bouncy button/pill settle (critically damped — zero cartoon wobble). |
| `--dur-press` | `120ms` | Button `:active` scale press (`scale(0.98)`). |
| `--dur-micro` | `180–240ms` | Hover colour/transform, arrow nudge, tooltip/copy confirmation. |
| `--dur-ui` | `260–320ms` | Dropdowns, category switches, mobile menu close. |
| `--dur-modal` | `320–420ms` | Product detail modal/bottom sheet entrance & exit. |
| `--dur-editorial` | `650–850ms` | One-time Hero entrance & section reveals on scroll. |

---

## 4. Complete 11-Category Animation Choreography Plan

| # | Category | Desktop Specification | Mobile / Coarse-Pointer Adaptation | Properties Animated |
| --- | --- | --- | --- | --- |
| 1 | **Smooth Page Scrolling** | Native CSS `scroll-behavior: smooth` + `scroll-margin-top` for floating header clearance; subtle thin antique-gold scroll progress hairline along top edge (optional CSS/Motion `scaleX` via `useScroll`, `originX: 0`). | Native platform momentum scroll untouched; thin progress line optional if zero jank. | `transform: scaleX` |
| 2 | **Scroll-Triggered Section Reveals** | One-shot reveal (`once: true`) via `whileInView` / `IntersectionObserver`: headings mask-rise (`y: 20 → 0`, `opacity: 0 → 1`, `650ms` `--ease-silk-out`); body/cards stagger by `60–80ms` capped at `~360ms` total. Never hide content permanently if JS fails — ensure graceful fallback. | Shorter vertical travel (`y: 12 → 0`), faster (`450ms`), reveal triggers early (`amount: 0.08`) so tall sections on short phones never stay invisible. | `transform`, `opacity` |
| 3 | **Hero Entrance Animations** | Choreographed arrival `< 1.1s` total: (a) Arched hero photo settles (`scale: 1.05 → 1`, `opacity: 0 → 1`, `850ms`); (b) Eyebrow + H1 rise line-by-line (extra padding protects Devanagari *matras*); (c) Short intro + CTAs fade up at `220ms`/`320ms`. **LCP note:** Hero photo starts visually present fast (`opacity` >= safe paint or quick transition) so LCP isn't artificially penalized! | Compact, simultaneous fast settle (`< 550ms`) so visitors immediately see headline + photo + CTA without waiting. | `transform`, `opacity` |
| 4 | **Subtle Parallax Effects** | Very restrained depth via Motion `useScroll` + `useTransform` on a non-scrolling container ref (never `window.addEventListener('scroll')`): Hero decorative jaali/arch frame shifts `0.2x` (`y: 0 → 36px`); secondary editorial photo shifts gently inside its overflow-hidden frame (`scale: 1.06`, `y: -16px → 16px`). | **Disabled or reduced to subtle static framing** on `< 768px` / `pointer: coarse` to preserve mobile GPU battery & smooth touch inertia. | `transform: translate3d` |
| 5 | **Product Card Hover Animations** | Delicate upward settle (`y: -4px`), inner photo slow zoom (`scale: 1.04`, `500ms --ease-silk-out`), warm-maroon ambient shadow fade, hairline gold border tint shift, `View Details` arrow diagonal glide (`x: 3px, y: -1px`). Zero card layout shifts or tilting gimmicks. | No sticky hover state (`@media (hover: hover) and (pointer: fine)` wrap); crisp `:active` press scale (`0.985`) provides tactile feedback. | `transform`, `opacity`, `border-color` (tiny border) |
| 6 | **Interactive Image Transitions** | Inside Product Detail modal (when multiple verified angles exist), cross-fade thumbnails (`opacity` + tiny `scale: 0.98 → 1`, `280ms --ease-silk-out`) with active gold hairline indicator. | Same smooth cross-fade on tap; optional horizontal thumbnail strip (always button-clickable, never swipe-only). | `transform`, `opacity` |
| 7 | **Smooth Category Navigation** | Active category indicator glides horizontally via Framer `layoutId` pill/underline (`--ease-silk-inout` / damped spring). Product grid cross-fades cleanly using `AnimatePresence mode="popLayout"` (or gentle opacity/y settle so tall grids don't jump awkwardly). | Scrollable horizontal pill strip with centered active snap on tap; instant-feeling `180ms` card list swap. | `transform`, `opacity` |
| 8 | **Product Detail Transitions** | Modal scales up softly from `scale(0.96)` + `y: 12px` + `opacity: 0` (never `scale(0)` — nothing in nature appears from zero!) over `320ms --ease-drawer`; backdrop scrim fades `220ms`; exit reverses smoothly (`220ms`). | Bottom sheet slides up smoothly from `translateY(100%)` → `0` (`360ms --ease-drawer`) and exits downward (`260ms`). | `transform`, `opacity` |
| 9 | **Animated Navigation Menu** | Floating pill gently increases surface opacity & shadow after scrolling past hero; anchor hover shows subtle centered antique-gold hairline expansion (`scaleX: 0 → 1`). | Hamburger bars smoothly rotate into `X` (`240ms --ease-drawer`); full-screen maroon overlay fades in + links stagger-rise (`delay: 50ms` per item). | `transform`, `opacity` |
| 10 | **Loading & Transition States** | Since static catalogue data loads instantly, reserve calm **shimmer skeleton placeholders** (`aspect-[4/3]`, warm cream/sand sweep — never harsh neon spinners) solely for slow high-res image decoding or optional click-to-load Google Maps embed loading state. Avoid full-screen blocking splash preloaders that delay LCP! | Identical lightweight CSS placeholder shimmer; zero splash curtain blocking first paint. | `transform` (shimmer pseudo-element), `opacity` |
| 11 | **Subtle Decorative Background Animations** | Ultra-subtle, slow, ambient motion on **one** fixed/hero accent element max (e.g., slow 60s rotation of an ultra-faint `opacity: 0.04` rangoli geometric hairline behind the footer emblem, paused when off-screen). Respects `prefers-reduced-motion` by freezing static. | **Frozen static on mobile** to save battery and prevent low-end GPU layer churn. | `transform: rotate` (wrapper `div`, GPU compositor) |

### Curated "Design Spells" (Subtle Delight Details — per `design-spells`)
1. **Button-in-Button Arrow Tension:** Circular trailing arrow inside the primary maroon CTA glides diagonally (`+3px, -1px`) and expands slightly (`scale: 1.05`) on hover while the pill itself compresses (`scale: 0.98`) on press.
2. **Copy-Email Micro-Confirmation:** Tapping `Copy Email` smoothly cross-fades the copy icon into a crisp checkmark for `2s` with an `aria-live="polite"` announcement (`"Email address copied"`).
3. **Fine-Line Gold Arch Draw (Hero Load Only):** Optional one-time `stroke-dashoffset` accent line draw along the subtle Mughal arch hairline framing the Hero photo (`< 900ms`, zero repetition, skipped under reduced motion).

---

## 5. Animation Performance Guardrails (Non-Negotiable)

Derived from `fixing-motion-performance`, `gsap-performance`, and `react-best-practices`:

1. **Compositor Properties Only:** Animate `transform` and `opacity` exclusively. **Never** animate `width`, `height`, `top`, `left`, `right`, `bottom`, `margin`, `padding`, or large `box-shadow` spreads.
2. **No Scroll Event Polling:** Never attach `window.addEventListener('scroll', ...)` to mutate state or inline styles. Use `IntersectionObserver`, Framer `useScroll`, or CSS `animation-timeline: view()`.
3. **No React State Per Frame:** Continuous scroll/drag/pointer values live in MotionValues (`useMotionValue`/`useTransform`) or refs — never `useState`.
4. **Blur Restraint:** Never animate `filter: blur(...)` above `8px`, never animate blur continuously, and never attach `backdrop-blur` to large scrolling containers — apply `backdrop-blur` **only** to the fixed/sticky floating nav pill and modal backdrop scrim.
5. **SVG Performance:** Animate the wrapper `<div>` rather than complex inline `<svg>` roots where transforming large vector artwork (`react-best-practices`: `rendering-animate-svg-wrapper`).
6. **`will-change` Discipline:** Apply `will-change: transform` sparingly during active transitions only; remove globally so mobile devices don't allocate dozens of VRAM layers.
7. **Grain Overlay Isolation:** Attach paper-grain SVG noise solely to one fixed `pointer-events: none` layer (`opacity: 0.025–0.03`). Never inside scrolling cards or sections.
8. **Hover Scoping:** Wrap desktop-only hover animations inside `@media (hover: hover) and (pointer: fine)` so touch taps never trigger stuck hover states.
9. **Off-Screen Pausing:** Any ambient repeating transform pauses when outside the viewport (`IntersectionObserver`) or when the browser tab is hidden.

---

## 6. Accessibility & `prefers-reduced-motion` Specification

Motion sensitivity is a **critical accessibility requirement**, not an optional extra:

- **Global CSS Safety Net:**
  ```css
  @media (prefers-reduced-motion: reduce) {
    html { scroll-behavior: auto; }
    *, *::before, *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
    }
  }
  ```
- **JS/Motion Provider Level:** Wrap interactive React islands with `<MotionConfig reducedMotion="user">` so transforms (parallax, slide-ups, modal zoom, ambient rotation) automatically reduce to instant or gentle opacity cross-fades while preserving functional state changes.
- **No Content Trap:** Reveal elements must **always** render cleanly readable under reduced motion (never stuck at `opacity: 0` or shifted off-screen).
- **No Flashing / Vestibular Triggers:** Zero rapid flashing (>3Hz), zero aggressive full-screen zoom-ins, zero multi-axis parallax vertigo swings.
