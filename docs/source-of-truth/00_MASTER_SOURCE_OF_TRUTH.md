# 00 — Master Source of Truth

> **Document Authority:** **SUPREME** — This document overrides all other project documentation (`01`–`11`, `README.md`, future PR descriptions, and inline notes) if any conflict arises.
>
> **Document Version:** 1.0 (Phase 1 Baseline)  
> **Last Updated:** 2026-12-24  
> **Project Phase:** Phase 1 — Documentation Only (Development NOT Authorized)  
> **Mandatory Rule:** Every future developer or AI agent **MUST** read this file completely before modifying files, installing packages, or writing application code.

---

## 1. Project Vision

Build a culturally authentic, editorial-grade digital catalogue for **Mahalakshmi Sweets** that conveys **Traditional Indian Luxury + Premium Mithai Experience + Modern Interactive Web Design**.

The website should feel like stepping into a well-lit heritage sweet atelier—warm ivory paper textures, deep royal maroon velvet anchors, delicate antique gold hairlines, restrained architectural archways inspired by Rajasthani/Mughal craft, and luminous macro photography of handcrafted Indian sweets—executed with the restraint, typographic precision, responsive discipline, and tactile motion of contemporary luxury hospitality sites.

It must **never** look like a generic restaurant template, a noisy discount e-commerce grid, or a dated clip-art festival flyer.

---

## 2. Business Identity & Verification Baseline

| Attribute | Current Known Value | Verification Status |
| --- | --- | --- |
| Business Name | Mahalakshmi Sweets | Provided in brief (confirm exact registered/signage spelling & Devanagari lockup) |
| Google Maps Link | <https://share.google/jZrR5gisZKeMYP6tP> | Provided as starting point — `OWNER VERIFICATION REQUIRED` to confirm exact pin, address, hours & business match |
| Primary Phone Number | `OWNER VERIFICATION REQUIRED` | Unverified — never fabricate |
| Business Email / Gmail | `OWNER VERIFICATION REQUIRED` | Unverified — never fabricate |
| Full Physical Address | `OWNER VERIFICATION REQUIRED` | Unverified — never fabricate |
| Operating Hours | `OWNER VERIFICATION REQUIRED` | Unverified — never fabricate |
| Official Logo & Tagline | `OWNER VERIFICATION REQUIRED` | Unverified — never fabricate |
| Establishment Year / History | `OWNER VERIFICATION REQUIRED` | Unverified — never fabricate |
| Awards / Certifications (e.g., FSSAI) | `OWNER VERIFICATION REQUIRED` | Unverified — never fabricate |
| Actual Sweets Menu & Prices | `OWNER VERIFICATION REQUIRED` | Unverified — never fabricate |
| Customer Reviews / Testimonials | `OWNER VERIFICATION REQUIRED` | Unverified — omit section entirely if not verified |

> **Anti-Fabrication Law:** Do **not** infer that similarly named businesses found via search engines belong to this Mahalakshmi Sweets shop. Do **not** populate production UI, meta tags, or JSON-LD structured data with guessed phone numbers, emails, addresses, prices, ingredients, awards, founding years, or reviews.

---

## 3. Website Purpose & Scope Boundaries

### What This Website IS
- A **premium Indian sweets catalogue** showcasing verified mithai, categories, taste/texture notes, verified ingredients, prices, and units.
- A **brand presence and cultural showcase** reflecting Indian hospitality and craftsmanship.
- A **business inquiry platform** directing visitors to call the shop, email the owner, or open Google Maps directions.

### What This Website IS NOT (Hard Out-of-Scope)
- Not an e-commerce store (no shopping cart, no add-to-bag, no checkout, no payment gateway, no order tracking).
- Not a customer account system (no login, signup, wishlist persistence, or user profiles).
- Not an admin panel or headless CMS (unless explicitly approved in a later phase).
- Not a backend/database-driven application for MVP.
- Not a third-party review aggregator or blog/recipe portal.

---

## 4. Core Features Required in Future Phases

1. **Homepage / Hero Section:** Regal brand introduction, Mahalakshmi Sweets lockup, atmospheric sweets photography, concise editorial headline, primary CTA (`Explore Our Sweets`), secondary CTA (`Contact Us`), restrained entrance choreography.
2. **About Section:** Authentic brand introduction and hospitality ethos. Contains **zero** invented history, years, or awards; renders only verified owner copy (or clear draft placeholders in non-production dev preview only).
3. **Interactive Sweets Catalogue:** Filterable/browsable catalogue cards displaying photograph, sweet name, short description, taste profile, texture, verified main ingredients, price, price unit (`per piece`, `250 g`, `500 g`, `1 kg`, etc.), and `View Details` interaction.
4. **Product Detail View (Modal / Drawer / Bottom Sheet):** Rich sensory profile detailing what the sweet is, taste notes, texture cues, verified ingredients & allergen/dietary tags, available quantities/units with confirmed prices, and direct inquiry cue. Smooth, accessible, keyboard-operable, deep-linkable.
5. **Contact & Inquiry Section:** Verified telephone (`tel:`), verified business email/Gmail (`mailto:`), complete address, Google Maps link (`https://share.google/jZrR5gisZKeMYP6tP` verified), `Get Directions`, `Call Now`, and `Email Inquiry` actions with mobile tap-to-call / tap-to-email ergonomics.

---

## 5. Authoritative Design Direction

Detailed tokens and rules live in [`02_BRAND_AND_VISUAL_DIRECTION.md`](02_BRAND_AND_VISUAL_DIRECTION.md). Summary constants:

- **Aesthetic Stance:** *Royal Indian Editorial Luxury* — warm ivory canvas (dominant ~60%), deep royal maroon anchor surfaces & primary display ink (~30%), antique gold hairlines/accents (~10%), with secondary peacock green, forest green, and muted saffron reserved strictly for small semantic badges, dietary/category cues, or subtle accents.
- **Primary Palette:** Deep Royal Maroon (`#5A1220` / dark anchor `#3E0B15`), Warm Ivory (`#FAF5EC` / card cream `#F2E9D8`), Antique Gold (`#C5A059` decor & dark-bg text; `#8A6520` / `#7D5B1C` accessible text on ivory).
- **Secondary Palette:** Peacock Green (`#0F4C4C`), Forest Green (`#1E3F2E`), Muted Saffron (`#C8822B` decor/dark-bg; `#8F5212` accessible text on ivory).
- **Typography:** High-contrast editorial serif headings (`Cormorant Garamond` primary, `Playfair Display` alternative), crisp geometric-humanist sans-serif body/UI (`Plus Jakarta Sans`), paired selectively with Devanagari (`Tiro Devanagari Hindi`/`Marathi` or `Noto Serif Devanagari`, `Rozha One` only for rare display flourishes). No generic `Inter`/`Roboto`/`Arial` defaults.
- **Cultural Craft Rules:** Subtle Mughal/Rajasthani arch framing, faint geometric jaali SVG dividers, refined paisley/floral corner marks, delicate rangoli-inspired radial hairline accents — never heavy tile clutter, neon festivals, stock clip-art, or emoji icons.
- **Photography:** Authentic, cohesive, warm-lit editorial macro photography of actual shop sweets. Consistent aspect ratios and colour grading.

---

## 6. Technical Principles (Summary)

Full details live in [`08_TECHNICAL_GUARDRAILS.md`](08_TECHNICAL_GUARDRAILS.md).

- **Workspace Reality:** Phase 1 inspection confirmed the active directory (`C:\Users\RICKY PATIL\Desktop\projects\demo production`) is **completely empty** (0 files, no pre-existing framework or `package.json`).
- **Recommended Stack (Pending User Approval at Phase 2 Gate 0):** **Astro + React Islands + TypeScript + Tailwind CSS (v4)** — ships zero JS by default for blazing static speed and SEO while hydrating interactive catalogue filtering, detail modal/drawer, and motion cleanly as isolated islands. Alternative documented: **Next.js App Router (Static Export)**.
- **Data Architecture:** Static typed JSON / Content Collection validated at build time; strict provenance status (`verified`, `owner_verification_required`, `draft_hidden`).
- **Motion Engine Rule:** Choose **one** primary JS motion library inside React component trees (recommended: **Motion / Framer Motion** for UI/layout/modal/reveal choreography) paired with native CSS transitions/scroll reveals. Never mix GSAP and Motion/Framer Motion inside the same component tree.
- **Performance Targets (Mobile):** `LCP ≤ 2500 ms`, `INP ≤ 200 ms` (`TBT ≤ 200 ms` lab proxy), `CLS ≤ 0.1`, Lighthouse category floors ≥ 90 (Performance), ≥ 95 (Accessibility, Best Practices, SEO).
- **Accessibility Baseline:** **WCAG 2.2 AA** minimum across all text, contrast, touch targets (≥44×44px), keyboard navigation, modal focus traps, semantic landmarks, Devanagari `lang` tagging, and `prefers-reduced-motion`.
- **Zero Overflow Mandate:** `document.documentElement.scrollWidth - document.documentElement.clientWidth === 0` at every tested viewport from 320px through 1920px+.

---

## 7. Inspected Environment & Verified Antigravity Skills Registry

Inspection executed on `2026-12-24` across all three installed skill roots:
- `C:\Users\RICKY PATIL\.agents\skills` (2,416 skill folders)
- `C:\Users\RICKY PATIL\.gemini\config\skills` (149 skill folders)
- `C:\Users\RICKY PATIL\.gemini\antigravity\builtin\skills` (20 skill folders)
- **Total across roots:** 2,585 folders (2,463 unique skill names; all selected skills verified with an existing `SKILL.md` and read before citing).

### Selected Relevant Skills (Verified Installed)

| Category | Exact Skill Name | Root Location | How It Will Be Applied in Later Phases |
| --- | --- | --- | --- |
| **Premium UI/UX Design** | `frontend-design` | `.agents/skills` | Anchor intentional *Royal Indian Editorial Luxury* stance, apply DFII scoring, maintain cohesive restraint. |
| **Premium UI/UX Design** | `high-end-visual-design` | `.agents/skills` | Apply `Editorial Luxury` archetype, Double-Bezel card craft, Button-in-Button CTAs, macro-whitespace (`py-24+`), `min-h-[100dvh]`, custom cubic-bezier easing, fixed `pointer-events-none` subtle grain overlay. |
| **Premium UI/UX Design** | `design-taste-frontend` | `.agents/skills` | Eliminate AI UI clichés (no purple glows, no pure `#000000`, no emoji icons, no filler copywriting), enforce asymmetric heroes, full interaction states (loading/empty/error), GPU-safe rules. |
| **Premium UI/UX Design** | `ui-ux-pro-max` | `.agents/skills` | Priority-ranked UX checklist (Accessibility → Touch → Performance → Responsive → Typography → Motion) and optional design-system lookup script validation. |
| **Premium UI/UX Design** | `emil-design-eng` | `.agents/skills` | Animation decision framework (frequency vs delight), strong custom easing curves (`cubic-bezier(0.23, 1, 0.32, 1)`), `<300ms` UI response rule, `:active` press tactile feedback, structured Before/After UI review table. |
| **Premium UI/UX Design** | `design-spatial` | `.agents/skills` | Mandatory zero horizontal-overflow `scrollWidth` gate at narrow viewports, task-order layout, pixel-level render-and-critique loop with fresh-eyes review. |
| **Premium UI/UX Design** | `design-spells` | `.agents/skills` | Add tasteful, subtle "wow" micro-interactions (delicate gold hairline sweep, card reveal polish, tactile button arrow tension) without sacrificing performance or dignity. |
| **Premium UI/UX Design** | `web-design-guidelines` | `.agents/skills` | Pre-ship compliance review against the fetched Web Interface Guidelines rules (`file:line` findings). |
| **Frontend Architecture** | `frontend-architecture` | `.agents/skills` | Feature-module organization (`modules/catalogue`, `modules/brand`, `modules/contact` + `shared/`), barrel-only cross-module imports, strict state split, component promotion rules. |
| **Frontend Architecture** | `astro` | `.agents/skills` | Primary static architecture blueprint: zero-JS-by-default `.astro` shell, Content Collections/typed data, selective `client:*` React islands for catalogue filters & modal. |
| **Frontend Architecture** | `nextjs-best-practices` | `.agents/skills` | Alternate stack blueprint (Server vs Client component split, static export, layout/error boundaries) if Next.js is chosen over Astro. |
| **Frontend Architecture** | `senior-frontend` | `.agents/skills` | TypeScript/React component discipline, bundle analysis, compound component patterns, clean Tailwind structure. |
| **Frontend Architecture** | `react-best-practices` | `.agents/skills` | Vercel-aligned React optimization rules (bundle splitting, avoiding barrel bloat in hot paths, memoization, animating wrapper `div` instead of SVG root). |
| **Responsive Development** | `tailwind-design-system` | `.agents/skills` | Semantic CSS variable design tokens, Tailwind v4 `@theme` conventions, responsive variant consistency. |
| **Responsive Development** | `mobile-design` | `.agents/skills` | *Adapted principles only:* 44–48px touch targets, thumb-zone ergonomics, battery/GPU consciousness, button fallbacks for gestures. *(Note: skill targets native iOS/Android/RN/Flutter apps, not web layout APIs.)* |
| **Scroll-Based Animations** | `gsap-scrolltrigger` | `.agents/skills` | Reference guide for ScrollTrigger timelines/scrubbing **if and only if** isolated GSAP scrolltelling is explicitly selected outside Motion component trees. |
| **Scroll-Based Animations** | `gsap-core` | `.agents/skills` | Reference for GSAP transform aliases, `autoAlpha`, and `gsap.matchMedia()` reduced-motion patterns (if GSAP is used). |
| **Scroll-Based Animations** | `gsap-performance` | `.agents/skills` | Transform/opacity-only discipline, batching DOM reads/writes, `will-change` restraint, debounced `ScrollTrigger.refresh()`. |
| **Scroll-Based Animations** | `scroll-experience` | `.agents/skills` | Layer speed ratios for subtle parallax (`0.2x` background motif, `0.5x` midground image) and native CSS `animation-timeline: view()` progressive enhancement patterns. |
| **Micro-Interactions** | `motion-framer` | `.agents/skills` | Primary interactive motion blueprint: `motion` components, `variants`, `AnimatePresence` exit transitions, `layout`/`layoutId` category indicator, spring physics, gestures. |
| **Micro-Interactions** | `ui-motion` | `.agents/skills` | Consistent single-seed motion personality mapping (`Silk` / calm elegance) and anti-rule: *"never delay the payload (prices/names read immediately)."* *(Note: StyleSeed library paths don't exist in this repo; adapt conceptual recipes only.)* |
| **Micro-Interactions** | `fixing-motion-performance` | `.agents/skills` | Compositor-only audit rules: no `scroll` event polling, no animated blur >8px or on large surfaces, no animating inherited CSS variables, strict library boundary discipline. |
| **Accessibility** | `fixing-accessibility` | `.agents/skills` | Priority-ranked HTML/ARIA remediation: accessible names, keyboard access, dialog focus trap & return, `Escape` handling, semantics, heading hierarchy, announcements. |
| **Accessibility** | `wcag-audit-patterns` | `.agents/skills` | Combined automated (axe/Lighthouse/WAVE) + manual keyboard/screen-reader WCAG 2.2 AA audit methodology and evidence logging. |
| **Accessibility** | `ui-a11y` | `.agents/skills` | WCAG 2.2 contrast token checklist, `min-h-11 min-w-11` (44px) targets, visible `focus-visible` rings, `prefers-reduced-motion` baseline. *(Note: StyleSeed-specific `data-slot` conventions are optional/not required.)* |
| **Performance Optimization** | `web-performance-optimization` | `.agents/skills` | LCP `<picture>` AVIF/WebP + JPEG fallback, `fetchpriority="high"`, hero preload, code splitting, lazy loading, CLS width/height reservation. |
| **Performance Optimization** | `frontend-lighthouse` | `.agents/skills` | Portable `lighthouserc.cjs` CI gate against production builds, median-of-3 runs, explicit Core Web Vitals budgets (`LCP ≤ 2500ms`, `TBT ≤ 200ms`, `CLS ≤ 0.1`). |
| **Performance Optimization** | `seo-technical` | `.agents/skills` | Crawlability, `robots.txt`, XML sitemap, canonical URLs, clean URL structure, HTTPS & security headers, mobile optimization. |
| **Performance Optimization** | `fixing-metadata` | `.agents/skills` | Deterministic single-source metadata, Open Graph/Twitter cards, favicon/manifest/`theme-color`, no fake JSON-LD. |
| **Performance Optimization** | `schema-markup` | `.agents/skills` | **Schema Eligibility & Impact Index** gating (score ≥ 70 required; strictly blocks fabricated ratings, prices, or unverified `LocalBusiness` fields). |
| **Web Design Research** | `search-specialist` | `.agents/skills` | Multi-query formulation, source credibility evaluation, synthesis tables (used in Phase 1 research). |
| **Web Design Research** | `deep-research` | `.agents/skills` | Optional automated deep-dive competitive analysis skill. *(Note: requires `GEMINI_API_KEY` + Python `httpx`; not required when built-in web search suffices.)* |
| **Browser Testing** | `webapp-testing` | `.agents/skills` | Local Python Playwright testing workflow (`scripts/with_server.py` + `networkidle` + headless verification + screenshots). |
| **Browser Testing** | `playwright-skill` | `.agents/skills` | Node.js Playwright automation pattern for responsive screenshot capture & interactive flow tests. *(Note: requires one-time `npm run setup`; adapt `/tmp` paths for Windows PowerShell/temp dir.)* |
| **Browser Testing** | `browser-testing-with-devtools` | `.agents/skills` | Chrome DevTools MCP live inspection (DOM, console errors, network waterfall, accessibility tree, performance traces) under strict `--isolated` profile & untrusted-data security boundaries. |
| **Browser Testing** | `ui-visual-validator` | `.agents/skills` | Critical screenshot-first visual validation ("assume goal NOT met until visual evidence proves otherwise") across breakpoints, states, and design tokens. |

---

## 8. Skill & Requirement Conflict Resolutions (Binding Decisions)

Because several installed skills are opinionated and conflict with one another or with this project's Indian luxury brief, this Master Document establishes binding resolutions:

| Conflict Detected | Source Skills / Brief | Binding Resolution for Mahalakshmi Sweets |
| --- | --- | --- |
| **Colour Palette Count** | `frontend-design` / `design-taste-frontend` prefer 1 dominant + 1 accent, vs Brief's 3 primary + 3 secondary colours. | **Brief wins with strict discipline.** Use a 60-30-10 hierarchy: Warm Ivory canvas (`60%`), Deep Royal Maroon anchors/ink (`30%`), Antique Gold structural lines/accents (`10%`). Peacock Green, Forest Green, and Muted Saffron appear **only** as muted micro-accents (e.g., dietary dot/tag, seasonal badge, rare accent card/border) — never competing large blocks side-by-side. |
| **Serif vs Anti-Serif Rule** | `design-taste-frontend` bans serifs on dashboards, vs `high-end-visual-design` & Brief requesting editorial serif headings. | **Serifs required for editorial headings** because this is a luxury cultural mithai catalogue, *not* a software dashboard. UI controls, metadata, prices, and descriptions stay clean sans-serif (`Plus Jakarta Sans`). |
| **Centered Hero vs Asymmetric Hero** | `design-taste-frontend` bans centered Hero when variance > 4. | **Use an Asymmetric Editorial Split Hero** (brand lockup, serif headline, intro, and CTAs left-aligned; framed royal-arch hero photograph right-aligned) on desktop, collapsing gracefully to a balanced vertical stack on mobile (`< 768px`). |
| **3-Column Card Grid Ban vs Catalogue Scanning** | `design-taste-frontend` bans generic 3-equal-column feature rows. | Do **not** use generic 3-column feature/value-prop card rows. For the **actual sweets catalogue**, use editorial asymmetry for Featured Signatures (e.g., 2-column split or bento spotlight) and clean responsive `1 / 2 / 3 / 4`-column catalogue grids with generous breathing room and Double-Bezel framing where high-volume scanning matters. |
| **GSAP vs Motion / Framer Motion** | `gsap-core` recommends GSAP as default; `ui-motion` uses Framer Motion; `design-taste-frontend` & `fixing-motion-performance` forbid mixing systems in one tree. | **Standardize on Motion / Framer Motion** as the single primary React island animation library (plus pure CSS transitions and optional CSS `animation-timeline: view()` for lightweight reveals). **Do NOT install GSAP in MVP** unless an isolated full-page scrolltelling canvas specifically justifies it in Phase 3+. |
| **Barrel Imports vs Bundle Size** | `frontend-architecture` mandates barrel `index.ts` cross-module imports; `react-best-practices` warns against bloated barrels hurting tree-shaking. | Keep module public `index.ts` barrels **tiny and explicit** (named re-exports only, no `export *`, no icons/heavy animation barrels re-exported). Import third-party icons/motion primitives directly from specific entrypoints. |
| **Antique Gold & Saffron Text Contrast** | Aesthetic gold `#C5A059` & saffron `#C8822B` fail WCAG contrast on Warm Ivory (`2.26:1` & `2.89:1`). | Keep `#C5A059` & `#C8822B` strictly for **decorative borders/dividers/icons or text on Deep Royal Maroon** (`5.54:1`–`6.76:1`). Use darkened ink tokens (`#8A6520` gold text, `#8F5212` saffron text) for text on Warm Ivory (`4.88:1` & `5.71:1`). |
| **Mobile `h-screen` & Native Skills** | `mobile-design` focuses on native RN/Flutter; `high-end-visual-design` warns against `h-screen`. | Always use `min-h-[100dvh]` (never `h-screen`) on full-height web heroes. Borrow only universal touch/thumb-zone ergonomics (`44–48px` targets) from `mobile-design`. |
| **Placeholder Imagery (`picsum.photos`)** | `design-taste-frontend` suggests `picsum.photos` for generic prototypes. | **Prohibited for final sweets imagery.** Use clearly labelled local SVG/neutral aspect-locked dev placeholder frames during Phase 2–3 development if owner photos haven't arrived yet — never pretend random stock photos are Mahalakshmi Sweets products. |

---

## 9. Non-Negotiable Requirements (Quick Audit Checklist)

- [ ] **N-01:** Zero fabricated business facts (phone, email, address, prices, menu items, history, awards, reviews, FSSAI numbers, coordinates).
- [ ] **N-02:** Strictly catalogue & inquiry platform — zero cart, checkout, payment, login, or admin UI.
- [ ] **N-03:** WCAG 2.2 AA contrast verified mathematically on every text/background combination.
- [ ] **N-04:** Zero horizontal overflow across 320px → 1920px+ viewports (`scrollWidth - clientWidth === 0`).
- [ ] **N-05:** Full `prefers-reduced-motion` support and transform/opacity-only animations.
- [ ] **N-06:** Minimum 44×44px interactive touch targets on all controls, tabs, close buttons, and CTAs.
- [ ] **N-07:** No emojis anywhere in UI, copy, markup, or `alt` text — crisp thin-stroke vector icons only.
- [ ] **N-08:** Original brand expression only — zero copied layouts, logos, text, or copyrighted images from researched brands (`11`).
- [ ] **N-09:** Production build passes Core Web Vitals budgets and `10_ACCEPTANCE_CRITERIA.md` gates before launch.
- [ ] **N-10:** Phase gating strictly respected — no coding until user explicitly authorizes Phase 2.

---

## 10. Documentation Hierarchy

1. **Tier 1 (Supreme):** `00_MASTER_SOURCE_OF_TRUTH.md`
2. **Tier 2 (Product & Content Authority):** `01_PROJECT_BRIEF.md`, `04_MENU_CONTENT_MODEL.md`, `07_CONTENT_ASSETS_AND_TRUST.md`, `09_OWNER_CONTENT_CHECKLIST.md`
3. **Tier 3 (Design, UX & Motion Authority):** `02_BRAND_AND_VISUAL_DIRECTION.md`, `03_SITE_MAP_AND_UX.md`, `05_INTERACTION_AND_MOTION.md`, `06_RESPONSIVE_AND_ACCESSIBILITY.md`
4. **Tier 4 (Engineering & QA Authority):** `08_TECHNICAL_GUARDRAILS.md`, `10_ACCEPTANCE_CRITERIA.md`
5. **Tier 5 (Reference Context):** `11_DESIGN_REFERENCE_RESEARCH.md`, `README.md`

When updating a lower-tier doc, confirm it remains consistent with Tier 1 (`00`) and all peer docs.

---

## 11. Rules for Future Development Agents

1. Read `00_MASTER_SOURCE_OF_TRUTH.md` first, then the specific tier docs relevant to your task.
2. Check existing `package.json` (once Phase 2 creates it) before importing any package. Never invent dependencies.
3. Never delete or replace `docs/source-of-truth/` files; append updates or revise sections with a Change Log entry below.
4. Keep every UI string referencing unconfirmed shop data unmistakably tagged (`OWNER VERIFICATION REQUIRED` in dev previews, hidden or omitted in production builds until verified).
5. Run visual screenshot inspection + narrow-viewport `scrollWidth` check + keyboard/focus verification + Lighthouse production-build check before claiming any Phase 3/4/5 task complete.
6. Stop at the boundary of the authorized phase. Never jump ahead automatically.

---

## 12. Change Log

| Date | Version | Author / Agent | Summary of Change | Affected Docs |
| --- | --- | --- | --- | --- |
| 2026-12-24 | 1.0 | Phase 1 Documentation Architect | Initial complete Phase 1 source-of-truth suite, environment & skill audit, WCAG contrast math, and conflict resolutions. | All (`README.md`, `00`–`11`) |
| 2026-12-24 | 1.1 | Multidisciplinary Product Team | Added `12_PREMIUM_DESIGN_AND_IMPLEMENTATION_BLUEPRINT.md` ("The Indian Mithai Mahal"); reconciled refined palette tokens (`#641B25` maroon, `#3C1019` burgundy, `#C6A15B` royal gold, `#E1C68D` light gold, `#FBF5E9` ivory, `#F3E8D4` cream, `#174C42` peacock green, `#17372E` forest green, `#30231F` dark text, `#805F1E`/`#74551A` accessible gold ink on light); added `/sweets/[slug]/` dedicated SSG routes alongside Quick-View modal; authorized Phase D–G local implementation (no deployment). | `00`, `12`, `README.md` |
