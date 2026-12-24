# 02 — Brand & Visual Direction

> **Parent Authority:** [`00_MASTER_SOURCE_OF_TRUTH.md`](00_MASTER_SOURCE_OF_TRUTH.md)  
> **Document Version:** 1.0  
> **Last Updated:** 2026-12-24  
> **Applied Skills:** `frontend-design`, `high-end-visual-design`, `design-taste-frontend`, `ui-ux-pro-max`, `tailwind-design-system`

---

## 1. Brand Identity Thesis

- **Brand Name:** Mahalakshmi Sweets *(Devanagari equivalent e.g., महालक्ष्मी स्वीट्स — spelling & script usage `OWNER VERIFICATION REQUIRED` before displaying as official lockup).*
- **Aesthetic Stance:** **Royal Indian Editorial Luxury** *(two-tone fusion max: Luxury/Refined + Editorial/Magazine, per `frontend-design` rule).*
- **Brand Archetype:** Warm, dignified Indian host & heritage sweet-maker atelier.
- **Differentiation Anchor** *(the "logo removed" test)*:
  > If a screenshot of this site had the logo removed, visitors would still recognize it immediately through **warm handmade-paper ivory canvases anchored by deep royal maroon velvet bands, delicate Mughal-inspired pointed-arch image masks with antique gold hairlines, serene editorial serif typography paired with crisp modern sans metadata, and luminous warm-toned mithai macro photography.**

### Design Feasibility & Impact Index (DFII — from `frontend-design`)

| Dimension | Score (1–5) | Rationale |
| --- | --- | --- |
| Aesthetic Impact | 5 | Rare, culturally rooted luxury editorial aesthetic—stands sharply apart from loud red/yellow sweet-mart templates. |
| Context Fit | 5 | Aligns directly with Indian festive warmth, hospitality, gifting, and Mahalakshmi Sweets' premium positioning. |
| Implementation Feasibility | 5 | Pure CSS variables, Tailwind tokens, lightweight inline SVG jaali/arch masks, static images, Google Fonts / self-hosted webfonts. |
| Performance Safety | 4 | Needs careful webfont subsetting (especially Devanagari) and disciplined SVG/noise/image optimization to stay LCP ≤ 2.5s. |
| Consistency Risk | 2 | Low when locked to strict 60-30-10 tokens, reusable Double-Bezel frames, and verified contrast pairs. |

**Formula:** `DFII = (5 + 5 + 5 + 4) - 2 = 17` *(capped conceptually at the top band — **12–15 Excellent**: execute fully with restraint and performance discipline).*

---

## 2. Colour Palette & Verified WCAG 2.2 Contrast System

Following a disciplined **60-30-10** hierarchy (reconciling the user's requested royal Indian palette with `frontend-design` / `design-taste-frontend` restraint):

- **~60% Dominant Canvas:** Warm Ivory & Soft Cream paper tones (calm breathing room that makes golden/saffron/pistachio mithai photography glow).
- **~30% Anchor Surface & Primary Ink:** Deep Royal Maroon & Ink Espresso (used for primary headings, Hero accent panel, Footer/Contact band, and primary buttons).
- **~10% Metallic & Secondary Accents:** Antique Gold hairlines/ornaments, plus restrained Peacock Green, Forest Green, and Muted Saffron **strictly** for small semantic badges, dietary/category indicators, active underlines, or rare editorial highlights.

### Primary & Neutral Tokens

| Token Name | CSS Variable | HEX | Role & Usage |
| --- | --- | --- | --- |
| **Warm Ivory** | `--color-ivory` | `#FAF5EC` | Primary page background, light text on dark maroon/green surfaces. |
| **Soft Cream** | `--color-cream` | `#F2E9D8` | Inner Double-Bezel card surface, tonal band contrast, input/filter tracks. |
| **Sand Border** | `--color-border-warm` | `#DFD2BC` | Hairline subtle dividers and outer bevel frames on ivory backgrounds. |
| **Deep Royal Maroon** | `--color-maroon` | `#5A1220` | Brand anchor: primary CTA fills, display headings, active category markers, band accents. |
| **Deep Royal Maroon Dark** | `--color-maroon-deep` | `#3E0B15` | High-drama dark editorial sections (Contact/Inquiry footer, mobile overlay nav, hero framing panel). |
| **Ink Espresso** | `--color-ink` | `#2A1614` | Primary body copy on ivory (warm dark espresso — **never** pure digital `#000000`). |
| **Warm Muted Body** | `--color-ink-muted` | `#5C4642` | Secondary body copy, tasting note captions, helper labels. |
| **Antique Gold** | `--color-gold` | `#C5A059` | **Decorative borders, arch hairlines, SVG jaali strokes, icons, and text on Deep Royal Maroon ONLY.** |
| **Champagne Gold** | `--color-gold-light` | `#D8BE86` | Subtle luminous accent & fine eyebrows on Deep Royal Maroon Dark (`#3E0B15`). |
| **Antique Gold Text** | `--color-gold-text` | `#8A6520` | Accessible gold-toned text / eyebrow labels on **Warm Ivory**. |
| **Muted Bronze Ink** | `--color-bronze-text` | `#7D5B1C` | Higher-contrast gold-brown inline link/price accent on **Warm Ivory / Soft Cream**. |

### Secondary Cultural Accent Tokens (Use Sparingly — Badges, Cues, Highlights)

| Token Name | CSS Variable | HEX | Role & Usage |
| --- | --- | --- | --- |
| **Peacock Green** | `--color-peacock` | `#0F4C4C` | Rare royal accent: seasonal/signature highlight pill, subtle dark-teal feature strip, focus ring option. |
| **Forest Green** | `--color-forest` | `#1E3F2E` | Verified pure-veg / dry-fruit / natural botanical cue badge (use ONLY when verified!). |
| **Muted Saffron** | `--color-saffron` | `#C8822B` | **Decorative dots, ornament highlights, and text on Deep Royal Maroon Dark ONLY.** |
| **Deep Saffron Text** | `--color-saffron-text` | `#8F5212` | Accessible warm-saffron text / tag label on **Warm Ivory / Soft Cream**. |

### Mathematically Verified WCAG 2.2 Contrast Matrix

*(Computed via exact sRGB relative luminance formula — re-verify whenever any HEX value changes.)*

| Foreground on Background | Contrast Ratio | WCAG 2.2 Grade | Permitted Usage |
| --- | --- | --- | --- |
| Ink Espresso `#2A1614` on Warm Ivory `#FAF5EC` | **15.81:1** | AAA | Body text, product descriptions, ingredient lists |
| Deep Royal Maroon Dark `#3E0B15` on Warm Ivory `#FAF5EC` | **15.30:1** | AAA | Large headlines, card titles, strong emphasis |
| Deep Royal Maroon `#5A1220` on Warm Ivory `#FAF5EC` | **12.54:1** | AAA | Display headings, active links, primary buttons |
| Warm Ivory `#FAF5EC` on Deep Royal Maroon `#5A1220` | **12.54:1** | AAA | Primary button text, dark section text |
| Warm Ivory `#FAF5EC` on Deep Royal Maroon Dark `#3E0B15` | **15.30:1** | AAA | Contact footer text, mobile nav overlay links |
| Soft Cream `#F2E9D8` on Deep Royal Maroon Dark `#3E0B15` | **13.79:1** | AAA | Secondary copy in Contact footer |
| Forest Green `#1E3F2E` on Warm Ivory `#FAF5EC` | **10.71:1** | AAA | Verified badge text & solid dark-green chips |
| Warm Ivory `#FAF5EC` on Forest Green `#1E3F2E` | **10.71:1** | AAA | Solid green badge text |
| Champagne Gold `#D8BE86` on Deep Royal Maroon Dark `#3E0B15` | **9.20:1** | AAA | Eyebrow labels, accent metadata in dark footer |
| Peacock Green `#0F4C4C` on Warm Ivory `#FAF5EC` | **8.96:1** | AAA | Verified category/festive badge text |
| Warm Ivory `#FAF5EC` on Peacock Green `#0F4C4C` | **8.96:1** | AAA | Solid peacock-green badge text |
| Warm Muted Body `#5C4642` on Warm Ivory `#FAF5EC` | **8.02:1** | AAA | Metadata, taste/texture notes, captions |
| Antique Gold `#C5A059` on Deep Royal Maroon Dark `#3E0B15` | **6.76:1** | AA | Footer accent headings, links, icons |
| Muted Bronze Ink `#7D5B1C` on Warm Ivory `#FAF5EC` | **5.71:1** | AA | Interactive hover text, accent price labels |
| Deep Saffron Text `#8F5212` on Warm Ivory `#FAF5EC` | **5.71:1** | AA | Saffron-toned tags/labels on Warm Ivory |
| Antique Gold `#C5A059` on Deep Royal Maroon `#5A1220` | **5.54:1** | AA | Accent labels/icons on maroon panels |
| Dark Saffron `#8C4E12` on Soft Cream `#F2E9D8` | **5.42:1** | AA | Saffron-toned labels on card cream |
| Muted Saffron `#C8822B` on Deep Royal Maroon Dark `#3E0B15` | **5.29:1** | AA | Small highlights/labels on dark footer |
| Antique Gold Text `#8A6520` on Warm Ivory `#FAF5EC` | **4.88:1** | AA | Eyebrow micro-labels on Warm Ivory |
| Muted Saffron `#C8822B` on Warm Ivory `#FAF5EC` | **2.89:1** | **FAIL (text)** | **Decorative dots/borders/strokes ONLY — never body/label text!** |
| Antique Gold `#B89042` on Soft Cream `#F2E9D8` | **2.45:1** | **FAIL (text)** | **Decorative hairlines/borders ONLY — never text!** |
| Antique Gold `#C5A059` on Warm Ivory `#FAF5EC` | **2.26:1** | **FAIL (text)** | **Decorative borders/hairlines/ornaments ONLY — never text!** |

### Explicitly Banned Colours & Treatments
- Pure `#000000` black and stark `#FFFFFF` clinical white backgrounds.
- Neon/AI purple-blue gradients, outer glowing `box-shadow` halos, loud `#FF0000` discount-mart red.
- Rainbow colour blocking combining maroon + bright yellow + peacock + saffron in equal loud areas.
- Text-fill metallic gradients on long headings (looks tacky and breaks legibility; use solid rich inks + hairline gold rules instead).

---

## 3. Typography System

### Font Pairing Selection (All Open-Source / Self-Hostable or Google Fonts)

| Role | Primary Recommendation | Alternative | Rationale |
| --- | --- | --- | --- |
| **Display & Editorial Headings (Latin)** | **`Cormorant Garamond`** (`300`, `400`, `500`, `600`, italic `400`) | `Playfair Display` (bolder, more transitional/theatrical) | Regal, fine-print delicacy with classic serif elegance; ideal for luxury mithai & hospitality. **Guardrail:** Keep at `≥24px` (or `≥18px` for short pull quotes) so delicate hairlines stay crisp on standard displays. |
| **Body, UI, Prices, Navigation (Latin)** | **`Plus Jakarta Sans`** (`300`, `400`, `500`, `600`, `tabular-nums` for prices) | `Source Sans 3` or `Lato` | Crisp, warm modern geometric-humanist sans-serif; avoids banned AI defaults (`Inter`, `Roboto`, `Arial`, `Open Sans`). Clean numeral legibility for `₹` prices & weights (`250 g`, `500 g`, `1 kg`). |
| **Devanagari Headings / Heritage Accents** | **`Tiro Devanagari Hindi`** *(or `Tiro Devanagari Marathi` if shop is in Maharashtra — confirm via `09`)* | **`Rozha One`** (only for rare hero display flourish) | `Tiro Devanagari` carries classical Indian metal-type publishing dignity; harmonizes naturally with `Cormorant Garamond`. `Rozha One` pairs closer to `Playfair Display`. |
| **Devanagari Body / Secondary Text** | **`Noto Serif Devanagari`** (`400`, `500`, `600`) | `Eczar` (select subheads only) | Harmonious transitional serif balance with Devanagari conjunct (*matra*) legibility. |

### Fluid Typographic Scale (`clamp()`)

| Level | CSS Formula (Fluid Min → Max) | Font / Weight | Line Height | Letter Spacing |
| --- | --- | --- | --- | --- |
| **Hero H1** | `clamp(2.75rem, 6vw, 5.25rem)` | Cormorant Garamond `400` | `1.05` (Latin) / `1.22` (Devanagari) | `-0.025em` |
| **Section H2** | `clamp(2.125rem, 4.2vw, 3.5rem)` | Cormorant Garamond `400`–`500` | `1.12` (Latin) / `1.28` (Devanagari) | `-0.02em` |
| **Modal / Feature H3** | `clamp(1.625rem, 2.5vw, 2.25rem)` | Cormorant Garamond `500` | `1.18` | `-0.015em` |
| **Product Card Title** | `clamp(1.375rem, 1.6vw, 1.625rem)` | Cormorant Garamond `600` | `1.2` | `-0.01em` |
| **Editorial Pull Quote / Intro** | `clamp(1.125rem, 1.6vw, 1.375rem)` | Cormorant Garamond Italic `400` or Plus Jakarta Sans `400` | `1.55` | `0` |
| **Body Copy** | `clamp(1rem, 1.05vw, 1.0625rem)` (`≥16px` mobile floor) | Plus Jakarta Sans `400` | `1.65` | `0` |
| **Eyebrow / Kicker** | `0.75rem` (`12px` floor for crisp AA reading) | Plus Jakarta Sans `500` uppercase | `1.2` | `+0.18em` |
| **Price & Unit** | `1rem`–`1.25rem` | Plus Jakarta Sans `600`, `font-variant-numeric: tabular-nums` | `1.25` | `+0.01em` |
| **Small Meta / Badge** | `0.75rem`–`0.8125rem` (`≥12px`) | Plus Jakarta Sans `500` | `1.3` | `+0.04em` |

**Typography Loading & Devanagari Craft Rules:**
1. Preload primary Latin `woff2` subsets (`font-display: swap`). Load Devanagari subsets **only if** verified Devanagari text appears on the page — avoid shipping multi-hundred-KB unused script fonts.
2. Always give Devanagari blocks extra top/bottom padding (`padding-block` / taller `line-height`) so upper *matras* (`ी`, `ै`, `े`) and lower *matras* (`ु`, `ू`, `ृ`) are never clipped inside `overflow: hidden` reveal masks!
3. Keep reading line measure to `max-w-[65ch]` (`55–72` characters) on editorial paragraphs.

---

## 4. Indian Traditional Design Inspiration (Restraint Charter)

Translate Indian visual heritage into **modern architectural minimalism**, never noisy decoration:

| Heritage Source | Tasteful Digital Translation | What to Avoid |
| --- | --- | --- |
| **Indian Royal Architecture (Havelis / Palaces)** | Subtle pointed Mughal/cusped **arch SVG clip-path or frame** around the Hero photo and occasional Featured spotlight image. Clean symmetry inside asymmetric editorial splits. | Heavy stone textures, cartoon domes, faux-3D pillars framing every card. |
| **Traditional Rajasthani Patterns & Jaali Work** | Ultra-light geometric **jaali lattice SVG divider** or faint low-opacity watermark (`opacity: 0.04–0.07`) tucked behind a maroon footer edge or section border. | Dense patterned backgrounds behind body text or product descriptions (destroys readability). |
| **Mughal Floral Motifs & Paisley** | Single minimalist fine-line **lotus / paisley / boteh sprig** used sparingly as an eyebrow separator, section divider jewel, or empty-state emblem (`stroke-width: 1–1.25`). | Multi-coloured clipart paisleys, spinning floral stickers, crowded borders around cards. |
| **Rangoli-Inspired Geometric Elements** | Subtle thin-line **concentric geometric mandala arc** rendered as an ultra-faint decorative halo behind a featured spotlight or loader mark (GPU-safe SVG transform). | Loud neon rangoli tiles competing with real mithai photography. |
| **Traditional Indian Rigid Packaging** | The **Double-Bezel card frame** (Cream core nested inside hairline Sand/Gold outer bezel), inspired by rigid handmade cloth-wrapped mithai boxes and gold-foil stamping. | Literal cardboard shadows, fake bow ribbons on UI buttons, cheesy metallic foil gradients. |
| **Festive Indian Luxury Aesthetics** | Warm candlelit photography tone, tactile fixed paper-grain overlay (`opacity: 0.025–0.03`, `pointer-events: none`), generous breathing space, calm pacing. | Flashing marigold banners, falling confetti particles, blinking "FESTIVE!" stickers. |

---

## 5. Layout Principles & Spatial Rhythm

- **Container Width:** Max `1360px`–`1400px` centered with fluid responsive gutters (`px-4 sm:px-6 lg:px-10 xl:px-12`).
- **Macro-Whitespace:** Section vertical spacing `py-20 md:py-28 lg:py-36` so every sweet and headline breathes like a luxury exhibition catalogue (never cramped Bootstrap density).
- **Anti-Generic Composition:**
  - **Hero:** Asymmetric Editorial Split (55% content left / 45% Mughal-arch framed visual right on desktop; stacked on mobile). Never centered text over a busy full-bleed dark photo with unreadable contrast.
  - **Featured Highlights (optional if menu supports):** 2-column alternating editorial split or asymmetric bento spotlight (`col-span-7` + `col-span-5`) rather than generic 3 equal cards.
  - **Catalogue Grid:** Controlled balanced grid (`1` col small phone → `2` col tablet/large phone → `3` col laptop → `3` or `4` col desktop/wide) because fast side-by-side comparison matters for sweets shoppers. Use airy `gap-6 lg:gap-8` and clean aligned rows.
- **Tactile Paper Surface:** Subtle SVG noise grain attached **solely** to a `position: fixed; inset: 0; pointer-events: none; z-index: <overlay-grain>` layer at `opacity: 0.025`–`0.03` — never on scrolling containers.

---

## 6. Photography Guidelines (Art Direction)

Full asset specs & file rules live in [`07_CONTENT_ASSETS_AND_TRUST.md`](07_CONTENT_ASSETS_AND_TRUST.md). Visual direction:

- **Lighting:** Soft, directional warm-daylight or golden-hour side lighting highlighting sheen of ghee, delicate *varq*, pistachio slivers, saffron strands, and syrupy glazes. Avoid harsh direct camera flash.
- **Surface Harmony:** Neutral matte surfaces—warm travertine, pale marble, unbleached linen, brushed brass *thali*, dark teak, or muted ceramic bowls—that complement Warm Ivory (`#FAF5EC`) and Deep Royal Maroon (`#5A1220`).
- **Angle Consistency:** Hero image = atmospheric angled 3/4 editorial composition; Catalogue cards = consistent **4:5 portrait** or **4:3 landscape** studio framing (standardized per card variant — **pick 4:3 for broad catalogue scanning or 4:5 for taller gallery elegance; recommended: `4:3` for card thumbnails, `4:5` or arched portrait for Hero** so sweets remain unclipped and full).
- **Negative Space:** Frame each sweet slightly off-center or cleanly centered with 15–20% breathing room around the edges so rounded frames and subtle hover zooms (`scale: 1.04`) never slice key garnishes.
- **Zero Fake/Mismatched Images:** Illustrative sweet names (*Kaju Katli, Motichoor Laddu, Besan Laddu, Gulab Jamun, Rasmalai, Kesar Peda, Milk Cake, Soan Papdi*) are **examples only** — photograph only the authentic sweets sold by Mahalakshmi Sweets.

---

## 7. UI Component Styling Blueprint

### A. Double-Bezel Product Card (from `high-end-visual-design`, Indian Box Craft)
- **Outer Shell:** Soft subtle container (`bg-[#EFE5D4]/60`, `1px` warm border `#DFD2BC`, padding `6px–8px`, outer radius `rounded-[24px]` — concentric with inner core).
- **Inner Core:** Warm Ivory/Soft Cream surface (`#FAF5EC` or `#F2E9D8`), inner radius `rounded-[18px]`, delicate top highlight (`inset 0 1px 0 rgba(255,255,255,0.65)`), **no harsh black drop shadow** — use soft warm-tinted ambient shadow on hover (`0 18px 40px -20px rgba(62, 11, 21, 0.16)`).
- **Card Content Order (clean visual hierarchy):**
  1. Uncluttered photograph (`aspect-[4/3]`, optional tiny verified badge top-left).
  2. Sweet name (Cormorant Garamond `600`, Deep Royal Maroon Dark) + subtle category/dietary pill only when verified.
  3. One-line / two-line clamped sensory summary (`max 2 lines`).
  4. Compact Taste & Texture duo tags (e.g., restrained hairline pills — no emoji icons).
  5. Bottom hairline footer row: Verified Price + Unit (`tabular-nums`) on left, compact `View Details →` action on right.

### B. Button-in-Button Primary CTA
- Fully rounded pill (`rounded-full`), Deep Royal Maroon `#5A1220` fill, Warm Ivory `#FAF5EC` text, generous padding (`min-h-[48px]`, `pl-6 pr-2 py-2`).
- Trailing directional icon (`ArrowUpRight` / `ArrowRight` from a single ultra-light icon family like **Phosphor Light** `weight="light"` — stroke ~1.5px; **no thick default icons, no emojis**) housed inside a concentric circular wrapper (`w-8 h-8 rounded-full bg-[#FAF5EC]/15`).
- Secondary CTA: Refined outlined pill (`border border-[#5A1220]/30`, `#5A1220` ink, Warm Ivory/transparent surface) or underline link on dark maroon bands (`#D8BE86` underline hairline).
- Active press feedback: subtle `scale-[0.98]` press confirmation.

### C. Eyebrow / Section Kicker
- Small uppercase label (`0.75rem`, `+0.18em` tracking, `#8A6520` on Warm Ivory or `#D8BE86` on Deep Royal Maroon Dark), flanked optionally by a delicate `24px` hairline rule in `#C5A059`.

### D. Category Filter Pills / Tabs
- Soft Cream rail (`#F2E9D8`) or clean bottom-bordered editorial tab strip with smooth sliding `layoutId` maroon active pill/underline (Motion/Framer Motion). Never wrap tabs awkwardly into cramped clipped rows — horizontally scrollable fade-edge strip on small mobile phones with ≥44px tap height.

### E. Icons & Graphics
- **Single Icon Family:** `@phosphor-icons/react` (Light / Regular) *or* custom ultra-thin monoline SVGs (`strokeWidth="1.25–1.5"`). Check `package.json` first in Phase 2.
- **Strictly ZERO Emojis** anywhere in UI chrome, badges, buttons, copy, or alt text.

---

## 8. Visual Hierarchy Rules (Per Viewport)

1. **Primary Focal Point (Level 1):** Display Serif Headline / Hero Arched Photo / Product Detail Macro Photo.
2. **Secondary Anchor (Level 2):** Primary Action CTA (`Explore Our Sweets`, `Call Now`, `View Details`), Sweet Names, Confirmed Prices (`tabular-nums`).
3. **Supporting Detail (Level 3):** Taste/Texture pills, short sensory descriptions, verified ingredient lists.
4. **Ambient Craft Layer (Level 4):** Jaali SVG dividers, hairline gold frames, paper grain overlay, subtle eyebrows — always quieter than food photography and typography.

If any decorative motif draws more attention than a sweet photograph or headline, dial its opacity down or remove it.
