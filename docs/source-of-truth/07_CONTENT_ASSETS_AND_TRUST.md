# 07 — Content, Assets & Trust Guidelines

> **Parent Authority:** [`00_MASTER_SOURCE_OF_TRUTH.md`](00_MASTER_SOURCE_OF_TRUTH.md)  
> **Document Version:** 1.0  
> **Last Updated:** 2026-12-24  
> **Applied Skills:** `web-performance-optimization`, `fixing-metadata`, `schema-markup`

---

## 1. Business Information Verification Rules

Authentic customer trust depends on every single business claim being true and verifiable.

| Information Type | Current Status | Verification Source Required |
| --- | --- | --- |
| Business Name & Signage Spelling | `Mahalakshmi Sweets` (confirm exact casing & Devanagari) | Owner confirmation + storefront signage photo |
| Google Maps Link | Provided: <https://share.google/jZrR5gisZKeMYP6tP> | Owner confirms pin opens exact correct shop |
| Physical Address & Landmark | `OWNER VERIFICATION REQUIRED` | Owner written confirmation matching Maps |
| Telephone Number (for `tel:`) | `OWNER VERIFICATION REQUIRED` | Owner confirmation + live dial test |
| Gmail / Business Email (for `mailto:`) | `OWNER VERIFICATION REQUIRED` | Owner confirmation + test email check |
| Operating Hours & Weekly Off / Festivals | `OWNER VERIFICATION REQUIRED` | Owner confirmation |
| About / Shop Introduction & History | `OWNER VERIFICATION REQUIRED` | Owner brief or approved neutral hospitality copy |
| Founding Year, Awards, FSSAI License | `OWNER VERIFICATION REQUIRED` | Documentary proof / certificate (omit if unsupplied) |
| Menu, Prices, Units, Ingredients, Allergens | `OWNER VERIFICATION REQUIRED` | Signed/confirmed menu sheet (`09`) |
| Customer Testimonials / Ratings | `OWNER VERIFICATION REQUIRED` | Verifiable consented quotes only — **omit otherwise** |

> **Never** pull contact numbers, addresses, menu items, or reviews from third-party listings of similarly named "Mahalakshmi Sweets" shops found online. Multiple independent Indian sweet shops share this name!

---

## 2. Product Photography Requirements

Photography is the single biggest driver of perceived luxury on a mithai catalogue website.

### A. Visual & Technical Standards
- **Source Authenticity:** Real photographs of Mahalakshmi Sweets' own products (preferred) — or explicitly owner-licensed commissioned shoots matching the real product faithfully. Never pass off generic scraped stock photos or misleading AI renders of sweets the shop does not make in that exact appearance.
- **Master Capture Resolution (before compression):**
  - Hero editorial image: minimum `2000 × 2500 px` (`4:5` portrait for arched Hero frame; or landscape alternate `2400 × 1600 px` if layout shifts).
  - Product catalogue primary photo: minimum `1600 × 1200 px` (`4:3` landscape, matching `aspect-[4/3]` cards).
  - Product detail gallery extras (optional): `1200 × 1500 px` (`4:5`) or `1200 × 1200 px` (`1:1`).
  - Shop / craft / About photo (optional): minimum `1800 × 1350 px` (`4:3`).
- **Colour & Lighting Cohesion:**
  - Soft diffused natural window light or warm studio bounce (`~3500K–4500K` warmth).
  - Consistent backdrop palette: unbleached linen, warm beige stone/marble, brushed brass plate, matte ivory ceramic, or warm dark walnut tray.
  - Zero harsh camera flash glare, zero cluttered plastic display counters, zero watermarks, zero baked-in price text or promotional stickers inside photos!
- **Framing Margin:** Keep at least `15%` visual cushion around the hero sweet plate so subtle Mughal-arch masks, rounded corners, and hover zooms (`scale: 1.04`) never slice key pieces or garnish.
- **Minimum Shots per Product:** 1 crisp hero angle (`4:3`) per sweet; optional 2nd close-up cross-section/texture angle (`4:3` or `4:5`) for the Product Detail modal.

---

## 3. Asset Directory & Naming Conventions

Store optimized local assets cleanly in phase 2+ (all lowercase kebab-case, zero spaces, zero `IMG_4829.JPG`, zero emojis):

```text
public/ or src/assets/
├── brand/
│   ├── mahalakshmi-logo-primary.svg      # Full colour (maroon/gold) for ivory bg
│   ├── mahalakshmi-logo-ivory.svg        # Light/gold variant for dark maroon bg
│   ├── mahalakshmi-mark.svg              # Compact monogram/emblem for favicon & nav
│   └── og-share-card.jpg                 # 1200×630 social preview (owner-approved)
├── hero/
│   └── hero-assorted-mithai-01.avif/.webp/.jpg
├── about/
│   └── about-craft-display-01.avif/.webp/.jpg
└── sweets/
    ├── <slug>-primary.avif/.webp/.jpg    # 4:3 card + modal primary
    ├── <slug>-primary-sm.avif/.webp      # 640px responsive card variant
    └── <slug>-detail-02.avif/.webp/.jpg  # Optional secondary texture angle
```

**Naming Formula:** `<category-or-section>-<product-slug>-<view>-<width>.<ext>` (e.g., `kaju-katli-primary-1200.avif`). Deterministic, ASCII-only, lowercase, hyphen-separated.

---

## 4. Image Optimization Pipeline

From `web-performance-optimization`:

| Asset Slot | Format Delivery | Max Target File Size | Loading Attribute |
| --- | --- | --- | --- |
| **Hero Primary Visual (LCP)** | `<picture>` AVIF + WebP + JPEG fallback (`srcset` 640w, 960w, 1280w, 1600w) | `≤ 180 KB` (desktop AVIF) / `≤ 90 KB` (mobile AVIF) | `loading="eager"`, `fetchpriority="high"`, `<link rel="preload" as="image">` |
| **Above-fold Logo** | Inline optimized SVG (or tiny crisp `svg`) | `≤ 15 KB` | Inline / eager |
| **Catalogue Card Thumbnails** | AVIF + WebP + JPEG fallback (`srcset` 480w, 800w) | `≤ 70 KB` per card (AVIF) | `loading="lazy"`, `decoding="async"` |
| **Modal High-Res / Gallery** | AVIF + WebP (`1200w`) | `≤ 140 KB` | Loaded on modal open / card hover intent |
| **About / Secondary Photos** | AVIF + WebP | `≤ 150 KB` | `loading="lazy"`, `decoding="async"` |
| **OG Social Card** | JPG or PNG (`1200 × 630`) | `≤ 250 KB` | External crawlers only (absolute URL required) |

**Mandatory Checks:**
- Strip EXIF GPS/camera metadata before committing/deploying photos.
- Provide explicit `width` and `height` attributes on every `<img>` to prevent CLS.
- Remove unused original RAW/TIFF/5MB PNG camera exports from the web `public/` bundle (keep originals in an external archive folder outside the deploy bundle).

---

## 5. Logo & Icon Asset Requirements

- **Official Logo (`OWNER VERIFICATION REQUIRED`):** Request clean **vector SVG/PDF/AI** (preferred) or transparent high-res PNG (`≥1200px` wide) in:
  1. Primary colour (for Warm Ivory background).
  2. Reversed light/gold version (for Deep Royal Maroon Dark footer & mobile nav).
  3. Compact icon/monogram mark (for `favicon.svg`, `apple-touch-icon.png` 180×180, PWA/manifest icons 192×192 & 512×512).
- **If Shop Has No Vector Logo Yet:** Confirm with the owner whether to commission/create an original typographic wordmark lockup in Phase 2 (`Cormorant Garamond` / verified Devanagari) — **never** invent a deity illustration or copyrighted crest without owner review and approval.
- **Browser Chrome Theme Colour:** `<meta name="theme-color" content="#5A1220" />`.

---

## 6. Contact Information & Google Maps Integration

### Direct Protocol Links
- **Phone:** `<a href="tel:+91XXXXXXXXXX">` displaying readable Indian format (e.g., `+91 XXXXX XXXXX`) — **verified only**.
- **Email:** `<a href="mailto:OWNER_EMAIL?subject=Inquiry%20-%20Mahalakshmi%20Sweets">` — optionally with product-specific prefilled subject inside Product Detail modals (`Inquiry:%20<Sweet%20Name>`).
- **Click-to-Copy Convenience:** Offer a secondary `Copy Email` (and/or `Copy Address`) button for desktop visitors without a configured default email client.

### Google Maps Starting Link
- **Provided URL:** <https://share.google/jZrR5gisZKeMYP6tP>
- **Required Phase 4 Verification Steps:**
  1. Confirm with owner that the link resolves directly to the correct Mahalakshmi Sweets storefront pin (address, phone, hours, storefront photo match).
  2. Replace or keep the canonical Google Maps URL only after verification.
  3. Configure `Get Directions` as a safe external link (`target="_blank" rel="noopener noreferrer"`).
- **Performance & Privacy Embed Pattern:** Do **not** auto-load a third-party `<iframe>` Google Map on initial page load (adds ~400–800KB JS, hurts TBT/LCP, sends third-party cookies on scroll). Instead:
  - Render an elegant **static Maroon/Ivory Location Card** showing verified address, landmark, hours, and prominent `Get Directions` CTA.
  - Optionally offer a `"Load interactive map"` button that mounts the official owner-verified Google Maps embed `iframe` (`loading="lazy"`, `title="Map showing Mahalakshmi Sweets location"`, strict `referrerpolicy="no-referrer-when-downgrade"`) **only after user click** (or after confirming CSP `frame-src` rules).

---

## 7. Copyright, Licensing & Trust Compliance

1. **Zero Competitor Copying:** Never download, hotlink, trace, or copy photographs, logos, motifs, product names/descriptions, or CSS/HTML from Haldiram's, Bikanervala, Chitale Bandhu, K.C. Das, Bombay Sweet Shop, Khoya Mithai, Anand Sweets, Arq Mithai, or any other brand listed in `11_DESIGN_REFERENCE_RESEARCH.md`.
2. **Font Licensing:** Use open-source SIL OFL fonts (`Cormorant Garamond`, `Plus Jakarta Sans`, `Tiro Devanagari`, `Noto Serif Devanagari`, `Rozha One`) self-hosted or via Google Fonts — record license attribution in repo if self-hosted.
3. **Photo Rights:** Keep written confirmation that Mahalakshmi Sweets owns or has permission to publish every uploaded product/shop photo (avoid uncredited social media reposts).
4. **Honest Food Claims:** Do **not** claim *"100% Pure Desi Ghee"*, *"No Preservatives"*, *"Sugar-Free"*, *"Eggless"*, *"Nut-Free"*, *"Vegan"*, *"Gluten-Free"*, *"Homemade"*, or *"Organic"* unless explicitly verified by the shop owner in writing. Allergen statements carry real health risk — unknown = omit or advise calling the shop!
5. **FSSAI / Regulatory Notice:** If the shop owner wishes to display an FSSAI license number (recommended for trust in India if registered), display the exact verified number in the footer (`OWNER VERIFICATION REQUIRED`).
6. **Price Disclaimer:** Include a tasteful, understated footnote beneath the catalogue grid: *"Prices are indicative reference rates supplied by the shop and may vary by season or festive packaging. Please call or visit Mahalakshmi Sweets to confirm current availability and pricing."*
