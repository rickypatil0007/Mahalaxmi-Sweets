# 10 — Acceptance Criteria & QA Evaluation Gates

> **Parent Authority:** [`00_MASTER_SOURCE_OF_TRUTH.md`](00_MASTER_SOURCE_OF_TRUTH.md)  
> **Document Version:** 1.0  
> **Last Updated:** 2026-12-24  
> **Applied Skills:** `ui-visual-validator`, `webapp-testing`, `playwright-skill`, `browser-testing-with-devtools`, `frontend-lighthouse`, `wcag-audit-patterns`, `fixing-accessibility`, `fixing-motion-performance`, `fixing-metadata`, `web-design-guidelines`, `design-spatial`

---

## 1. Evaluation Mandate

No future build may be declared **"complete"**, **"production-ready"**, or **"launched"** until **100% of `P0` criteria** below pass with **real visual, automated, and manual evidence** (screenshots, console logs, Lighthouse reports, `scrollWidth` measurements). Code inspection alone is **never** sufficient proof (`ui-visual-validator`).

---

## 2. Category-by-Category Pass/Fail Matrix

### A. Design Quality & Visual Craft
- [ ] **DQ-01 (P0):** Overall aesthetic unmistakably reads as *Royal Indian Editorial Luxury* — NOT a generic restaurant template, AI SaaS card page, or loud discount sweet-mart site.
- [ ] **DQ-02 (P0):** Strictly adheres to verified colour tokens (`#FAF5EC` Warm Ivory dominant, `#5A1220`/`#3E0B15` Royal Maroon anchor, `#C5A059` decor/dark-bg gold, `#8A6520`/`#7D5B1C` accessible gold text on ivory, restrained Peacock/Forest/Saffron accents). Zero pure `#000000`, stark `#FFFFFF`, neon gradients, or purple glows.
- [ ] **DQ-03 (P0):** Typography loads cleanly (`Cormorant Garamond` / approved alternative + `Plus Jakarta Sans` + Devanagari if used) with zero fallback flashing into Arial/Times or unstyled clipped *matras*.
- [ ] **DQ-04 (P0):** Consistent Double-Bezel card framing, Button-in-Button primary CTAs, macro-whitespace (`py-20+`), and single thin-stroke icon family. Zero emojis anywhere in UI, copy, or `alt` text.
- [ ] **DQ-05 (P1):** Fresh-eyes visual critique (`design-spatial`) confirms clear focal point, balanced visual mass, crisp alignment, and zero edge tangents across full-page screenshots.

### B. Indian Traditional Brand Representation
- [ ] **IB-01 (P0):** Mughal/Rajasthani arch framing, faint jaali dividers, and subtle paisley/rangoli geometry are refined, restrained, and never clutter photography or prose.
- [ ] **IB-02 (P0):** Official Mahalakshmi Sweets branding/logo matches owner confirmation (`09`). Zero copied motifs, layouts, copy, or photos from competitor brands (`11`).
- [ ] **IB-03 (P0):** Authentic hospitality tone — warm, dignified, concise, zero AI copywriting clichés ("elevate", "unleash", "seamless", "next-gen").
- [ ] **IB-04 (P0):** Zero fabricated heritage claims, founding years, awards, reviews, or unverified purity claims.

### C. Product Catalogue Functionality
- [ ] **PC-01 (P0):** Zero cart, checkout, quantity-bag, payment, login, or admin UI present anywhere.
- [ ] **PC-02 (P0):** Category filter tabs accurately filter confirmed products; `All` restores the full menu; item count updates politely via `aria-live="polite"`.
- [ ] **PC-03 (P0):** Every card displays: photo (or dev placeholder ONLY in non-prod), sweet name, short description, taste profile, texture, verified main ingredients summary (when verified), verified price (`tabular-nums` INR) + explicit unit label, availability badge (when confirmed), and `View Details` action.
- [ ] **PC-04 (P0):** Empty filter/search state renders cleanly with a working `Reset Filters` action.
- [ ] **PC-05 (P0):** Production build gate confirms **zero** records with `verificationStatus === "owner_verification_required"` or `amount: null` unapproved placeholders remain rendered.
- [ ] **PC-06 (P1):** Price disclaimer footnote renders unobtrusively beneath the catalogue grid.

### D. Product Detail Functionality
- [ ] **PD-01 (P0):** Clicking any card / `View Details` opens the Product Detail modal (desktop `≥768px`) or bottom sheet drawer (mobile `<768px`) displaying full description, taste, texture, verified ingredients, verified allergen/dietary notes, all verified unit/price variants, additional notes (when verified), and inquiry CTAs.
- [ ] **PD-02 (P0):** Modal/drawer closes reliably via Close (`×`) button, backdrop click, and `Escape` key; background scroll locks cleanly without layout shift.
- [ ] **PD-03 (P0):** Keyboard focus moves into modal on open, stays trapped inside, and restores precisely to the triggering card button on close.
- [ ] **PD-04 (P1):** Optional deep-link `?sweet=<slug>` opens that sweet directly and cleans up query param cleanly on close.
- [ ] **PD-05 (P0):** Multi-image gallery (if owner provides multiple angles) cross-fades cleanly via clickable buttons on both desktop and mobile.

### E. Contact & Inquiry Functionality
- [ ] **CT-01 (P0):** Verified telephone number displays cleanly and `Call Now` triggers valid `tel:` protocol on mobile/desktop.
- [ ] **CT-02 (P0):** Verified business Gmail/email displays cleanly and `Email Inquiry` triggers valid `mailto:` with polite subject line (including sweet name when triggered from Product Detail).
- [ ] **CT-03 (P0):** Verified full physical address and operating hours match owner confirmation (`09`).
- [ ] **CT-04 (P0):** `Get Directions` opens the verified Google Maps destination in a new tab with `rel="noopener noreferrer"`.
- [ ] **CT-05 (P1):** `Copy Email` micro-interaction copies accurately and announces `"Email address copied"` via `aria-live="polite"`.
- [ ] **CT-06 (P0):** Zero dead placeholder links (`tel:123456`, `mailto:test@example.com`, unbacked fake Contact Forms).

### F. Responsive Behaviour & Zero Overflow
- [ ] **RB-01 (P0):** `document.documentElement.scrollWidth - document.documentElement.clientWidth === 0` measured programmatically at **all 12 viewports** in `06_RESPONSIVE_AND_ACCESSIBILITY.md` (`320px` through `2560×1080` + `200%` zoom + `844×390` mobile landscape).
- [ ] **RB-02 (P0):** Zero overlapping headings/sections, zero clipped product photographs, zero broken navigation bars, zero off-viewport buttons, zero `h-screen` Safari jump bugs.
- [ ] **RB-03 (P0):** Mobile touch targets ≥ `44×44px` (`48×48px` primary CTAs) with ≥ `8px` spacing between adjacent controls.
- [ ] **RB-04 (P0):** Hero headline, intro, primary CTA, and hero visual frame comfortably above the fold at `1280×720` laptop width and `390×844` phone width.

### G. Browser Compatibility
- [ ] **BC-01 (P0):** Clean rendering and full interactivity verified on **Chrome / Chromium**, **Microsoft Edge**, **Firefox**, and **Safari** (macOS + iOS Safari dynamic toolbar check).
- [ ] **BC-02 (P0):** Zero uncaught JavaScript exceptions, hydration mismatches, or 404 asset/font errors in browser console logs.
- [ ] **BC-03 (P1):** Graceful rendering if CSS `animation-timeline: view()` is unsupported (progressive enhancement only).

### H. Animation & Motion Quality
- [ ] **AM-01 (P0):** All 11 animation categories documented in `05_INTERACTION_AND_MOTION.md` feel calm, weighted (`Silk`), and responsive — `<300ms` UI interactions, no bouncy cartoon easing.
- [ ] **AM-02 (P0):** Animations animate `transform` and `opacity` only (zero layout-thrashing `width`/`height`/`top`/`left`, zero `scroll` event polling). Verified in Chrome DevTools Performance trace — no dropped-frame storms.
- [ ] **AM-03 (P0):** Single motion library inside React trees (no GSAP + Motion mixed in one tree).
- [ ] **AM-04 (P0):** Enabling OS/emulated `prefers-reduced-motion: reduce` disables parallax/ambient spin/long slides while leaving **every element cleanly visible (`opacity: 1`) and usable**.
- [ ] **AM-05 (P0):** Mobile/coarse-pointer devices disable heavy parallax/ambient loops and scope hovers inside `@media (hover: hover) and (pointer: fine)`.

### I. Performance & Core Web Vitals
- [ ] **PF-01 (P0):** Median-of-3 Lighthouse CI run against the **production build** (mobile emulation):
  - `LCP ≤ 2500 ms`
  - `TBT ≤ 200 ms` (lab proxy for `INP ≤ 200 ms`)
  - `CLS ≤ 0.1`
  - Performance Score `≥ 90` (target `≥ 95`)
- [ ] **PF-02 (P0):** Hero image served as optimized AVIF/WebP `<picture>` with `fetchpriority="high"` and preload; off-screen catalogue photos lazy-loaded with explicit dimensions.
- [ ] **PF-03 (P0):** Webfonts subsetted (`woff2`, `font-display: swap`); unused Devanagari weights not shipped.
- [ ] **PF-04 (P1):** Initial compressed JS meets `08_TECHNICAL_GUARDRAILS.md` target (`≤ 120 KB` Astro / `≤ 200 KB` Next.js). Google Maps iframe (if used) does NOT load prior to user click.

### J. Accessibility (WCAG 2.2 AA)
- [ ] **A11Y-01 (P0):** Automated axe / Lighthouse Accessibility score **`≥ 95`** with **0 Critical / Serious** violations.
- [ ] **A11Y-02 (P0):** All text and UI controls pass exact WCAG 2.2 AA contrast (`4.5:1` normal / `3:1` large & UI) — specifically confirming `#C5A059` gold and `#C8822B` saffron are never used as body/small text on `#FAF5EC`.
- [ ] **A11Y-03 (P0):** Full keyboard-only walkthrough passes: Skip Link → Nav → Category Tabs → Card → Modal Open → Tab Trap → `Escape` → Focus Restored → Contact Links.
- [ ] **A11Y-04 (P0):** Manual screen-reader smoke check (NVDA on Windows / VoiceOver on iOS or macOS) confirms semantic landmarks, heading order (single `<h1>`), descriptive `alt` text, `lang` attributes for Devanagari spans, and `aria-live` filter/copy announcements.

### K. SEO, Metadata & Security
- [ ] **SEO-01 (P0):** Single deterministic `<title>`, honest `<meta name="description">`, canonical URL, Open Graph (`1200×630` image), Twitter Card, favicon, `theme-color="#5A1220"`.
- [ ] **SEO-02 (P0):** Valid `robots.txt` and `sitemap.xml`; staging/preview environments return `noindex`.
- [ ] **SEO-03 (P0):** JSON-LD structured data passes Google Rich Results / Schema validator **and** contains zero placeholder, hidden, or fabricated ratings/reviews/prices (`08`).
- [ ] **SEC-01 (P0):** Production host serves HTTPS + security headers (`CSP`, `HSTS`, `X-Content-Type-Options`, `X-Frame-Options` / `frame-ancestors`, `Referrer-Policy`). Zero secrets or console debug dumps in production bundle.

---

## 3. Final Verification Protocol (Required Before Launch)

1. **Production Build Verification:** Run clean production build (`ALLOW_UNVERIFIED_CONTENT=false`), verify zero TypeScript/lint/Zod/build errors.
2. **Playwright Automated Responsive Sweep (`webapp-testing` / `playwright-skill`):**
   - Serve production build locally (`with_server.py` or static server).
   - Capture full-page + above-fold + modal-open screenshots across all 12 viewports in `06`.
   - Assert `scrollWidth - clientWidth === 0` at every viewport, assert 0 console errors, assert 0 failed network requests (`status >= 400`).
3. **Chrome DevTools MCP Inspection (`browser-testing-with-devtools`):**
   - Run with `--isolated` profile.
   - Capture accessibility tree snapshot, network waterfall (confirm image formats + no upfront Maps embed), and performance trace checking compositor-only animations.
4. **Lighthouse CI Gate (`frontend-lighthouse`):**
   - Run `lhci autorun --config=./lighthouserc.cjs` (median of 3 mobile runs + optional desktop preset). Archive HTML/JSON reports.
5. **Accessibility Audit (`wcag-audit-patterns` + `fixing-accessibility`):**
   - Automated axe scan + manual keyboard-only + screen reader smoke test + OS `prefers-reduced-motion` check.
6. **Fresh-Eyes Visual Critique (`ui-visual-validator` + `design-spatial`):**
   - Inspect rendered screenshots critically; log defects as a markdown Before/After table (`emil-design-eng` format); fix and re-verify before signing off.
7. **Owner Sign-Off:** Complete items `O-31`–`O-35` in [`09_OWNER_CONTENT_CHECKLIST.md`](09_OWNER_CONTENT_CHECKLIST.md).
