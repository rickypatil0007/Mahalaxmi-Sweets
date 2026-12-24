# 03 — Site Map & UX Architecture

> **Parent Authority:** [`00_MASTER_SOURCE_OF_TRUTH.md`](00_MASTER_SOURCE_OF_TRUTH.md)  
> **Document Version:** 1.0  
> **Last Updated:** 2026-12-24  
> **Applied Skills:** `design-spatial`, `ui-ux-pro-max`, `ux-flow`, `fixing-accessibility`

---

## 1. Website Sitemap

### MVP Single-Page Editorial Catalogue (Recommended Phase 2–4 Scope)

Because Mahalakshmi Sweets is a focused local catalogue and inquiry showcase (not a sprawling multi-hundred-SKU e-commerce platform), a cohesive single-page experience minimizes click friction and creates a seamless story from first impression → catalogue exploration → inquiry.

```text
/  (Home — Complete Mahalakshmi Sweets Editorial Catalogue)
├── #top            Hero Section (Brand Identity, Primary Visual, CTAs)
├── #about          About Mahalakshmi Sweets (Owner-Verified Story Only)
├── #highlights     Signature Highlights (Optional — 2–3 Owner-Picked Signatures)
├── #sweets         Interactive Sweets Catalogue
│   ├── Category Filter Bar (All + Owner-Confirmed Categories)
│   ├── Optional Search / Taste-Texture Quick Filter (if > 20 items)
│   └── Product Card Grid → Opens Product Detail Modal/Drawer (?sweet=<slug>)
└── #contact        Contact & Inquiry Section + Verified Google Maps Directions
    ├── Call Now (tel:)
    ├── Email Inquiry (mailto:)
    ├── Complete Physical Address & Hours (Owner-Verified)
    └── Get Directions (Google Maps) + Footer Legal/Copyright Bar
```

### Optional Future Expansion Path (Post-MVP — Only If Menu Exceeds ~40–60 Items)
```text
/sweets/[slug]      Dedicated SEO-friendly product page (static generated)
/about              Expanded craft / heritage story page (once verified)
/contact            Expanded location / bulk inquiry info page
```
*Do not build these extra routes in MVP unless explicitly authorized.*

---

## 2. Navigation Structure

### Desktop Navigation (≥ 1024px) — Floating Island Pill
- Detached subtly from top edge (`top-4`, centered or aligned within container, `rounded-full`), warm frosted surface (`bg-[#FAF5EC]/88`, `backdrop-blur-md`, hairline warm border `#DFD2BC`, gentle maroon-tinted ambient shadow).
- **Left:** Mahalakshmi Sweets wordmark / compact logo mark (links to `#top`).
- **Center (max 4 concise links — single row, `flex-wrap` safety, zero crowding):**
  1. `About` (`#about`)
  2. `Sweets` (`#sweets`)
  3. `Highlights` (`#highlights` — omit if no highlights curated)
  4. `Contact` (`#contact`)
- **Right:** Single compact high-contrast action button: `Call / Inquire` (scrolls to `#contact` or links to verified `tel:` on mobile). Never cram cart/account/search icons that imply e-commerce.
- **Scroll Behaviour:** Smoothly anchors with `scroll-margin-top` offsetting the floating navbar height so section headings are never hidden beneath the pill. Transitions subtle elevation/opacity once scrolled past the hero.

### Mobile Navigation (< 1024px)
- Compact floating top pill containing:
  - **Left:** Brand wordmark/compact mark (reserves safe horizontal width, never truncates awkwardly).
  - **Right:** Accessible menu toggle button (`min-w-11 min-h-11`, `aria-expanded`, `aria-controls="mobile-nav-overlay"`, `aria-label="Open navigation menu"`).
- **Hamburger Morph:** 2/3 hairline bars smoothly rotate into an `X` (`transform` only).
- **Expanded Overlay Menu:** Full-viewport (`min-h-[100dvh]`) Deep Royal Maroon Dark (`#3E0B15/96`) backdrop overlay with faint jaali edge accent, large serif navigation links stacked vertically (`clamp(2rem, 8vw, 3rem)`), staggered rise reveal, followed by a bottom quick-action strip (`Call Now`, `Email Inquiry`, `Get Directions` — disabled/hidden cleanly until verified).
- **Dismissal:** Closes on link tap, close button, or `Escape` key; returns keyboard focus to toggle trigger; locks background body scroll while open.

---

## 3. Homepage Section Blueprint (Task Order: Orient → Explore → Confirm → Act)

Per `design-spatial`, sections follow the visitor's actual mental sequence:

| # | Section | Visual Surface | Purpose | Key Elements & CTAs |
| --- | --- | --- | --- | --- |
| 1 | **Header / Nav** | Floating Ivory Glass Pill | Persistent orientation & quick jump. | Logo/Wordmark, 3–4 links, `Inquire` CTA. |
| 2 | **Hero (`#top`)** | Warm Ivory canvas + Deep Maroon accents | Instant luxury brand impression & clarity of purpose. | Eyebrow label (optional verified cue), Editorial H1, concise 1–2 sentence brand intro (no invented claims!), Primary CTA: `Explore Our Sweets` (`#sweets`), Secondary CTA: `Contact Us` (`#contact`), Mughal-arch framed Hero photograph (`min-h-[100dvh]` flexible — **never** `h-screen` and never forces fold clipping on short laptops). |
| 3 | **About (`#about`)** | Soft Cream (`#F2E9D8`) or Warm Ivory with faint jaali divider | Introduce Mahalakshmi Sweets with warmth & authenticity. | Asymmetric 2-column layout (story copy + optional craft/shop photo). Displays **only** owner-verified history/ethos (`OWNER VERIFICATION REQUIRED`). Zero invented founding years/awards. |
| 4 | **Signature Highlights (`#highlights`)** *(Conditional)* | Deep Royal Maroon (`#5A1220`) showcase band | Editorial breathing break spotlighting 2–3 owner-chosen flagship sweets. | Asymmetric split showcase with Champagne Gold `#D8BE86` eyebrows & hairline framing; clicking opens that sweet's Detail view. **Omit if owner doesn't specify highlights.** |
| 5 | **Sweets Catalogue (`#sweets`)** | Warm Ivory (`#FAF5EC`) | Primary utility of the entire website. | Section heading + Category Filter Tabs (`All` + verified categories) + optional lightweight search/taste/texture filter (only if >20 items) + item count announcement (`aria-live="polite"`) + responsive Double-Bezel Product Card Grid + Empty State reset button. |
| 6 | **Contact & Inquiry (`#contact`)** | Deep Royal Maroon Dark (`#3E0B15`) | Frictionless conversion to call, email, or visit. | Shop name, verified address, verified operating hours, phone (`tel:`), Gmail/email (`mailto:`), 3 crisp actions (`Call Now`, `Email Inquiry`, `Get Directions`), subtle Google Maps preview/card linking to verified Maps URL (`https://share.google/jZrR5gisZKeMYP6tP` starting point). Bottom thin copyright & brand attribution bar. |

---

## 4. Core User Journeys

### Journey 1 — First-Time Local Visitor (Discovery → Visit)
```text
Lands on Hero (from Google Maps / shared link)
  → Sees Mahalakshmi Sweets identity + refined mithai photography
  → Taps "Explore Our Sweets" (smooth scroll to #sweets)
  → Filters by a confirmed category (e.g., Milk Sweets)
  → Taps a Sweet Card → Inspects taste, texture, verified ingredients & price/unit
  → Taps "Call to Inquire" or scrolls to Contact → Taps "Get Directions" (opens Google Maps)
```

### Journey 2 — Festive / Bulk Gifting Inquirer
```text
Lands on Hero (desktop or mobile)
  → Reads About section to evaluate credibility & craft
  → Explores multiple categories & opens 3–4 Product Detail views comparing textures/ingredients/prices
  → Scrolls to Contact & Inquiry
  → Clicks "Email Inquiry" (opens pre-filled mailto: draft) or "Call Now"
```

### Journey 3 — Returning Customer Quick Price / Hours Check
```text
Lands on Hero → Uses floating nav "Sweets" (or "Contact") directly
  → Scans tabular-num prices & units directly on catalogue cards (no extra click required!)
  → Checks verified hours & clicks "Call Now" on phone
```

### Journey 4 — Specific Sweet Shared Link *(P1 Deep-Link)*
```text
Opens URL containing ?sweet=<product-slug>
  → Page scrolls smoothly to #sweets & opens that sweet's Detail Modal/Drawer directly
  → Closing modal removes query param cleanly via history.replaceState (no broken back button)
```

---

## 5. Product Discovery Flow & Filtering UX

- **Primary Filter:** Confirmed category tabs (`All Sweets` + owner-confirmed categories). Single-select for effortless clarity.
- **Sticky Sub-Bar Consideration:** Only on medium-to-long catalogues (>12 items), optionally stick the compact category strip just beneath the floating header with crisp background blur (`bg-[#FAF5EC]/92`) so users don't scroll back up to switch categories (`design-spatial` task-order rule).
- **Optional Secondary Filters (Activate ONLY when verified catalogue > 20 items):**
  - Clean collapsible or compact horizontal filter chips for **Taste** (e.g., *Rich & Nutty, Creamy & Delicate, Syrupy, Mildly Sweet*) and **Texture** (e.g., *Soft, Creamy, Granular, Crunchy, Chewy*).
  - Lightweight client-side text search (matching sweet name, category, verified ingredients) with clear `×` button and zero server latency.
- **Count & Status Feedback:** Live polite region (`aria-live="polite"`), e.g., `"Showing 6 sweets in Milk Sweets"` or `"No sweets match your search — Reset filters"`.
- **Empty State:** Tasteful fine-line paisley/tray SVG illustration + clear copy + prominent `Reset Filters` pill button. Never leave a blank whitespace gap.
- **Card Footer Consistency:** Price and price unit (`₹XXX / 500 g` — exact owner values) always visible directly on the card without hovering so mobile users and quick scanners never have to tap blindly.

---

## 6. Individual Product Detail Experience

### Desktop (≥ 768px) — Centered Editorial Modal Dialog
- Triggered by clicking anywhere on the card's accessible `View Details` button (or clicking the image/title wired to the same trigger). Avoid nesting buttons inside clickable cards improperly (`fixing-accessibility`).
- Max width `~920px`, Double-Bezel Warm Ivory surface over Deep Maroon-tinted dimmed scrim (`bg-[#2A070E]/65`, `backdrop-blur-sm` on overlay only).
- **2-Column Split Layout:**
  - **Left (~48%):** High-res product photograph (`aspect-[4/5]` or `aspect-square`, `object-cover` with tasteful corner radius) + optional subtle image gallery thumbnails if owner supplies multiple angles per sweet.
  - **Right (~52%, independently scrollable on short viewports):**
    1. Eyebrow: Category label + availability badge (only if confirmed, e.g., *Available* / *Seasonal* / *Made to Order*).
    2. Product Name (Cormorant Garamond H2/H3) + optional verified Devanagari subtitle.
    3. Full sensory description (what the sweet is, concise 2–3 sentences).
    4. **Sensory Profile Strip:** Taste note + Texture descriptor (clean typographic grid, hairline dividers — zero cheesy star-meter charts unless owner defines a scale!).
    5. **Main Ingredients:** Clean comma-list or tag list — **only verified ingredients**. If missing, omit or label `Ingredient details available on inquiry` (in production) / `OWNER VERIFICATION REQUIRED` (in dev).
    6. **Allergens / Dietary Info:** Show *only* verified owner-confirmed notes (e.g., *Contains Cashew / Dairy* — never guess nut-free or sugar-free!).
    7. **Pricing & Available Quantities:** Clean hairline table/pills listing every owner-confirmed unit & price (e.g., `250 g`, `500 g`, `1 kg`, or `Per Piece`). Never allow selecting quantities into a "cart" — label explicitly as reference pricing.
    8. **Additional Notes:** Shelf life, storage advice, festive availability, or advance-order notice (only when verified).
    9. **Direct Inquiry Action Row:** `Call to Inquire` (`tel:`) + `Email About This Sweet` (`mailto:` with subject pre-filled e.g. `Inquiry: <Sweet Name> — Mahalakshmi Sweets`).
- **Dismissal & Accessibility:** Explicit `44×44px` close (`×`) button top-right, backdrop click, `Escape` key. Focus moves inside dialog on open, traps within dialog, and returns to the triggering card button on close. Background scroll locked cleanly without horizontal scrollbar shift.

### Mobile (< 768px) — Full-Height / Bottom Sheet Drawer
- Slides up smoothly from bottom (`rounded-t-[28px]`, max height `92dvh`, subtle drag handle indicator for visual polish — **with mandatory explicit Close button fallback**, never swipe-only!).
- Single vertical scroll inside sheet body: edge-to-edge top hero photo → category/title → description → taste/texture grid → ingredients → prices table → notes → sticky bottom action bar (`Call to Inquire` + `Email`).

---

## 7. Contact & Inquiry Journey

- **Direct Action Trinity (Zero Fake Forms):**
  1. **Call Now:** `<a href="tel:+91XXXXXXXXXX">` *(placeholder — `OWNER VERIFICATION REQUIRED`)*. Displays readable formatted number alongside button so desktop users can dial easily too.
  2. **Email Inquiry:** `<a href="mailto:verified-email?subject=Inquiry%20-%20Mahalakshmi%20Sweets">` *(placeholder — `OWNER VERIFICATION REQUIRED`)*. Shows the readable email text with an optional one-tap `Copy Email` micro-interaction (aria-live `"Email copied"` confirmation).
  3. **Get Directions:** `<a href="https://share.google/jZrR5gisZKeMYP6tP" target="_blank" rel="noopener noreferrer">` *(verify exact resolved destination & label with owner)*.
- **No Unbacked Contact Form:** Because there is no backend/API/email-service in MVP scope, do **not** render a fake "Submit" form that silently discards inquiries! If the owner later requests a working contact form, approve a serverless form endpoint as a separate scope addition.
- **Address & Hours Block:** Full formatted physical address + landmark (verified) + structured weekly operating hours table (`OWNER VERIFICATION REQUIRED`).
- **Map Display Strategy:** Render a clean, fast, stylized Maroon-and-Gold **Location Card** with verified address + `Open in Google Maps` / `Get Directions` button, plus an **optional click-to-load interactive Google Maps embed** (never auto-load heavy third-party map iframes before user interaction — preserves mobile LCP/TBT and user privacy!).

---

## 8. Error, Empty & Edge-Case UX States

| Scenario | User-Facing Handling |
| --- | --- |
| Product photograph fails to load or not yet supplied (dev) | Preserve exact `aspect-[4/3]` container (zero CLS). Render warm cream surface with subtle fine-line lotus/tray SVG + neutral alt text (in dev, subtle `"Photo pending"` caption; never broken image icon). |
| Search/filter yields 0 items | Friendly empty state panel: `"No sweets matched your current filter."` + one-tap `Show All Sweets` button. |
| Category contains 1–2 items | Clean left-aligned grid without stretching cards ridiculously wide across desktop. |
| Owner contact field still unverified during staging | Dev/staging build visibly labels `"OWNER VERIFICATION REQUIRED"` with non-clickable disabled state (never dead `tel:123456` links!). Production launch is **blocked** by `10_ACCEPTANCE_CRITERIA.md`. |
| Product price unit varies across items (piece vs weight) | Card and modal display explicit unit label alongside every `₹` amount (e.g., `₹XXX / 250 g` vs `₹XX / piece`). Never show bare ambiguous numbers. |
| Long sweet names or bilingual titles | Allow natural 2-line wrap with `min-width: 0`; never truncate core sweet names mid-word with awkward clipping. |
