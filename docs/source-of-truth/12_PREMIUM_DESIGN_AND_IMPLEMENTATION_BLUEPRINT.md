# 12 — Premium Design & Implementation Blueprint: The Indian Mithai Mahal

> **Parent Authority:** [`00_MASTER_SOURCE_OF_TRUTH.md`](00_MASTER_SOURCE_OF_TRUTH.md) *(Supreme Authority — resolve any conflict in favour of `00` and record amendments in its Change Log.)*
> **Design Concept:** **THE INDIAN MITHAI MAHAL** — *Mahalakshmi Sweets: The Art of Indian Mithai*
> **Document Version:** 1.0 (Phase C Blueprint — Executable Spec for Astro + React + TypeScript + Tailwind v4 + Motion)
> **Research & Audit Date:** 2026-12-24
> **Status:** Active Implementation Blueprint (No fabricated shop data; all missing business facts remain `OWNER VERIFICATION REQUIRED`.)

---

## Executive Preface & Palette Reconciliation Note

This blueprint elevates the Phase 1 foundation documents (`00`–`11`) into a complete, build-ready, art-directed engineering specification for **The Indian Mithai Mahal**. Every decision below maps directly to real implementation files, reusable components, Astro routes, React islands, CSS custom properties, motion primitives, and automated browser QA gates.

Where the user's Phase 2 creative brief refined the starting colour values from Phase 1 (`02_BRAND_AND_VISUAL_DIRECTION.md`), **this blueprint records the reconciled tokens explicitly** and propagates them into `00_MASTER_SOURCE_OF_TRUTH.md` via Change Log entry `1.1`:

| Token Role | Phase 1 Draft (`02`) | Reconciled Mithai Mahal Token (`12`) | Reason for Reconciliation |
| --- | --- | --- | --- |
| Primary Maroon | `#5A1220` | `#641B25` | User-specified royal maroon — warmer, slightly richer terracotta-wine undertone that harmonizes better with saffron and brass photography. |
| Deep Burgundy | `#3E0B15` | `#3C1019` | User-specified deep burgundy anchor (`15.11:1` AAA contrast with Warm Ivory `#FBF5E9`). |
| Royal Gold | `#C5A059` | `#C6A15B` | User-specified royal gold (`6.76:1` AA on `#3C1019`, `5.01:1` AA on `#641B25`; **decor/borders ONLY on Ivory** at `2.24:1`). |
| Light Gold | `#D8BE86` | `#E1C68D` | User-specified light champagne gold (`9.89:1` AAA on `#3C1019`, `7.34:1` AAA on `#641B25`; **decor/hairlines ONLY on Ivory** at `1.53:1`). |
| Warm Ivory | `#FAF5EC` | `#FBF5E9` | User-specified warm ivory paper canvas — clean luminous studio ground for mithai photography. |
| Cream | `#F2E9D8` | `#F3E8D4` | User-specified tonal cream for nested card surfaces, filter tracks, and subtle editorial alternation. |
| Peacock Green | `#0F4C4C` | `#174C42` | User-specified deep botanical peacock green (`9.00:1` AAA on `#FBF5E9`). |
| Forest Green | `#1E3F2E` | `#17372E` | User-specified forest green (`11.92:1` AAA on `#FBF5E9`). |
| Dark Body Text | `#2A1614` | `#30231F` | User-specified warm espresso-umber ink (`13.95:1` AAA on `#FBF5E9`, zero harsh `#000000`). |
| Accessible Gold Ink (Ivory) | `#8A6520` | `#805F1E` | Computed safe gold-brown ink on `#FBF5E9` (`5.41:1` AA) and `#74551A` on `#F3E8D4` (`5.66:1` AA). |
| Pure White (Selective) | Banned as canvas | `#FFFFFF` (micro-highlights only) | Permitted strictly as delicate inner bevel shine, crisp label fills over dark green/maroon, or clean print/OG cards — **never** as sterile full-page canvas background. |

---

## CHAPTER 1 — PROJECT VISION

### 1.1 Project Objectives
1. **Transform Perceived Craft:** Position **Mahalakshmi Sweets** digitally as an artisanal Indian mithai house — evoking the quiet dignity of entering a sunlit royal haveli where each room reveals another chapter of Indian sweet craftsmanship.
2. **Enable Frictionless Discovery:** Give visitors effortless exploration of available sweets via category filters, live name search, scannable Double-Bezel cards, and rich individual sweet views (dedicated SEO-friendly routes `/sweets/[slug]` **plus** quick-preview accessibility).
3. **Preserve Absolute Truthfulness:** Present **only** verified business facts, real shop inventory, real prices, and confirmed contact details once supplied by the owner. In preview/staging environments, every illustrative placeholder must be unmistakably flagged as `OWNER VERIFICATION REQUIRED`.
4. **Drive Direct Real-World Inquiry:** Guide ready visitors smoothly to call the shop, send an email inquiry, or open Google Maps directions (<https://share.google/jZrR5gisZKeMYP6tP> starting point, pending owner confirmation) — with zero e-commerce friction.
5. **Deliver Mobile-First Luxury:** Treat `360×800`, `390×844`, and `430×932` mobile screens as first-class art-directed experiences, not shrunk desktop pages.

### 1.2 Brand Positioning
- **Category Frame:** Traditional Indian Mithai House & Digital Catalogue.
- **Positioning Statement:** *Mahalakshmi Sweets invites guests to explore the art of traditional Indian mithai through a calm, tactile digital showcase designed around hospitality, transparency, and direct connection with the shop.* *(Refine wording once owner verifies regional speciality and heritage facts in `09_OWNER_CONTENT_CHECKLIST.md`.)*
- **Emotional Resonance:** Warmth of festival preparation, poise of royal Indian architecture, anticipation of opening a cloth-bound gift box, reassurance of transparent pricing and ingredients.
- **Anti-Positioning:** Not an instant-delivery grocery app, not a loud discount supermarket, not a wedding-invitation clipart flyer, and not a sterile SaaS landing page disguised in maroon.

### 1.3 Target Audience & Context Matrix
| Audience Persona | Arrival Path | Primary Intent | Key Conversion / Action | Time Budget |
| --- | --- | --- | --- | --- |
| **Walk-In Local Guest** | Google Maps link, WhatsApp referral, mobile search | Check what sweets are sold, see price units, confirm hours and directions | Tap `Get Directions` or `Call Now` | 30–90 seconds |
| **Celebration / Festive Host** | Mobile or laptop search ahead of Diwali, wedding, puja, or milestone | Compare textures, ingredients, visual elegance across categories | Browse 4–6 detail pages → `Call Now` or `Email Inquiry` | 3–8 minutes |
| **Corporate / Event Gifting Buyer** | Desktop browser during office hours | Assess brand dignity, consistency, allergen clarity, inquiry channel | Click `Email Inquiry` with prefilled subject line | 2–5 minutes |
| **Accessibility-Sensitive / Elder Patron** | Shared link on Android/iOS or tablet | Read clear large sweet names, descriptions, and phone number effortlessly | High-contrast readable text → tap `Call Now` | 1–3 minutes |
| **Design-Conscious Younger Shopper** | Instagram / link share | Judge craft credibility visually before visiting | Scroll through storytelling + micro-interactions → visit/share `/sweets/[slug]` | 1–4 minutes |

### 1.4 Unique Selling Experience ("The Indian Mithai Mahal" Walk-Through)
Instead of stacking identical rectangular bands, the website unfolds like architectural chambers of an Indian haveli:
1. **The Gateway (*Dwar* — Navigation & Cinematic Arch Hero):** Carved pointed Mughal-inspired arch opening onto an opulent brass thali of mithai, framed by fine antique-gold geometry and warm daylight shadows.
2. **The Courtyard (*Aangan* — Brand Introduction):** Calm cream stone band introducing the house ethos with generous whitespace and zero invented lineage claims.
3. **The Treasury (*Bhandar* — Discover Our Mithai):** Sunlit warm-ivory gallery where structured categories, instant search, and Double-Bezel cards organize mithai like jewellery boxes under soft directional light.
4. **The Tasting Room (*Individual Sweet Experience* — `/sweets/[slug]` & Quick-View Modal):** Dedicated deep-dive composition presenting sensory notes (taste, texture), verified ingredients, unit prices, and direct inquiry actions.
5. **The Spice Atelier (*Visual Storytelling*):** Dark royal-maroon atmospheric chapter celebrating classic mithai aromatics (saffron, cardamom, pistachios, almonds, milk reduction — explicitly framed as **the timeless tradition of Indian mithai**, never falsely attributing unverified shop recipes).
6. **The Curated Pavilions (*Special Collections*):** Owner-configurable editorial showcase linking curated groupings (Festive, Traditional Favourites, Dry Fruit, Seasonal) — hidden automatically in strict production mode if no verified collections exist.
7. **The Parlour (*Baithak* — Contact, Location & Ornamental Footer):** Deep burgundy chamber grounded by subtle jaali lattice tracery, verified contact channels, stylized location card + optional click-to-load Maps embed, and dignified closing lockup.

### 1.5 Website Boundaries (Hard Scope Fence)
- **Strictly Included:** Brand showcase, storytelling, search/filterable sweets catalogue, individual product detail pages (`/sweets/[slug]`) + accessible quick-view modal, owner-configurable collections, direct inquiry links (`tel:`, `mailto:`, Google Maps), verified-only WhatsApp slot (disabled/hidden until confirmed), SEO metadata, responsive layouts, accessible motion.
- **Strictly Excluded:** Shopping cart, add-to-bag, checkout, payment gateway (Razorpay/UPI/cards), customer login/auth, user dashboard, order management, backend database/API server, admin CMS panel, fake newsletter popups, fake review stars, fabricated history/awards.

### 1.6 Business Requirements & Honest Data Contract
| ID | Requirement | Verification Gate |
| --- | --- | --- |
| BR-01 | Business name displayed consistently as **Mahalakshmi Sweets** | Confirm exact signage & Devanagari script (`O-01`, `O-02`) |
| BR-02 | Google Maps link seeded from `https://share.google/jZrR5gisZKeMYP6tP` | Owner confirms pin matches actual shop (`O-11`) |
| BR-03 | Zero fabricated prices, products, ingredients, hours, addresses, phone numbers, emails, founding years, or awards | Automated build flag `STRICT_VERIFIED_ONLY=true` fails build if unverified entries slip through |
| BR-04 | Illustrative editorial photography never mislabelled as actual shop inventory | Transparent caption + metadata `mediaOrigin: "illustrative_editorial"` vs `"verified_shop_photo"` |
| BR-05 | No deployment executed until explicitly authorized by the user | Local build + Playwright QA only in this task |

### 1.7 Design Goals (North-Star Rubric)
1. **Unmistakably Custom:** Passes the "remove the logo" test instantly via arched framing, warm ivory-burgundy pacing, delicate jaali linework, and editorial serif poise.
2. **Tactile Restraint:** Luxury reads through *proportion, paper texture, hairline weight, and silence* — never loud saturation, flashing badges, or cluttered borders.
3. **Sensory Appetite:** Warm lighting, natural food textures, crisp `tabular-nums` prices, clear taste & texture language.
4. **Effortless Utility:** Visitors find a sweet, confirm its price/unit, or tap to call within two interactions from anywhere.
5. **Engineering Excellence:** Near-zero client JS for static sections, compositor-only 60fps animations, WCAG 2.2 AA compliance, and `0px` horizontal overflow across all 15+ tested viewports.

---

## CHAPTER 2 — BRAND IDENTITY

### 2.1 Brand Personality Pillars
| Pillar | Expression in Design & Copy | What It Must Never Feel Like |
| --- | --- | --- |
| **Regal Warmth** | Deep burgundy & royal maroon anchored with candlelit gold accents and hospitable copy ("Welcome", "Inquire with our counter") | Cold, aloof fashion-house minimalism or loud bazaar shouting |
| **Craft Authenticity** | Macro texture photography, honest ingredient transparency, refined Devanagari accents (when verified) | Artificial AI fantasy renders, clipart diyas, unverified "100% pure" hype |
| **Architectural Poise** | Pointed Mughal arch frames, balanced negative space, crisp hairline dividers, symmetrical ornament | Crowded wedding-invitation borders or heavy damask wallpapers behind text |
| **Contemporary Clarity** | Clean sans-serif UI, instant filtering, generous touch targets, crisp responsive grids | Cluttered legacy tables, PDF-only menus, sluggish JS animations |

### 2.2 Indian Traditional Inspiration → Modern UI Translations
| Cultural Reference | Architectural Essence | Modern Digital Translation in This Build |
| --- | --- | --- |
| **Rajasthani Havelis & Courtyard Walls** | Warm lime-plaster ivory walls framing shaded deep-red alcoves | Alternating `#FBF5E9` / `#F3E8D4` sunlit surfaces punctuated by `#641B25` / `#3C1019` evening chambers |
| **Mughal Carved Cusped / Pointed Arches (*Mehraab*)** | Graceful vertical silhouette drawing the eye skyward | Custom reusable `<ArchFrame />` component wrapping Hero photography, Story spotlight, and Featured collection tiles |
| **Stone *Jaali* Latticework** | Intricate perforated screen casting quiet geometric shadow | Custom ultra-thin monoline SVG `<JaaliPattern />` used at `0.04–0.08` opacity in section corners, footer backdrop, and hairline dividers |
| **Antique Gold Leaf & Brass *Thali* Rim** | Thin luminous metallic framing that elevates humble clay/stone | `1px` hairline borders in `#C6A15B` / `#E1C68D`, double-bezel concentric frames, subtle divider diamonds |
| **Indian Textile & *Boteh* (Paisley) Motifs** | Rhythmic botanical teardrop grace on Banarasi/Paithani silks | Minimalist single-stroke `<LotusMark />` & `<OrnamentDivider />` SVG motifs used sparingly at chapter breaks |
| **Handcrafted Rigid Mithai Packaging** | Cloth-wrapped box lid resting over a recessed ivory tray | `<DoubleBezelCard />` architecture (outer sand/cream tray + concentric inner ivory plate + soft maroon-tinted shadow) |
| **Rangoli Concentric Symmetry** | Centered auspicious radial geometry welcoming guests | Faint, ultra-slow ambient radial mandala halo behind the footer emblem or empty-state badge (paused off-screen & frozen under reduced motion) |

### 2.3 Reconciled Colour Tokens & Role Discipline
**60-30-10 Allocation Rule:**
- **60% Sunlit Canvas:** Warm Ivory (`#FBF5E9`) & Cream (`#F3E8D4`).
- **30% Velvet Anchor & Ink:** Primary Maroon (`#641B25`), Deep Burgundy (`#3C1019`), Dark Text (`#30231F`), Muted Body (`#5E4A43`).
- **10% Jewels & Foil:** Royal Gold (`#C6A15B`), Light Gold (`#E1C68D`), Peacock Green (`#174C42`), Forest Green (`#17372E`), Accessible Gold Ink (`#805F1E` / `#74551A`).

**Mathematically Verified WCAG 2.2 AA/AAA Pairings (Computed `2026-12-24`):**
| Pairing (Foreground on Background) | Ratio | Grade | Approved Usage |
| --- | ---: | --- | --- |
| `#30231F` Dark Text on `#FFFFFF` White | `15.15:1` | AAA | Selective print/badge cards |
| `#3C1019` Burgundy on `#FBF5E9` Ivory | `15.11:1` | AAA | Display headings, high-emphasis titles |
| `#FBF5E9` Ivory on `#3C1019` Burgundy | `15.11:1` | AAA | Footer, Storytelling dark bands, Mobile nav drawer |
| `#30231F` Dark Text on `#FBF5E9` Ivory | `13.95:1` | AAA | Primary body paragraphs, product copy |
| `#F3E8D4` Cream on `#3C1019` Burgundy | `13.52:1` | AAA | Secondary copy in dark chambers |
| `#30231F` Dark Text on `#F3E8D4` Cream | `12.49:1` | AAA | Card body copy & filter bar |
| `#FFFFFF` White on `#641B25` Maroon | `12.17:1` | AAA | Primary CTA label text |
| `#17372E` Forest Green on `#FBF5E9` Ivory | `11.92:1` | AAA | Verified botanical / veg badge text |
| `#FBF5E9` Ivory on `#17372E` Forest Green | `11.92:1` | AAA | Solid green tag fill |
| `#641B25` Maroon on `#FBF5E9` Ivory | `11.21:1` | AAA | Hero H1 accent words, links, primary button fill |
| `#E1C68D` Light Gold on `#3C1019` Burgundy | `9.89:1` | AAA | Eyebrows, dividers & labels on dark footer/bands |
| `#FFFFFF` White on `#174C42` Peacock Green | `9.77:1` | AAA | Collection/seasonal dark-teal pills |
| `#174C42` Peacock Green on `#FBF5E9` Ivory | `9.00:1` | AAA | Preview/informational accents & focus rings |
| `#5E4A43` Muted Body on `#FBF5E9` Ivory | `7.62:1` | AAA | Captions, metadata, taste/texture notes |
| `#E1C68D` Light Gold on `#641B25` Maroon | `7.34:1` | AAA | Eyebrow accents on maroon storytelling band |
| `#5E4A43` Muted Body on `#F3E8D4` Cream | `6.82:1` | AA | Secondary text on cream cards |
| `#C6A15B` Royal Gold on `#3C1019` Burgundy | `6.76:1` | AA | Footer subheads, icon strokes, active links on dark |
| `#74551A` Antique Gold Ink on `#F3E8D4` Cream | `5.66:1` | AA | Eyebrows/labels on Cream cards |
| `#805F1E` Antique Gold Ink on `#FBF5E9` Ivory | `5.41:1` | AA | Eyebrows/accent text on Ivory background |
| `#C6A15B` Royal Gold on `#641B25` Maroon | `5.01:1` | AA | Borders, icons, subtle labels on Maroon |
| `#C6A15B` Royal Gold on `#FBF5E9` Ivory | `2.24:1` | **FAIL (text)** | **STRICTLY decorative hairlines/frames/ornaments ONLY** |
| `#E1C68D` Light Gold on `#FBF5E9` Ivory | `1.53:1` | **FAIL (text)** | **STRICTLY faint decorative tint/watermark ONLY** |

### 2.4 Typography Strategy (Three Script-Harmonized Families Max)
1. **Editorial Display Serif (`--font-display`):** **`Cormorant Garamond`** (`300`, `400`, `500`, `600`, italic `400`). Conveys bespoke heritage engraving and fine luxury hospitality. Never used below `18px` for paragraphs so delicate hairlines stay sharp on non-Retina displays.
2. **Modern UI & Body Sans (`--font-body`):** **`Plus Jakarta Sans`** (`300`, `400`, `500`, `600`). Warm geometric-humanist sans-serif with clean `tabular-nums` numerals for `₹` pricing and weight units (`250 g`, `500 g`, `1 kg`). Avoids generic `Inter`, `Roboto`, and `Arial`.
3. **Devanagari Accent Serif (`--font-devanagari`):** **`Tiro Devanagari Hindi`** (`400`, `400 italic`) — *selected for occasional, tasteful cultural accent words (e.g., `मिठाई`, `शुद्धता` — ONLY generic cultural terms unless owner confirms the exact Devanagari spelling of the shop name `O-02`!).* Classical metal-type roots harmonize effortlessly with `Cormorant Garamond`. Note: If owner confirms Maharashtra region (`Marathi`), switch subset cleanly to `Tiro Devanagari Marathi` in Phase 4.

### 2.5 Decorative Elements Governance
- **One Motif Language:** Fine monoline (`strokeWidth: 0.9–1.25px`) geometric arches, lotus-bud finials, diamonds, and jaali latticework.
- **Density Ceiling:** Maximum **1** subtle background pattern layer per section at `opacity ≤ 0.07`; never place patterns directly behind body copy or prices.
- **No Emoji Policy:** Zero emojis anywhere in JSX, Astro markup, CSS content, JSON data, or `alt` text. Use custom SVG marks or `@phosphor-icons/react` (`weight="light"`).

### 2.6 Brand Consistency Checklist
- [ ] Every section uses tokens from `global.css` `@theme` — zero arbitrary ad-hoc hex codes in components.
- [ ] Every gold text label on light background uses `#805F1E` / `#74551A`, never raw `#C6A15B`.
- [ ] Every sweet card shows the same aspect ratio (`4:3`), border radius system, and typography hierarchy.
- [ ] Every decorative arch uses `<ArchFrame />` with identical mathematical curve proportions across hero, story, and collection slots.
- [ ] Noticeable contrast cadence alternates light (`#FBF5E9` / `#F3E8D4`) and dark (`#641B25` / `#3C1019`) architectural chambers.

---

## CHAPTER 3 — COMPETITIVE RESEARCH

> **Research Date:** 2026-12-24  
> **Transparency Note:** Observations below distinguish **(a) Verified Public Observations** retrieved via web search during Phases 1 & B from **(b) Strategic Design Recommendations** synthesized for Mahalakshmi Sweets. Direct interactive scroll-frame inspection of every external site was not executed; no competitor assets, logos, copy, or templates are copied.

### 3.1 Desai Bhaishankar (`bhaishankarsweets.com`)
- **URL:** <https://bhaishankarsweets.com/>
- **Verified Public Observations (`2026-12-24`):**
  - Mumbai heritage sweet house (*Desai Bhaishankar Gaurishankar / Desai Bhai*) foregrounding nearly a century of lineage (CP Tank / Kalbadevi, *"Since 1924"*).
  - Organizes distinct mithai pillars including Bengali sweets (Rasgulla, Sandesh, Rajbhog), Kaju Katri variants, Special Kesar Peda, pure-ghee desi mithai (Mohanthal, Mysore Pak), dry fruit sweets, and farsan/namkeen.
  - Bridges traditional sweet-shop warmth with modern frictionless WhatsApp ordering and event/banquet bulk inquiry pathways.
- **Visual & UX Strengths:** Heritage positioning feels deeply rooted and trustworthy; clear festival/event catering framing encourages high-value inquiries.
- **Weaknesses / Gaps to Improve Upon:** Heritage story relies on longevity claims (which Mahalakshmi must *never* invent); classic inquiry-driven sites often lack refined typographic restraint, sensory taste/texture breakdowns, and modern scroll choreography.
- **Recommendation for Mahalakshmi:** Adopt its **inquiry-first hospitality mindset and regional/heritage narrative clarity** — without inventing any founding date, lineage, or unverified WhatsApp number.

### 3.2 Chitale Sweet Home (`chitalesweethome.com`)
- **URL:** <https://www.chitalesweethome.com/>
- **Verified Public Observations (`2026-12-24`):**
  - Heritage Maharashtrian sweet & savoury catalogue ecosystem (*note: carefully distinguish Chitale Sweet Home from Chitale Bandhu Mithaiwale `chitalebandhu.in`, which shares regional roots and classic naming*).
  - Strong sensory storytelling in product descriptions: *Kesari/Dharwad Pedha* (soft melt-in-mouth milk solids), *Besan Ladoo* (roasted gram flour aroma), *Dink Ladoo* (nutty, chewy, warming texture), *Kaju Katli* (precision diamond richness).
- **Visual & UX Strengths:** Clear, appetizing descriptions that explain *texture, aroma, and ingredients* in plain hospitable English instead of robotic SKU codes.
- **Weaknesses / Gaps to Improve Upon:** E-commerce retail framing prioritizes buy-now grids over slow editorial storytelling; descriptions can lean heavily on generic heritage phrasing (*"passed down through generations"*).
- **Recommendation for Mahalakshmi:** Adopt **structured sensory storytelling** (Taste + Texture + Ingredients + Description), keeping copy crisp, concrete, and strictly verified against owner recipes.

### 3.3 Chitale Bandhu Mithaiwale (`chitalebandhu.in`)
- **URL:** <https://www.chitalebandhu.in/>
- **Verified Public Observations (`2026-12-24`):**
  - Modern responsive Shopify-powered storefront with streamlined navigation (`Home, About Us, Products, Store Locator`, regional portals).
  - Prominent authenticity notice warning shoppers to beware counterfeit lookalike websites using the brand name.
  - Clear cross-product taxonomy (*Traditional Burfis & Pedas, Ladoos, Malai Mysore Pak, Namkeens, Exclusive Combos*).
- **Visual & UX Strengths:** Exceptional customer trust signaling (anti-counterfeit notice) and clean responsive grid usability.
- **Weaknesses / Gaps to Improve Upon:** Looks unmistakably like a polished multi-category D2C store rather than an architectural luxury mithai showcase.
- **Recommendation for Mahalakshmi:** Borrow **authenticity clarity** (especially vital because multiple independent shops share the name *"Mahalakshmi Sweets"* across India — verify pin & address unmistakably!) while replacing Shopify retail chrome with bespoke editorial architecture.

### 3.4 Haldiram's (`haldirams.com` / `haldiram.com`)
- **URL:** <https://www.haldirams.com/> *(regional/group portals also operate via <https://www.haldiram.com/>)*
- **Verified Public Observations (`2026-12-24`):**
  - Primary navigation cleanly elevates **Sweets** beside savouries and ready-to-eat lines; sub-categorises sweets by **ingredient base & preparation style** (Milk-Based, Khoya/Syrupy, Dry Fruit/Kaju & Badam, Flour/Lentil Traditional, Seasonal/Contemporary Innovations).
  - Balances rich festive gifting hampers with clean white/neutral product canvases so golden, saffron, and silver hues stay vibrant.
  - Signature bright red (`#FF0000` zone) + yellow/gold festive branding designed for instant mass-FMCG shelf visibility.
- **Visual & UX Strengths:** Intuitive base-ingredient taxonomy that helps shoppers navigate large menus rapidly; clean neutral card backdrops.
- **Weaknesses / Gaps to Improve Upon:** Mass-market red-and-yellow FMCG aesthetic feels industrial and transactional rather than intimate, calm, or artisanal.
- **Recommendation for Mahalakshmi:** Adopt **base-ingredient categorization** (`Milk`, `Dry Fruit`, `Traditional / Flour`, `Bengali / Syrupy`, `Laddu`, `Festive` — subject to owner menu) while rejecting FMCG neon red and promo banners entirely.

### 3.5 Khoya & Co. (Behance Reference) & Khoya Mithai (`khoyamithai.com`)
- **URLs:** <https://www.behance.net/gallery/247574425/Khoya-Co-A-Contemporary-Mithai-Brand-Identity> *(user-supplied reference)* · <https://khoyamithai.com/> *(live luxury boutique reference)*
- **Verified Public Observations (`2026-12-24`):**
  - *Transparency note:* Direct web search on Behance project ID `247574425` did **not** return indexed public page copy during Phase B (Behance galleries often block or skip deep text indexing). Therefore, we record **no invented observations** about that specific Behance link and instead pair the user's stated intent (*"contemporary luxury mithai aesthetics"*) with verified observations of live luxury mithai houses (**Khoya Mithai** <https://khoyamithai.com/>, **Arq Mithai** <https://arqmithai.in/>, and **Anand Sweets** <https://anandsweets.in/>).
  - Live luxury mithai boutiques universally shift away from loud primary red/yellow toward warm creams, terracotta/burgundy jewel tones, restrained gold foil linework, macro texture photography, generous negative space, and serif + wide-tracked sans typography inspired by fine patisserie gifting.
- **Visual & UX Strengths:** Treats every single sweet piece and box as an art object; elevates perceived value effortlessly without loud discount tags.
- **Weaknesses / Gaps to Improve Upon:** Over-minimal luxury boutiques occasionally hide practical price/unit details or force deep cart flows before answering basic customer questions.
- **Recommendation for Mahalakshmi:** Combine **contemporary luxury visual quietness** with **immediate, honest price/unit transparency** directly on cards and dedicated `/sweets/[slug]` views.

### 3.6 Hospitality & Craft Benchmarks (`aman.com`, `tajhotels.com`, `goodearth.in`)
- **Aman (<https://www.aman.com/>):** Spatial silence, warm stone/sand tones, refined serif + understated sans hierarchy, slow documentary scroll rhythm.
- **Taj Hotels (<https://www.tajhotels.com/>):** Demonstrates how Indian regal heritage feels unmistakably modern when gold accents remain slender against warm ivory and deep royal shadows.
- **Good Earth India (<https://goodearth.in/>):** Editorial storytelling blending botanical/craft motifs with saturated jewel tones and airy magazine spacing.

### 3.7 Originality Opportunities Matrix
| Competitor Gap | How Mahalakshmi Sweets ("The Indian Mithai Mahal") Wins |
| --- | --- |
| Cluttered e-commerce cards & discount badges | Pure catalogue clarity with cloth-box Double-Bezel framing and zero cart noise |
| Generic PDF menus that break on mobile | Semantic HTML + dedicated `/sweets/[slug]` pages + instant search/category filtering |
| Flat red/yellow template palettes | Royal burgundy + warm sunlit ivory + calibrated antique gold + restrained peacock/forest jewels |
| Static uninspired layouts | Architectural haveli pacing with Mughal arch masks, jaali dividers, and Silk 60fps scroll choreography |
| Unclear food specs / invented claims | Explicit Taste, Texture, verified Ingredients, Allergens, and strict `OWNER VERIFICATION REQUIRED` honesty |

---

## CHAPTER 4 — DESIGN SYSTEM

### 4.1 CSS Custom Property Architecture (`src/styles/global.css`)
All visual decisions live inside a single Tailwind CSS v4 `@theme` block plus semantic `:root` variables so components remain crisp, portable, and maintainable:

```css
/* Core Brand Palette — The Indian Mithai Mahal */
--color-maroon: #641B25;
--color-burgundy: #3C1019;
--color-burgundy-deep: #290910;
--color-gold: #C6A15B;          /* Decor, borders, dark-bg text ONLY */
--color-gold-light: #E1C68D;    /* Eyebrows on dark, fine lines ONLY */
--color-gold-ink: #805F1E;      /* Accessible gold text on #FBF5E9 (5.41:1) */
--color-gold-ink-cream: #74551A;/* Accessible gold text on #F3E8D4 (5.66:1) */
--color-ivory: #FBF5E9;
--color-cream: #F3E8D4;
--color-sand: #E3D3B7;
--color-peacock: #174C42;
--color-forest: #17372E;
--color-ink: #30231F;
--color-ink-muted: #5E4A43;
--color-white: #FFFFFF;

/* Typography Families */
--font-display: "Cormorant Garamond", Georgia, "Times New Roman", serif;
--font-body: "Plus Jakarta Sans", system-ui, -apple-system, sans-serif;
--font-devanagari: "Tiro Devanagari Hindi", "Noto Serif Devanagari", serif;

/* Radii System (Concentric Double-Bezel Geometry) */
--radius-outer-card: 1.5rem;    /* 24px */
--radius-inner-card: 1.0625rem; /* 17px (24px - 7px bezel padding) */
--radius-photo: 0.75rem;        /* 12px */
--radius-pill: 9999px;
--radius-sheet: 1.75rem;        /* 28px top corners for mobile drawer */

/* Warm Ambient Elevation Shadows (No Pure Black!) */
--shadow-card-rest: 0 10px 30px -18px rgba(60, 16, 25, 0.14);
--shadow-card-hover: 0 22px 48px -20px rgba(60, 16, 25, 0.24);
--shadow-nav-pill: 0 12px 36px -14px rgba(41, 9, 16, 0.22);
--shadow-modal: 0 32px 80px -24px rgba(24, 5, 9, 0.52);

/* Systemic Z-Index Layers (No Arbitrary z-[9999]) */
--z-base: 0;
--z-grain: 10;                  /* fixed pointer-events-none subtle texture */
--z-sticky: 20;                 /* sticky catalogue filter bar */
--z-nav: 30;                    /* floating pill header */
--z-mobile-menu: 40;            /* full-screen mobile overlay */
--z-modal: 50;                  /* product detail quick-view modal/sheet */
--z-skip-link: 60;              /* keyboard skip link when focused */
```

### 4.2 Typography Token Hierarchy
| Style Token | Fluid Font Size | Weight | Line Height | Tracking | Case | Primary Color |
| --- | --- | --- | --- | --- | --- | --- |
| `hero-display` | `clamp(2.65rem, 6.2vw, 5.25rem)` | `400` | `1.04` | `-0.025em` | Title | `#3C1019` |
| `section-h2` | `clamp(2.05rem, 4.2vw, 3.45rem)` | `400`–`500` | `1.12` | `-0.02em` | Title | `#3C1019` / `#FBF5E9` |
| `card-h3` | `clamp(1.375rem, 1.8vw, 1.68rem)` | `600` | `1.2` | `-0.01em` | Title | `#3C1019` |
| `product-detail-h1` | `clamp(2.25rem, 4.5vw, 3.75rem)` | `500` | `1.1` | `-0.02em` | Title | `#3C1019` |
| `editorial-lead` | `clamp(1.0625rem, 1.35vw, 1.25rem)` | `400` | `1.65` | `0` | Sentence | `#5E4A43` / `#F3E8D4` |
| `body-base` | `1rem` (`16px` hard floor) | `400` | `1.68` | `0` | Sentence | `#30231F` |
| `price-display` | `clamp(1.05rem, 1.2vw, 1.2rem)` | `600` | `1.2` | `0` (`tabular-nums`) | INR | `#641B25` |
| `nav-link` | `0.8125rem` (`13px`) | `500` | `1.1` | `+0.12em` | Upper | `#30231F` / `#FBF5E9` |
| `eyebrow-kicker` | `0.75rem` (`12px` hard floor) | `600` | `1.2` | `+0.18em` | Upper | `#805F1E` (light) / `#E1C68D` (dark) |
| `devanagari-accent` | `clamp(0.95rem, 1.2vw, 1.15rem)` | `400` | `1.45` | **`0`** (strictly zero!) | Script | `#805F1E` / `#E1C68D` |

### 4.3 Spacing Scale & Section Rhythm
- **Base Micro Unit:** `4px` (`0.25rem`) for tight icon/label alignment, `8px` (`0.5rem`) minimum gap between interactive touch targets.
- **Card Internal Padding:** Outer bezel `7px`, inner card body `18px–22px` (`p-4.5`–`p-5.5`).
- **Editorial Section Vertical Rhythm:**
  - Mobile (`< 640px`): `py-16` (`64px`) — crisp vertical pace, no endless thumb scrolling.
  - Tablet (`640–1023px`): `py-20` (`80px`).
  - Desktop (`1024px+`): `py-24 lg:py-32` (`96px–128px`).
- **Max Container Widths:**
  - Wide visual bands/catalogue: `max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12`.
  - Editorial reading column: `max-w-[65ch]`.
  - Product detail page wrapper: `max-w-[1220px] mx-auto`.

### 4.4 Border, Frame & Texture Treatments
- **Hairline Borders:** `1px solid rgba(198, 161, 91, 0.34)` (subtle gold whisper on dark or light surfaces — never thick gaudy yellow borders!).
- **Warm Neutral Divider:** `1px solid #E3D3B7` on Ivory/Cream sections.
- **Double-Bezel Frame:** Outer shell `bg-[#EFE4D0]/75 ring-1 ring-[#C6A15B]/25 p-[7px] rounded-[24px]` wrapping inner plate `bg-[#FBF5E9] ring-1 ring-white/70 rounded-[17px] shadow-[inset_0_1px_0_rgba(255,255,255,0.85)]`.
- **Cotton Paper Grain Overlay:** Tiny SVG `feTurbulence` data-URI rendered on a **single `fixed inset-0 pointer-events-none`** layer at `opacity: 0.028` (`mix-blend-multiply` — never attached to scrolling cards!).

### 4.5 Image Aspect Ratios
| Surface | Aspect Ratio | Minimum Source Resolution | Crop Mode |
| --- | --- | --- | --- |
| Hero Mughal Arch Portrait | `4:5` | `1200 × 1500`+ (`astro:assets` optimized) | `object-cover object-center` inside `<ArchFrame />` |
| Catalogue Card Thumbnail | `4:3` | `1200 × 900`+ | `object-cover` with `15–18%` art-directed plate margin |
| Visual Storytelling Feature | `4:3` | `1200 × 900`+ | `object-cover` inside subtle gold-rimmed frame |
| Product Detail Primary Plate | `4:3` (desktop/mobile consistent) | `1400 × 1050`+ | `object-cover` inside Double-Bezel gallery frame |
| Collection Pavilion Tile | `4:3` (horizontal) or `4:5` (featured) | `1200 × 900` / `1080 × 1350` | `object-cover` with dark burgundy bottom gradient scrim |

### 4.6 Reusable Ornamental & UI Component Inventory
1. `<ArchFrame />` — Pointed Mughal/Rajasthani arch SVG clip-path & double hairline gold border frame with responsive aspect ratio and zero clipping of child content.
2. `<OrnamentDivider />` — Centered fine-line gold diamond + symmetric lotus-scroll hairlines (accepts `tone="light" | "dark"`).
3. `<JaaliBackdrop />` — Ultra-light geometric jaali lattice SVG watermark (`aria-hidden="true"`) anchored subtly to dark chamber edges (`opacity ≤ 0.06`).
4. `<LotusMark />` — Compact monoline geometric emblem (used for wordmark companion, empty states, section finials).
5. `<SectionEyebrow />` — Tracked uppercase kicker flanked by subtle gold rule + optional Devanagari accent word.
6. `<ActionPill />` — Primary (`maroon` solid + nested trailing circular icon — **Button-in-Button**), Secondary (`outline-maroon`), Light (`ivory` solid for dark chambers), and Ghost (`underline-gold`).
7. `<DoubleBezelCard />` — Signature Indian rigid-box container wrapping product cards, location card, and storytelling highlights.
8. `<VerificationBadge />` — Tasteful peacock-green or deep-gold-ink status pill indicating `"Preview · Pending Owner Verification"` when `verificationStatus !== "verified"`.

### 4.7 Component Interactive State Matrix
| Component | Default | Hover (fine pointer) | Focus-Visible | Active / Press | Disabled / Unverified |
| --- | --- | --- | --- | --- | --- |
| Primary `<ActionPill />` | `#641B25` fill, `#FFFFFF` text | `#3C1019` fill, inner icon circle shifts `(+2px, -1px) scale(1.06)` | `2px solid #174C42`, `3px` offset | `scale(0.98)` (`120ms`) | `opacity: 0.58`, `cursor-not-allowed`, descriptive aria text |
| Catalogue Card | Double-bezel resting shadow | Subtle lift `y: -4px`, image `scale(1.045)`, gold border tint brightens, maroon ambient shadow | High-contrast ring on card CTA link/button | Subtle `scale(0.99)` tap | Clearly styled preview pill (`OWNER VERIFICATION REQUIRED`) |
| Category Filter Tab | Cream surface / transparent, `#5E4A43` text | `#3C1019` text shift | `2px solid #174C42` ring | Immediate state swap + Motion `layoutId` active maroon pill | N/A |
| Search Input | Cream recessed input, hairline sand border | Slightly deeper gold border | `2px solid #174C42`, clear `×` button accessible | Caret in `#641B25` | Disabled gracefully if 0 products published |
| Nav Link | Transparent, subtle opacity | Gold underline grows `scaleX(0 → 1)` from center | `2px solid` ring (gold on dark, peacock on light) | Active indicator dot/underline | N/A |

---

## CHAPTER 5 — COMPLETE INFORMATION ARCHITECTURE

### 5.1 Sitemap & URL Conventions
Clean, lowercase, hyphenated, SEO-ready static URLs generated by Astro:

```text
/                                   Homepage — "The Indian Mithai Mahal" (all 9 architectural sections)
/sweets/                            Dedicated full-catalogue landing view (optional clean redirect/mirror to /#mithai or dedicated browsable view)
/sweets/[slug]/                     Dedicated SEO-friendly Individual Product Detail page (statically generated for every catalogued sweet!)
/robots.txt                         Crawler rules (allows indexing; preview mode sets noindex meta)
/sitemap-index.xml                  Auto-generated by @astrojs/sitemap
/site.webmanifest                   Web manifest with #641B25 theme colour
```

**Why BOTH Dedicated `/sweets/[slug]/` Routes AND Quick-View Modal?**
- **Dedicated `/sweets/[slug]/` pages** satisfy Section 5 (*"Prefer a dedicated URL where appropriate for SEO and sharing"*), allowing WhatsApp link previews, clean browser back-button history, direct bookmarking, and dedicated `<title>` + Open Graph metadata per sweet!
- **Accessible Quick-View Modal / Bottom Sheet** right from the homepage grid lets fast mobile & desktop scanners compare 3–4 sweets rapidly *without* losing their search query or active category filter scroll position — and includes a direct `"Open Full Sweet Page →"` link to `/sweets/[slug]/`!
- Best of both worlds with zero duplicate data (both render from the exact same `SweetProduct` record and shared `<ProductDetailBody />` component).

### 5.2 Navigation Architecture
- **Header Links (5 concise destinations — fits effortlessly at `1024px+` with zero wrap collision):**
  1. `Heritage` (`/#introduction`)
  2. `Our Mithai` (`/#mithai`)
  3. `Craft` (`/#story`)
  4. `Collections` (`/#collections`)
  5. `Contact` (`/#contact`) — styled as the compact right-side primary action pill on desktop!
- **Active-Section Spy:** Lightweight `IntersectionObserver` watching `#top`, `#introduction`, `#mithai`, `#story`, `#collections`, `#contact` highlights the current link smoothly (no `window.scroll` polling!).
- **Transparent-to-Solid Scroll Transition:** At top over the sunlit Hero, header blends cleanly into the warm ivory canvas (`bg-transparent`); once scrolled past `48px`, transitions smoothly (`280ms`) into a crisp frosted floating/pinned surface (`bg-[#FBF5E9]/92 backdrop-blur-md border-b border-[#C6A15B]/25` with subtle warm shadow).
- **Mobile Navigation Drawer (`< 1024px`):** Single compact header row (Brand Mark + Wordmark left, `44×44` menu toggle right). Opening expands a full-viewport (`100dvh`) `#3C1019` burgundy chamber with faint jaali corner accent, generous serif links (`clamp(2rem, 8vw, 2.75rem)`), staggered rise animation, bottom contact status summary, and verified `Get Directions` action.

### 5.3 Homepage Section Sequence (9 Architectural Chambers)
1. **SECTION 1 — Premium Navigation** (`<SiteHeader />`)
2. **SECTION 2 — Cinematic Arch Hero** (`#top` — `<HeroSection />`)
3. **SECTION 3 — Brand Introduction** (`#introduction` — `<BrandIntroSection />`)
4. **SECTION 4 — Discover Our Mithai** (`#mithai` — `<CatalogueIsland />`: search, category filter, Clear Filters, preview cards, empty state)
5. **SECTION 5 — Individual Product Experience** (Quick-View `<ProductQuickView />` modal/bottom sheet **+** dedicated `/sweets/[slug]/` route!)
6. **SECTION 6 — Visual Storytelling: The Language of Mithai** (`#story` — `<VisualStorySection />`: rich dark burgundy editorial band celebrating classic Indian mithai aromatics with honest non-claim framing)
7. **SECTION 7 — Special Collections** (`#collections` — `<CollectionsSection />`: owner-configurable asymmetric showcase; cleanly marks preview collections as pending confirmation)
8. **SECTION 8 — Contact & Store Location** (`#contact` — `<ContactSection />`: verified status display, Google Maps directions link, click-to-load embed option, `Call Now` / `Email Inquiry` / WhatsApp conditional gate)
9. **SECTION 9 — Premium Ornamental Footer** (`<SiteFooter />`: burgundy chamber, jaali backdrop, logo lockup, concise summary, links, contact info, Maps link, copyright, honest preview disclosure)

### 5.4 Canonical URL & Query String Rules
- Lowercase, trailing-slash consistent (`trailingSlash: 'ignore'` or clean `'always'` standardized in `astro.config.mjs`).
- Dynamic product URLs strictly use immutable kebab-case `slug` (e.g., `/sweets/kaju-katli-preview/`).
- No tracking junk or fake cart query parameters (`?cart=`, `?checkout=`).

---

## CHAPTER 6 — SECTION-BY-SECTION DESIGN SPECIFICATION

### Section 1: Premium Navigation (`<SiteHeader />`)
- **Purpose:** Instant brand orientation, graceful jump links, quick access to contact.
- **Desktop Layout (`≥ 1024px`):** Single horizontal bar `max-w-[1380px]`, height `~72px` (`min-h-[68px]`), left logo+wordmark lockup, center 4 links spaced evenly (`gap-7 xl:gap-9`), right compact maroon `Contact` pill (`min-h-[42px] px-5`). Subtle thin gold scroll-progress hairline (`2px` tall, `scaleX` driven by scroll progress) tucked along its bottom border once scrolled.
- **Tablet Layout (`768–1023px`):** Brand lockup left + compact `Explore` pill or clean icon menu toggle right (`44×44` min) so zero links collide at `768px` or `820px`.
- **Mobile Layout (`320–767px`):** Compact `60px` height bar, logo mark + `"Mahalakshmi Sweets"` (never overflows `320px` — font scales cleanly to `0.95rem`), right `44×44` animated 2-line-to-X toggle button. Drawer slides/fades over `100dvh` in `#3C1019`.
- **Typography & Colour:** Wordmark in `Cormorant Garamond 600`; nav links in `Plus Jakarta Sans 500 13px uppercase +0.12em`; transparent → `#FBF5E9/92` with `1px` gold hairline.
- **Animations & Accessibility:** Transparent-to-solid transition (`280ms --ease-silk-out`); animated gold hover underline (`scaleX`); active link dot/bar; focus trap inside mobile drawer + `Escape` close + focus return to toggle; `aria-expanded`, `aria-controls`.
- **Loading State:** Instant static SSR HTML; zero layout jump (`fixed top-0 inset-x-0`).

### Section 2: Cinematic Hero (`#top` — `<HeroSection />`)
- **Purpose:** Deliver an unforgettable first breath — *"I am entering an Indian mithai mahal."*
- **Desktop Layout (`≥ 1024px`):** Asymmetric editorial split (`12-col`: `6.5` cols left copy / `5.5` cols right oversized `<ArchFrame />` portrait hero photo). Minimum height `min-h-[min(100dvh,940px)]` with top clearance for floating nav, ensuring H1 + short intro + **both CTAs** + arched mithai photograph fit majestically above the fold at `1366×768` and `1280×720`! Bottom subtle scroll cue (`↓ Discover the Collection`).
- **Tablet Layout (`768–1023px`):** Balanced 2-col (`6/6`) at `768–1023px` with slightly tighter H1 scale so arch portrait stays dignified and complete.
- **Mobile Layout (`320–767px` — Separately Art-Directed!):** Centered-upper-eyebrow & H1 with tight graceful composition above a jewel-sized `<ArchFrame />` portrait (`max-w-[300px]` on `360px`, `max-w-[330px]` on `390–430px`), followed directly by **two tactile thumb-friendly CTA buttons** (full-width stacked on `≤430px`, side-by-side on `≥480px`) and crisp caption noting illustrative editorial photography!
- **Typography & Colour:** Eyebrow `"MAHALAKSHMI SWEETS · मिठाई"` (`#805F1E`, subtle gold hairline flanks); Editorial H1 *"The Art of Traditional Indian Mithai"* (`Cormorant Garamond 400`, italic accent *"Traditional"* in `#641B25`); concise 1–2 sentence hospitality intro (`#5E4A43`, `max-w-[46ch]`). Canvas `#FBF5E9` with ultra-faint radial warm glow and corner jaali silhouette (`opacity: 0.045`).
- **Images & Decorative Details:** Bespoke 4:5 editorial mithai thali hero photo inside custom SVG Mughal pointed arch with double gold hairline border (`#C6A15B`). Delicate vertical framing linework on desktop edges only (hidden below `1024px` so mobile stays uncluttered).
- **Interactions & Animations:** Staggered hero arrival (`< 1s` total): arched photo settles (`scale: 1.045 → 1`), H1 rises line-by-line (extra bottom padding protects descenders), intro + CTAs fade up (`200ms`/`320ms`); subtle hairline scroll parallax (`0.18x`) on decorative arch halo on desktop **only** (disabled `<768px`). Hero `<img>` uses `loading="eager" fetchpriority="high"` so LCP stays blazing fast!
- **Accessibility:** Single `<h1>`, clear `alt` description identifying illustrative assorted mithai platter, contrast ≥ `11:1` on primary headline, buttons ≥ `48px` height.

### Section 3: Brand Introduction (`#introduction` — `<BrandIntroSection />`)
- **Purpose:** Ground the experience in quiet hospitality, authenticity, and transparency without inventing a single historical fact.
- **Desktop Layout (`≥ 1024px`):** Cream chamber (`#F3E8D4`), subtle top `<OrnamentDivider />`, `12-col` asymmetric composition: `5` cols tall/landscape craft still-life photo framed with double hairline gold inset border + `7` cols editorial narrative block + 3 quiet minimalist horizontal-divided house principles (*Transparent Details · Thoughtful Presentation · Direct Shop Inquiry* — strictly grounded in the **catalogue platform's verified virtues**, zero fake "Since 1920" or "Purest Ghee" claims!).
- **Tablet & Mobile Layout:** Clean vertical stack (eyebrow → heading → editorial copy → framed still-life photo → stacked hairline principles with generous breathing room).
- **Typography & Colour:** `#3C1019` H2, `#30231F` lead copy, `#74551A` eyebrow on `#F3E8D4`. Includes an understated hairline callout box (`#FBF5E9` surface, `#174C42` left rule) clearly indicating that Mahalakshmi Sweets' own authentic story, founding details, and history will be published here once confirmed by the owner (`OWNER VERIFICATION REQUIRED`).
- **Animations & Accessibility:** One-shot `whileInView` reveal (`y: 18 → 0`, `once: true`); image reveal settles softly. Semantic `<section aria-labelledby="intro-heading">`.

### Section 4: Discover Our Mithai (`#mithai` — `<CatalogueIsland />`)
- **Purpose:** Hero utility engine — browse, search, filter, compare, and open every sweet effortlessly.
- **Desktop Layout (`≥ 1024px`):** Sunlit `#FBF5E9` chamber. Editorial header row (`Explore the Collection` left + live item count & honest preview legend right). Clean control strip: Search input (`Search by sweet name or note…`, max `360px`) + Category Filter pills with smooth sliding `layoutId` active maroon background + `Clear Filters` button whenever search/category is active. Below: responsive **`3`-column grid (`1024–1535px`) / `3`- or `4`-column balanced grid (`≥1600px`)** of `<DoubleBezelCard />` mithai tiles (`gap-7 xl:gap-8`).
- **Tablet Layout (`768–1023px`):** Full-width search bar above wrapped category rail; **`2`-column grid (`gap-6`)**.
- **Mobile Layout (`320–767px`):** Full-width search bar (`min-h-[48px]`) → **horizontally scrollable category chip rail** with right-edge subtle ivory fade hint and `scroll-snap-type: x proximity` (never blows out `document.scrollWidth`!) → crisp **`1`-column Double-Bezel cards** (`gap-6`) so every sweet photo, name, description, price status, and action reads luxuriously at thumb width!
- **Card Anatomy (`DoubleBezelCard`):**
  1. `4:3` photograph with top-left subtle translucent badge (`Preview · Verify` when unverified; verified availability label when verified).
  2. Category eyebrow (`#805F1E` uppercase `12px`) + Sweet Name (`Cormorant Garamond 600 #3C1019`).
  3. 2-line concise description (`#5E4A43`, `line-clamp-2`).
  4. Compact Taste / Texture pill pair (hairline sand borders, crisp text — no emojis).
  5. Bottom hairline row: Reference Price & Unit (`tabular-nums`, or `"Price Pending Verification"` when `amount: null`) + `Quick View` button + discreet full-page link icon/action to `/sweets/[slug]/`.
- **Empty & Error States:** Zero matches renders a graceful `<LotusMark />` cream panel with `"No sweets matched your search or category."` + prominent `Clear All Filters` pill button. Strict production mode (`PUBLIC_SHOW_PREVIEW_CATALOGUE=false`) with zero verified items renders an elegant *"Our Official Menu Is Being Finalised"* hospitality card linking directly to `#contact` / Google Maps!
- **Animations & Accessibility:** `AnimatePresence` smooth card grid transition; `layoutId` active category pill glide; card hover lift & `scale(1.045)` image zoom strictly wrapped in `@media (hover: hover) and (pointer: fine)`; polite `aria-live="polite"` announcing result counts (`"Showing 6 preview archetypes in All"`).

### Section 5: Individual Product Experience (`/sweets/[slug]/` + `<ProductQuickView />`)
- **Purpose:** Transform each sweet from a thumbnail into an intimate tasting-card moment.
- **Dedicated Route (`/sweets/[slug]/`):**
  - Clean breadcrumb (`Home / Our Mithai / <Sweet Name>`) + `← Back to Collection` link.
  - Asymmetric 2-col desktop composition (`6` cols large Double-Bezel gallery plate / `6` cols tasting dossier):
    - Honest status eyebrow + Category label + Sweet H1 (`Cormorant Garamond 500`).
    - Full narrative description (clearly labelled illustrative if unverified).
    - **Taste & Texture Dossier:** 2-column hairline-divided sensory grid (*Taste Profile*, *Texture*, *Sweetness*, *Serving Feel*).
    - **Ingredients & Dietary Panel:** Lists verified ingredients only; if `verified: false`, displays transparent `"Ingredients pending confirmation by Mahalakshmi Sweets"` notice (never guesses!).
    - **Reference Prices & Available Quantities:** Clean hairline table / selectable display pills (updates displayed reference rate smoothly for **display only** — zero cart/checkout language!) showing unit (`Per Piece`, `250 g`, `500 g`, `1 kg`). If `amount: null`, displays `"Price pending owner verification"`.
    - **Direct Inquiry Block:** Primary `Inquire About This Sweet` actions (`#contact` or verified `tel:`/`mailto:` prefilled with sweet name).
  - Below dossier: **Related Preview / Category Sweets** row (2–3 horizontal cards inviting continued exploration).
- **Quick-View Modal (`≥ 768px`) / Bottom Sheet (`< 768px`):**
  - Triggered from any card's `Quick View` button without losing scroll/filter position.
  - Desktop: Centered `max-w-[920px]` Double-Bezel dialog (`max-h-[88dvh]`), left photo + right independently scrollable dossier.
  - Mobile: Slide-up bottom sheet (`rounded-t-[28px]`, `max-h-[92dvh]`), sticky top close bar (`44×44` explicit `×` button) + scrollable body + sticky bottom action bar (`Full Sweet Page` + `Inquire`) with `safe-area-inset-bottom`.
- **Accessibility:** `role="dialog"`, `aria-modal="true"`, focus moves inside on open, `Escape` closes, background scroll locked, focus restores to triggering card button on close.

### Section 6: Visual Storytelling (`#story` — `<VisualStorySection />`)
- **Purpose:** Emotional dark-chamber interlude — `"The Art of Indian Mithai"` — evoking aroma, craft, and warmth between the Catalogue and Collections.
- **Desktop Layout (`≥ 1024px`):** Full-bleed **Deep Burgundy `#3C1019`** chamber framed with ultra-faint `<JaaliBackdrop />` along vertical edges. Asymmetric editorial showcase: `6` cols large warm macro still life (saffron, cardamom, pistachios, almonds, brass katori of ghee) + `6` cols poetic typography exploring **classic elements of traditional Indian mithai making** (*Saffron & Warmth*, *Green Cardamom Aroma*, *Roasted Dry Fruits*, *Slow-Reduced Milk Craft*), with an explicit understated editorial footnote clarifying these celebrate **Indian mithai tradition broadly**, not unverified ingredient claims about Mahalakshmi Sweets' specific recipes!
- **Mobile Layout (`320–767px`):** Stacked full-bleed burgundy chamber: macro photo (`aspect-[4/3]` full-bleed rounded inset) → eyebrow → H2 → clean hairline-separated ingredient story rows.
- **Typography & Colour:** `#E1C68D` Light Gold eyebrows (`9.89:1` AAA), `#FBF5E9` Ivory heading (`15.11:1` AAA), `#F3E8D4` body copy (`13.52:1` AAA), delicate `#C6A15B/30` hairline rules.
- **Animations:** Gentle `0.15x` vertical image parallax within clipped container on desktop only; crisp `whileInView` fade-up on ingredient notes.

### Section 7: Special Collections (`#collections` — `<CollectionsSection />`)
- **Purpose:** Owner-configurable editorial showcase grouping curated themes (`Festive Collection`, `Traditional Favourites`, `Dry Fruit Sweets`, `Seasonal Specialities`).
- **Desktop Layout (`≥ 1024px`):** Cream `#F3E8D4` chamber with clean asymmetric **2×2 Editorial Pavilion Grid** (varied height feel via top offset on wide screens OR crisp `2`-col alternating feature cards with arched top corners). Clicking a collection smoothly scrolls to `#mithai` and activates the matching filter!
- **Honesty Safeguard:** Driven by a configurable `collections.json` array (`verificationStatus`). In preview mode (`PUBLIC_SHOW_PREVIEW_CATALOGUE=true`), displays clearly flagged illustrative collections marked `"Collection Pending Owner Confirmation"`. In strict production mode (`false`), renders **only** collections containing ≥1 verified product (or hides the entire section cleanly!).
- **Mobile Layout:** Single-column stacked horizontal-accent cards (`gap-5`) with clear tap targets (`≥48px` CTA link) — zero clipped imagery.

### Section 8: Contact & Store Location (`#contact` — `<ContactSection />`)
- **Purpose:** Convert discovery directly into a phone call, email inquiry, or store visit.
- **Desktop Layout (`≥ 1024px`):** Warm Ivory `#FBF5E9` band transitioning gracefully into the dark Footer. `12-col` split:
  - **Left (`6` cols):** Eyebrow `"VISIT & INQUIRE"`, H2, structured contact dossier inside clean hairline rows: Telephone (`OWNER VERIFICATION REQUIRED`), Email/Gmail (`OWNER VERIFICATION REQUIRED`), Physical Address (`OWNER VERIFICATION REQUIRED`), Operating Hours (`OWNER VERIFICATION REQUIRED`), WhatsApp row (*rendered only if verified*). Direct CTA row: `Call Now`, `Email Inquiry`, `Copy Details` (disabled visually & semantically with helpful message when contact details remain unverified; live `tel:`/`mailto:` the instant real values are entered!).
  - **Right (`6` cols):** Signature **Deep Burgundy `<DoubleBezelCard />` Location Pavilion** showcasing verified shop name, provided Google Maps pin link (`https://share.google/jZrR5gisZKeMYP6tP`), prominent Light Gold `Get Directions` button (`target="_blank" rel="noopener noreferrer"`), and an **optional click-to-load interactive map** launcher (zero upfront third-party iframe weight!).
- **Mobile Layout:** Stacked vertical flow with **48px+ full-width tap buttons** (`Get Directions`, `Call Now`, `Email Inquiry`) and thumb-comfortable spacing.

### Section 9: Premium Ornamental Footer (`<SiteFooter />`)
- **Purpose:** Dignified closing threshold matching the haveli gateway.
- **Layout:** Full-bleed **Deep Burgundy `#3C1019`** chamber anchored by top gold ornamental hairline divider (`<OrnamentDivider tone="dark" />`) and ultra-faint edge `<JaaliBackdrop />`.
  - **Column 1 (Brand):** `<LotusMark />` + `Mahalakshmi Sweets` display wordmark + concise neutral 2-sentence catalogue description (no invented claims).
  - **Column 2 (Explore):** `Heritage`, `Our Mithai`, `The Craft`, `Collections`, `Contact`.
  - **Column 3 (Visit & Inquire):** Verified contact status rows + direct `Google Maps Directions` link.
- **Sub-Footer Strip:** Hairline `#C6A15B/25` border, `© 2026 Mahalakshmi Sweets. All rights reserved.` + understated transparency note (`"Catalogue preview — details & pricing subject to owner verification."` while preview mode is active) + `Back to top ↑` smooth anchor link.

---

## CHAPTER 7 — PRODUCT EXPERIENCE

### 7.1 Typed Product Data Model (`src/shared/schemas/catalogue.ts`)
Built strictly on top of [`04_MENU_CONTENT_MODEL.md`](04_MENU_CONTENT_MODEL.md), extended minimally to support dedicated `/sweets/[slug]/` routes, related items, and preview-mode transparency:
- `id`: Stable string (`MS-001` format, preview IDs prefixed `MS-PREV-001`).
- `slug`: Unique kebab-case URL slug (`kaju-katli-style` in preview; authentic sweet slug once verified).
- `name`: Display name (`string`) + `nameDevanagari` (`string | null`).
- `categoryId`: Foreign key to `categories.json`.
- `collectionIds`: `string[]` (powers owner-configurable Section 7 collections).
- `shortDescription` (`60–120` chars) & `fullDescription` (`160–420` chars).
- `tasteProfile`: `{ summary, tags[], sweetnessLevel: "mild" | "balanced" | "rich" | null }`.
- `texture`: `{ primary, tags[], description | null }`.
- `ingredients`: `{ main: string[], verified: boolean, note: string | null }`.
- `dietaryAndAllergens`: `{ isVegetarian, containsNuts, containsDairy, containsGluten, containsSugarFreeOption }` (strictly `boolean | null` — **unknown is always `null`!**) + `allergenNote`.
- `media`: `{ primary: ImageEntry, gallery: ImageEntry[], mediaOrigin: "verified_shop_photo" | "illustrative_editorial" | "placeholder" }`.
- `pricing`: `{ currency: "INR", displayNote, variants: [{ unitLabel, amount: number | null, isDefaultDisplay: boolean, notes }] }`.
- `availability`: `{ status: "available" | "seasonal" | "made_to_order" | "limited" | "temporarily_unavailable" | "unverified", seasonOrLeadTime }`.
- `specialInfo`: `{ isSignatureHighlight, isFestiveSpecial, shelfLife, storageAdvice, servingSuggestion, advanceOrderNote }`.
- `verificationStatus`: `"verified" | "owner_verification_required" | "draft_hidden"`.
- `lastVerifiedAt`: ISO date string or `null`.

### 7.2 Category Taxonomy & Dynamic Filtering
Initial preview categories (clearly labelled unconfirmed illustrative archetypes):
1. `milk-sweets` — Milk Sweets
2. `dry-fruit-sweets` — Dry Fruit Sweets
3. `traditional-mithai` — Traditional Mithai
4. `bengali-sweets` — Bengali Sweets
5. `laddu-collection` — Laddu Collection
6. `festive-specialities` — Festive Specialities

Filter rules:
- `"all"` always shows every eligible active product.
- Any category with `0` active products under current mode is hidden cleanly (never dead empty tabs!).
- Search performs case-insensitive token matching across `name`, `shortDescription`, `tasteProfile.tags`, `texture.primary`, and verified `ingredients.main` only.

### 7.3 Price Formatting & Quantity Display Selector (Display Only — Not a Cart!)
- Helper `formatPriceINR(amount: number | null)`:
  - When `typeof amount === "number"`: formats via `new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(amount)` (e.g., `₹850`).
  - When `amount === null`: returns `"Price pending verification"` (preview) or `"Price on inquiry"` (when owner marks seasonal variable pricing verified).
- Inside Product Detail (`Quick View` & `/sweets/[slug]/`), interactive **Display Quantity Pills** (`250 g`, `500 g`, `1 kg`, `Per Piece` etc.) let visitors inspect the corresponding **reference price** per unit with a clear caption: *"Reference rate for display — call or visit the shop to confirm."* **Zero** add-to-cart buttons, quantity incrementers, or totals calculation!

### 7.4 Related Sweets & Smooth Return Path
- At the bottom of `/sweets/[slug]/`, compute up to **3 related items** (same category first, falling back to other active items sorted deterministically by `sortOrder`, excluding the current product).
- Provide prominent `← Back to All Sweets` link pointing cleanly to `/#mithai`.

### 7.5 Direct Inquiry Integration From Any Product
- When phone/email are verified in `business.json`:
  - `Call to Inquire`: `tel:+91XXXXXXXXXX`.
  - `Email About This Sweet`: `mailto:<verifiedEmail>?subject=Inquiry%3A%20<Sweet%20Name>%20-%20Mahalakshmi%20Sweets`.
- While contact info remains `OWNER VERIFICATION REQUIRED`: buttons render honestly as calm informative states guiding visitors to the Contact / Google Maps section rather than broken `tel:`/`mailto:` links!

---

## CHAPTER 8 — ANIMATION ARCHITECTURE

### 8.1 Core Motion Principles (`Silk` Personality)
- **Physical Metaphor:** Opening a velvet-lined wooden mithai box — calm, weighted, unhurried, tactile.
- **No Simultaneous Chaos:** Maximum 1 hero focal sequence on load, 1 staggered reveal wave per viewport fold, 1 ambient decorative rotation (desktop only, off-screen paused).
- **Single Animation Engine Rule:** Use **Motion (`motion` package — `motion/react`)** exclusively for React interactive choreography (`layoutId`, `AnimatePresence`, spring settles, modal/sheet exits) combined with native CSS transitions for simple hover/focus/header shifts. **Do NOT install GSAP** in this build so zero conflicting animation systems coexist in the DOM!

### 8.2 Timing & Easing Curve Sheet
| Constant | Value | Application |
| --- | --- | --- |
| `EASE_SILK_OUT` | `[0.23, 1, 0.32, 1]` | Entrances, image zooms, modal reveals, section fades |
| `EASE_DRAWER` | `[0.32, 0.72, 0, 1]` | Mobile nav drawer, bottom sheet slide-up/down |
| `EASE_SILK_INOUT` | `[0.77, 0, 0.175, 1]` | Shared `layoutId` active category pill glide |
| `SPRING_TACTILE` | `{ type: "spring", stiffness: 320, damping: 32, mass: 0.9 }` | Critically damped non-bouncy pill/button settle |
| Micro interactions | `120–240ms` | Button press (`scale(0.98)`), arrow glide, hover border tint |
| UI transitions | `260–340ms` | Header mode shift, category change, search clear, mobile drawer |
| Modal / Sheet | `300–400ms` enter / `220–260ms` exit | Quick-View open/close |
| Editorial Hero / Scroll | `650–900ms` | One-time hero entrance, scroll-triggered chamber reveals |

### 8.3 Animation Map Across Site Events
1. **Hero Sequence:** Arch photo settles `scale(1.045→1)` + delicate opacity fade (`850ms`); H1 lines rise `translateY(22px→0)` staggered `90ms`; intro & CTAs rise `220ms`/`320ms`.
2. **Header Scroll State:** Pure CSS class transition driven by lightweight `IntersectionObserver` sentinel at top of page (zero scroll-event polling!).
3. **Top Reading Progress Hairline:** Optional `useScroll()` + `useSpring()` `scaleX` antique-gold `2px` bar on desktop (GPU compositor transform).
4. **Scroll Reveals:** Reusable `<Reveal />` component (`viewport={{ once: true, amount: 0.12 }}`) using `transform` + `opacity` **only** (`y: 18→0`). No element stays stuck invisible if JS is disabled (progressive CSS enhancement!).
5. **Parallax (Desktop Fine Pointer Only):** `useScroll({ target: ref })` + `useTransform` on Hero decorative jaali layer (`y: 0→40px`) and Story macro image inside `overflow-hidden` wrapper (`y: -18px→18px, scale: 1.07`). **Automatically skipped on mobile (`< 768px`) and reduced-motion.**
6. **Card Hover & Zoom:** CSS transitions gated inside `@media (hover: hover) and (pointer: fine)` (`translateY(-4px)` card + `scale(1.045)` image inside `overflow-hidden`).
7. **Category Switching:** `layoutId="activeCategoryPill"` glides smoothly behind selected tab; `AnimatePresence` cleanly transitions filtered product cards.
8. **Product Quick-View Modal / Sheet:** Desktop `scale(0.96→1), y(12→0), opacity(0→1)`; Mobile `translateY(100%→0)`.
9. **Mobile Menu Overlay:** Hamburger bars rotate `45deg / -45deg` via pure CSS transform; links stagger-rise `55ms` inside full-viewport burgundy drawer.
10. **Copy / Loading States:** Smooth icon crossfade on copy-address/details confirmation; subtle warm-cream shimmer on any image pending decode or click-to-load Map iframe.

### 8.4 Mobile & Reduced-Motion Guarantee
- **Global CSS Safety Net:** `@media (prefers-reduced-motion: reduce)` forces `scroll-behavior: auto` and minimizes transition/animation durations to `0.01ms`.
- **MotionConfig Root:** Every hydrated React island wraps its tree in `<MotionConfig reducedMotion="user">`.
- **Battery & GPU Discipline:** Zero continuous `filter: blur(...)` animations; zero `backdrop-blur` on large scrolling grids; `will-change` only when actively transforming; zero `top`/`left`/`width`/`height` layout animations.

---

## CHAPTER 9 — RESPONSIVE DESIGN

### 9.1 Exact 15-Viewport Target Verification Matrix
Every breakpoint requested by the user is engineered explicitly and tested automatically in Phase F/G:

| Width (`px`) | Primary Test Size | Device Class | Columns (`#mithai`) | Outer Padding | Header Mode | Hero Layout |
| ---: | --- | --- | :---: | :---: | --- | --- |
| `320` | `320 × 568` | Compact Android / SE | `1` | `16px` | Compact + Drawer | Vertical Stack + `260px` Arch |
| **`360`** | **`360 × 800`** | **Priority: Small Android** | `1` | `16px` | Compact + Drawer | Vertical Stack + `288px` Arch |
| `375` | `375 × 667` | Classic iPhone | `1` | `18px` | Compact + Drawer | Vertical Stack + `296px` Arch |
| **`390`** | **`390 × 844`** | **Priority: Modern iPhone** | `1` | `20px` | Compact + Drawer | Vertical Stack + `316px` Arch |
| `414` | `414 × 896` | Large Phone | `1` | `20px` | Compact + Drawer | Vertical Stack + `330px` Arch |
| **`430`** | **`430 × 932`** | **Priority: XL Phone** | `1` | `20px` | Compact + Drawer | Vertical Stack + `344px` Arch |
| `600` | `600 × 960` | Small Tablet / Foldable | `2` | `24px` | Compact + Drawer | Vertical Stack + Balanced Arch |
| **`768`** | **`768 × 1024`** | **Priority: iPad Portrait** | `2` | `28px` | Compact + Drawer | Refined Split (`6/6`) |
| `820` | `820 × 1180` | iPad Air Portrait | `2` | `32px` | Compact + Drawer | Refined Split (`6/6`) |
| `1024` | `1024 × 768` | Tablet Landscape / Laptop | `3` | `36px` | Full Desktop Bar | Asymmetric Split (`7/5`) |
| `1280` | `1280 × 720` | Standard Short Laptop | `3` | `40px` | Full Desktop Bar | Split tuned to `720px` fold! |
| **`1366`** | **`1366 × 768`** | **Priority: Mainstream Laptop** | `3` | `44px` | Full Desktop Bar | Split tuned to `768px` fold! |
| `1440` | `1440 × 900` | Desktop Monitor | `3` | `48px` | Full Desktop Bar | Grand Split (`6.5/5.5`) |
| `1600` | `1600 × 900` | Wide Laptop / Desktop | `3` | `48px` | Full Desktop Bar | Centered `max-w-[1380px]` |
| **`1920`** | **`1920 × 1080`** | **Priority: Full HD Desktop** | `3` | `48px` | Full Desktop Bar | Centered `max-w-[1380px]` |

*Plus landscape orientations tested explicitly:* `800 × 360`, `844 × 390`, `932 × 430`, `1024 × 768`.

### 9.2 Separate Mobile Art-Direction Choices (Not Just Shrunk Desktop!)
1. **Hero Composition Order:** Desktop frames text beside a dramatic tall arch; **Mobile** choreographs eyebrow → compact serif H1 → crisp arched portrait jewel (`max-w-[288px–344px]`) → thumb-width stacked primary CTA (`Explore Our Collection`) & secondary CTA (`Contact`), guaranteeing instant visual impact inside `360×800` and `390×844` without crowding!
2. **Category Filter Rail:** Desktop displays centered/left pill tabs wrapping gracefully; **Mobile** transforms into a smooth edge-fading horizontal touch rail with `scroll-snap-type` so 6 category pills never eat half the vertical screen!
3. **Product Quick-View:** Desktop centers an editorial 2-column modal; **Mobile** glides up a native-feeling bottom sheet (`rounded-t-[28px]`, `92dvh`) with a sticky bottom action bar inside `safe-area-inset-bottom`.
4. **Card Proportions:** Single-column mobile cards display lush full-width `4:3` sweet photography (`~328–390px` wide) with calm generous padding so details feel magazine-grade rather than cramped 2-column thumbnails.
5. **Ornamental Restraint:** Complex flanking vertical gold lines and parallax halos step aside cleanly on `< 768px`, leaving serene ivory margins and sharp focus on food and typography.

### 9.3 Overflow-Prevention Math & Grid Rules
- `body { overflow-x: clip; }` (keeps `position: sticky` operational — never `overflow-x: hidden`).
- All grids use CSS Grid `minmax(0, 1fr)` (never raw `1fr` without shrink protection, never `w-[calc(33%-1rem)]` math).
- Zero `100vw` sections; zero `h-screen` hero traps (strictly `min-h-[100dvh]`).
- All flex rows holding text/controls set `min-width: 0`.
- Touch targets strictly `≥ 44×44px` (`≥ 48px` for primary CTAs and search input).
- Every `<img>` declares intrinsic `width` and `height` inside explicit `aspect-[4/3]` or `aspect-[4/5]` frames.

---

## CHAPTER 10 — FRONTEND ARCHITECTURE

### 10.1 Selected Framework & Stack Rationale
Following the Phase A environment inspection (`C:\Users\RICKY PATIL\Desktop\projects\demo production` contained no pre-existing app code or `package.json`), this project adopts the recommended stack from [`08_TECHNICAL_GUARDRAILS.md`](08_TECHNICAL_GUARDRAILS.md):

| Layer | Technology | Rationale |
| --- | --- | --- |
| **Framework** | **Astro** (latest stable) | Static-first HTML with **0 KB JS** shipped for non-interactive sections; built-in `astro:assets` AVIF/WebP responsive `<Picture />` optimization; native dynamic SSG routes `/sweets/[slug]/`. |
| **Interactive Islands** | **React 19** (`@astrojs/react`) | Hydrates *only* the interactive header mobile drawer, searchable/filterable Catalogue + Quick-View modal, quantity reference-rate switcher, and click-to-load Map launcher. |
| **Language** | **TypeScript** (`strict: true`) | Compile-time guarantees for product data models, category foreign keys, variant pricing, and safe `href` protocols. |
| **Styling** | **Tailwind CSS v4** (`@tailwindcss/vite`) | Zero-runtime utility system anchored to CSS `@theme` tokens (`#641B25`, `#3C1019`, `#FBF5E9`, `#C6A15B`, etc.) in `src/styles/global.css`. |
| **Motion** | **Motion** (`motion` / `motion/react`) | Single animation library inside React islands (`AnimatePresence`, `layoutId`, `<MotionConfig reducedMotion="user">`) paired with native CSS transitions. |
| **Icons** | **`@phosphor-icons/react`** (`weight="light"`) | Refined ultra-light strokes matching editorial luxury aesthetics; direct named imports keep bundle tight. |
| **Validation** | **Zod** | Validates `categories.json`, `sweets.json`, `collections.json`, and `business.json` at build time — blocks unverified placeholders when strict production flag is enabled. |
| **SEO Integration** | **`@astrojs/sitemap`** | Generates `sitemap-index.xml` automatically for `/` and every `/sweets/[slug]/` route. |
| **Browser QA** | **Python Playwright** (already installed locally) | Automated headless Chromium verification across all 15+ viewports, landscape ratios, overflow math, keyboard navigation, console errors, and screenshots. |

### 10.2 Complete Implementation Folder Tree
```text
MAHALAKSHMI-SWEETS/
├── docs/
│   └── source-of-truth/                 # 00–12 documentation suite
├── public/
│   ├── favicon.svg                      # Monoline gold/maroon lotus mark
│   ├── robots.txt                       # Search indexing directives
│   └── site.webmanifest                 # Brand colors & app metadata
├── src/
│   ├── assets/
│   │   └── editorial/                   # Bespoke art-directed editorial visuals (astro:assets processed)
│   ├── content/
│   │   ├── catalogue/
│   │   │   ├── categories.json          # Ordered menu categories
│   │   │   ├── collections.json         # Owner-configurable editorial collections
│   │   │   └── sweets.json              # Typed sweets data (all unverified flagged cleanly)
│   │   └── site/
│   │       └── business.json            # Business name, Maps URL, contact verification state
│   ├── layouts/
│   │   └── BaseLayout.astro             # <head>, fonts, SEO, skip link, paper-grain overlay, header, footer
│   ├── modules/
│   │   ├── brand/
│   │   │   ├── components/
│   │   │   │   ├── BrandIntroSection.astro
│   │   │   │   ├── CollectionsSection.astro
│   │   │   │   ├── HeroSection.astro
│   │   │   │   ├── MobileNavIsland.tsx
│   │   │   │   ├── SiteHeader.astro
│   │   │   │   └── VisualStorySection.astro
│   │   │   └── index.ts
│   │   ├── catalogue/
│   │   │   ├── components/
│   │   │   │   ├── CatalogueIsland.tsx
│   │   │   │   ├── ProductCard.tsx
│   │   │   │   ├── ProductDetailBody.tsx
│   │   │   │   ├── ProductDetailIsland.tsx
│   │   │   │   └── ProductQuickView.tsx
│   │   │   ├── hooks/
│   │   │   │   └── useCatalogueFilter.ts
│   │   │   ├── utils/
│   │   │   │   └── catalogueHelpers.ts
│   │   │   ├── index.ts
│   │   │   └── types.ts
│   │   └── contact/
│   │       ├── components/
│   │       │   ├── ContactSection.astro
│   │       │   ├── CopyDetailButton.tsx
│   │       │   ├── MapEmbedIsland.tsx
│   │       │   └── SiteFooter.astro
│   │       └── index.ts
│   ├── pages/
│   │   ├── index.astro                  # Homepage — The Indian Mithai Mahal
│   │   └── sweets/
│   │       └── [slug].astro             # Dedicated SEO-friendly product route
│   ├── shared/
│   │   ├── components/
│   │   │   ├── ArchFrame.astro
│   │   │   ├── JaaliBackdrop.astro
│   │   │   ├── LotusMark.tsx
│   │   │   ├── OrnamentDivider.astro
│   │   │   └── SectionEyebrow.astro
│   │   ├── motion/
│   │   │   └── motionTokens.ts          # Shared easing curves, springs, reduced-motion defaults
│   │   ├── schemas/
│   │   │   └── siteSchemas.ts           # Zod validation schemas + build-time verification check
│   │   └── utils/
│   │       ├── dataLoader.ts            # Validated JSON loader + preview-mode gate
│   │       ├── formatters.ts            # INR formatting, safeHref protocol guard, cn()
│   │       └── mediaRegistry.ts         # Static ESM image imports for Astro asset optimization
│   └── styles/
│       └── global.css                   # Tailwind v4 @import + @theme + typography + print + motion
├── tests/
│   └── qa_verify.py                     # Automated Playwright 15+ viewport & interaction QA script
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

### 10.3 Component Boundaries & Hydration Directives
- **Zero-JS Static Astro Components:** `HeroSection`, `BrandIntroSection`, `VisualStorySection`, `CollectionsSection`, `ContactSection`, `SiteFooter`, `ArchFrame`, `JaaliBackdrop`, `OrnamentDivider`, `SectionEyebrow`.
- **Hydrated React Islands:**
  - `MobileNavIsland` (`client:load`): Lightweight menu drawer toggle, animated burger-to-X, body scroll lock, and active-section `IntersectionObserver` tracking.
  - `CatalogueIsland` (`client:load`): Search input, category filter tabs with `layoutId` glide, animated product grid, empty state, and accessible `ProductQuickView` modal/bottom sheet. Using `client:load` guarantees `/#mithai` anchor jumps and collection-click events work instantaneously with zero hydration delay.
  - `ProductDetailIsland` (`client:load` on `/sweets/[slug]/`): Display-only unit-price pill switcher + inquiry action messaging + gallery image switcher when multiple images exist.
  - `CopyDetailButton` & `MapEmbedIsland` (`client:visible`): Zero upfront load cost on footer/contact section.

### 10.4 Canonical Zod Schema Contract (`src/shared/schemas/siteSchemas.ts`)
Every JSON dataset parses through strict Zod validators at build time before generating HTML:

```ts
export const VerificationStatusSchema = z.enum([
  "verified",
  "owner_verification_required",
  "draft_hidden",
]);

export const PriceVariantSchema = z.object({
  unitLabel: z.string().min(1),
  amount: z.number().nonnegative().nullable(),
  isDefaultDisplay: z.boolean(),
  notes: z.string().nullable().default(null),
});

export const SweetProductSchema = z.object({
  id: z.string().regex(/^MS-/),
  slug: z.string().regex(/^[a-z0-9-]+$/),
  name: z.string().min(2),
  nameDevanagari: z.string().nullable().default(null),
  categoryId: z.string().min(1),
  collectionIds: z.array(z.string()).default([]),
  shortDescription: z.string().min(20).max(160),
  fullDescription: z.string().min(40).max(520),
  tasteProfile: z.object({
    summary: z.string().min(2),
    tags: z.array(z.string()).min(1),
    sweetnessLevel: z.enum(["mild", "balanced", "rich"]).nullable(),
  }),
  texture: z.object({
    primary: z.string().min(2),
    tags: z.array(z.string()).min(1),
    description: z.string().nullable(),
  }),
  ingredients: z.object({
    main: z.array(z.string()),
    verified: z.boolean(),
    note: z.string().nullable(),
  }),
  dietaryAndAllergens: z.object({
    isVegetarian: z.boolean().nullable(),
    containsNuts: z.boolean().nullable(),
    containsDairy: z.boolean().nullable(),
    containsGluten: z.boolean().nullable(),
    containsSugarFreeOption: z.boolean().nullable(),
    allergenNote: z.string().nullable(),
  }),
  media: z.object({
    assetKey: z.string().nullable(),
    alt: z.string().min(10),
    mediaOrigin: z.enum(["verified_shop_photo", "illustrative_editorial", "placeholder"]),
  }),
  pricing: z.object({
    currency: z.literal("INR"),
    displayNote: z.string().nullable(),
    variants: z.array(PriceVariantSchema).min(1),
  }),
  availability: z.object({
    status: z.enum([
      "available",
      "seasonal",
      "made_to_order",
      "limited",
      "temporarily_unavailable",
      "unverified",
    ]),
    seasonOrLeadTime: z.string().nullable(),
  }),
  specialInfo: z.object({
    isSignatureHighlight: z.boolean().default(false),
    isFestiveSpecial: z.boolean().default(false),
    shelfLife: z.string().nullable(),
    storageAdvice: z.string().nullable(),
    servingSuggestion: z.string().nullable(),
    advanceOrderNote: z.string().nullable(),
  }),
  sortOrder: z.number().int().positive(),
  lastVerifiedAt: z.string().nullable(),
  verificationStatus: VerificationStatusSchema,
});
```

### 10.5 Cross-Entity Integrity Assertions (`dataLoader.ts`)
During static compilation, `dataLoader.ts` enforces five invariant checks beyond individual schema parsing:
1. Every `categoryId` in `sweets.json` resolves to an active entry inside `categories.json`.
2. Every `collectionId` in `sweets.json` resolves to an existing entry inside `collections.json`.
3. Zero duplicate `id` or `slug` values exist across categories, collections, or sweets.
4. Exactly one `PriceVariant` per sweet sets `isDefaultDisplay: true`.
5. When `PUBLIC_SHOW_PREVIEW_CATALOGUE === "false"` (strict live launch mode), every record with `verificationStatus !== "verified"` is excluded from output — and if `business.verificationStatus !== "verified"`, build warnings flag all remaining P0 gaps.

### 10.6 State Management & Data Flow
- **Zero External State Libraries:** Static catalogue data is passed cleanly from Astro build-time loaders as serialized props directly into React islands (`CatalogueIsland` and `ProductDetailIsland`).
- **Client UI State (`useCatalogueFilter`):**
  - `activeCategory: string` (default `"all"` — also responds to custom event `mithai:select-category` dispatched by Section 7 Collection links!).
  - `searchQuery: string` (controlled input, instant client filtering via `useMemo`).
  - `selectedProductSlug: string | null` (controls `ProductQuickView` modal/drawer and stores trigger element ref to restore focus cleanly on close).
- **URL Hash / Search Integration:** Clicking a Collection card scrolls smoothly to `#mithai` and triggers the matching category filter cleanly even if JS hydrated asynchronously.

### 10.7 Architectural Ornament SVG Engineering Specs
- **`<ArchFrame />` Geometry:** Pointed Mughal *mehraab* arch drawn using normalized cubic Bézier curves in an SVG clipPath or layered CSS `border-radius` + absolute-positioned decorative SVG hairline overlay (`viewBox="0 0 400 500"`, `preserveAspectRatio="none"` on simple border stroke or unified fixed aspect box `aspect-[4/5]` so curves never distort across viewports!). Double concentric stroke (`outer #C6A15B/55`, `inner #E1C68D/70`, small diamond finial at apex).
- **`<JaaliBackdrop />` Pattern:** Compact repeating SVG `<pattern>` containing an 8-point octagonal geometric star lattice (`strokeWidth="0.7"`, `stroke="#C6A15B"`, `fill="none"`) rendered at `opacity: 0.055–0.07` so crisp vector geometry weighs `< 1.5 KB` instead of heavy raster PNG backgrounds!
- **`<OrnamentDivider />` Anatomy:** Horizontal hairline linear-gradient rules fading toward outer edges (`from-transparent via-[#C6A15B]/60 to-transparent`), framing a central `14px` rotated diamond flanked by two `4px` dots.
- **`<LotusMark />` Emblem:** Minimalist 5-petal monoline symmetrical geometric lotus (`viewBox="0 0 48 48"`, `strokeWidth="1.2"`, `< 800 bytes`). Scales razor-sharply at `favicon.svg` (16px) and footer emblem (48px).

### 10.8 Error Handling & Defensive Coding
- Safe URL helper `getSafeHref(url)` permits only `https:`, `tel:`, `mailto:`, `#`, and relative `/` paths — blocks accidental `javascript:` injection.
- Image fallback box preserves exact `aspect-[4/3]` container geometry if an image ever fails decoding (`onError` graceful fallback inside React cards).
- Graceful `Strict Verified Empty State` if `filteredProducts` is empty because preview mode is disabled prior to owner menu handover.
- Every external `target="_blank"` link injects `rel="noopener noreferrer"`.
- Zero `dangerouslySetInnerHTML` anywhere in React components.

### 10.9 Reusable Hooks & Utilities
- `useCatalogueFilter(products, categories)` — memoized filter/search/count logic + `clearFilters()` + collection-jump event listener.
- `useBodyScrollLock(isOpen)` — locks document vertical scroll cleanly when modal or mobile drawer is open without horizontal scrollbar shift (compensates scrollbar width if needed).
- `useEscapeKey(isOpen, onClose)` — accessible Escape dismissal hook.
- `formatPriceINR(amount)` — locale-aware `en-IN` INR formatting with honest fallback for `null`.
- `mediaRegistry.ts` — static Astro ESM image imports mapping string keys (`"hero-mithai"`, `"kaju-katli"`, etc.) to optimized ImageMetadata objects.

### 10.10 Styling & CSS Architecture
- Tailwind CSS v4 loaded via `@import "tailwindcss";` and `@theme { ... }` inside `src/styles/global.css`.
- Google Fonts `<link>` with `preconnect` + `display=swap` loading exact needed weights (`Cormorant Garamond`, `Plus Jakarta Sans`, `Tiro Devanagari Hindi`).
- CSS layer discipline keeps resets gentle, zero `!important` spam except inside `@media (prefers-reduced-motion: reduce)`.
- Native `scroll-margin-top: 88px` on every section anchor so scrolled targets always land neatly below the sticky header.
- Dedicated `@media print` rules cleanly hide floating header, search inputs, grain overlay, and decorative SVG backdrops so printing a sweet's detail page produces a clean monochrome/burgundy tasting sheet!

---

## CHAPTER 11 — INTERACTION SPECIFICATIONS

### 11.1 Complete Interaction Catalogue & Edge Cases

| Element | Trigger | Expected Behaviour | Edge Case / Guardrail |
| --- | --- | --- | --- |
| **Header Brand Wordmark** | Click / Enter | Scrolls smoothly to `#top` (or navigates to `/` from `/sweets/[slug]/`). | Never wraps awkwardly on `320px`; compact font scale handles tight width. |
| **Desktop Nav Links** | Click / Enter | Smooth scroll to target chamber (`#introduction`, `#mithai`, `#story`, `#collections`, `#contact`); updates active indicator via `IntersectionObserver`. | From `/sweets/[slug]/`, links use `/#section` so routing back to homepage anchors works seamlessly! |
| **Mobile Menu Toggle** | Tap / Enter / Space | Morphs 2-line hamburger into `X`; opens full-viewport `#3C1019` drawer; locks body scroll; focuses first menu item. | Pressing `Escape` or tapping any nav link closes drawer and restores focus to toggle button. |
| **Hero Primary CTA** | Click / Tap | Smooth scrolls directly to `#mithai` collection (`Explore Our Collection`). | Instant scroll jump under `prefers-reduced-motion`. |
| **Hero Secondary CTA** | Click / Tap | Smooth scrolls directly to `#contact` (`Contact Us`). | Works identically on mobile and desktop (`min-h-[48px]`). |
| **Search Input** | Typing / Input | Immediately filters cards by name, short description, taste/texture tags, and verified ingredients. Displays inline `×` clear button once non-empty. | Trims whitespace; case-insensitive; handles symbols/Devanagari cleanly; never jumps scroll position unexpectedly. |
| **Category Filter Pills** | Tap / Click | Sets active category; slides maroon `layoutId` pill smoothly; updates `aria-pressed`; announces updated count via `aria-live="polite"`. | Mobile horizontal rail keeps active pill visible via `scrollIntoView({ inline: 'nearest', block: 'nearest' })`. |
| **Clear Filters Button** | Click / Tap | Resets `activeCategory = "all"` and `searchQuery = ""`; returns focus safely. | Visible whenever a search or non-All category is active, and prominently inside the empty state. |
| **Product Card — Quick View** | Click / Enter | Opens `<ProductQuickView />` modal (`≥768px`) or bottom sheet (`<768px`) showing complete dossier for that sweet. | Saves `document.activeElement` ref; restores exact focus on close. Prevents background page scroll. |
| **Product Card — Full Page Link** | Click / Enter | Navigates to `/sweets/[slug]/` dedicated page with full SEO metadata & related sweets. | Works natively with middle-click / open-in-new-tab (`<a href>`). |
| **Quick-View Modal Close** | `×` button / Backdrop click / `Escape` | Plays smooth reverse exit (`220ms`); unlocks body scroll; restores focus to card button. | Clicking inside dialog content **never** triggers backdrop dismissal. |
| **Unit Price Display Pills** | Tap / Click (inside Detail View) | Highlights selected quantity (`250 g`, `500 g`, `1 kg`, `Per Piece`) and updates the **displayed reference rate** text immediately. | Explicit `"Display only — no online checkout"` helper caption prevents e-commerce confusion. |
| **Collection Pavilion Card** | Click / Tap | Scrolls to `#mithai` and dispatches `mithai:select-category` to pre-filter matching items cleanly. | Gracefully falls back to `"all"` if collection has no mapped category filter. |
| **Get Directions Button** | Click / Tap | Opens verified/starting Google Maps URL (`https://share.google/jZrR5gisZKeMYP6tP`) in new tab with `rel="noopener noreferrer"`. | Clearly reminds visitor that pin verification with shop owner is recommended while pending `O-11`. |
| **Call Now / Email Inquiry** | Click / Tap | When `business.json` has verified phone/email → triggers OS `tel:` / `mailto:` protocol (prefilled subject with sweet name on product pages!). | While unverified (`null`), **never** renders a fake dead `tel:`/`mailto:` link — renders an honest informational status pointing to `#contact`! |
| **Load Interactive Map** | Click / Tap | Replaces placeholder launch surface inside Location Pavilion with `loading="lazy"` Google Maps embed only when owner supplies a verified embed URL. | If embed URL is not yet verified, explains honestly that owner confirmation is required and keeps `Open in Google Maps` active. |
| **Copy Business Details** | Click / Tap | Copies verified contact summary (or Google Maps link when phone/email pending) to Clipboard API; morphs icon to checkmark for `2s` + `aria-live="polite"`. | Graceful fallback message if Clipboard API is unavailable in insecure contexts. |
| **Back to Top** | Click / Tap | Smooth scrolls to `#top` (`#top` anchor on `BaseLayout`). | Respects reduced motion cleanly. |

### 11.2 Keyboard Navigation Flow Map
1. `Tab` #1 → **Skip to main content** link (becomes crisply visible in burgundy/gold ring!).
2. `Tab` through Header links → `Contact` CTA.
3. `Tab` through Hero CTAs → `Explore Our Collection`, `Contact Us`.
4. `Tab` through Catalogue Search → `Clear` (when visible) → Category Filter Pills → Card `Quick View` button / `Full Details` link (deterministic DOM order matching visual grid).
5. On Modal Open → Focus moves immediately to Close (`×`) button, cycles strictly inside dialog controls via `Tab`/`Shift+Tab` trap, `Escape` exits & restores focus to exact originating card button!
6. Footer links → `Get Directions` → `Back to top`.

### 11.3 Copywriting Tone & Anti-Cliché Editorial Standards
| Copy Context | Tone Rule | Approved Pattern | Banned Pattern |
| --- | --- | --- | --- |
| Hero Headline | Ceremonial, timeless, concise (5–7 words) | *"The Art of Traditional Indian Mithai"* | *"Elevate Your Sweet Cravings Today!"* |
| Intro / Story | Calm hospitality, factual, transparent | *"A digital showcase designed to help guests explore offerings before visiting."* | *"Crafting unforgettable pure bliss since 1950!"* (fabricated!) |
| Preview Labelling | Respectful, unmistakable, non-alarmist | *"Illustrative Preview · Pending Owner Verification"* | Fake prices or hidden fine print |
| Sensory Notes | Concrete, tactile, culinary | *"Soft, fine-pearled, gently aromatic"* | *"Delicious, mouth-watering, amazing taste!"* |
| Empty States | Helpful, gracious, action-oriented | *"No sweets matched your search. Clear filters to browse all entries."* | *"Oops! Nothing here 😢"* (no emojis!) |
| Inquiry CTAs | Warm, direct, zero sales pressure | *"Call to Inquire"*, *"Get Directions"*, *"Explore Collection"* | *"BUY NOW!"*, *"ADD TO CART"*, *"LIMITED TIME!"* |

---

## CHAPTER 12 — ACCESSIBILITY (WCAG 2.2 AA)

### 12.1 Perceivable Standards
- **Contrast Verification:** All 24 colour pairings mathematically audited in Chapter 2 (`≥ 4.5:1` body, `≥ 3:1` large/UI). Raw `#C6A15B` and `#E1C68D` **never** appear as text on Warm Ivory/Cream.
- **No Colour-Only Meaning:** Preview/availability badges always pair colour with explicit text labels (`Preview · Verify`, `Available`, `Seasonal`). Active category tabs pair colour fill with `aria-pressed="true"`.
- **Descriptive Image Alternatives:** Meaningful food photographs carry specific, warm, emoji-free `alt` text transparently indicating illustrative photography where unverified (e.g., `"Illustrative studio photograph of diamond-cut pale cashew sweets on matte cream stoneware"`). Decorative `<JaaliBackdrop />`, `<OrnamentDivider />`, grain layer, and `<LotusMark />` watermarks carry `aria-hidden="true"`.
- **Zoom & Reflow:** Clean single-column adaptation up to `400%` browser zoom (`320px` CSS equivalent) with zero clipped text or horizontal scrollbar.

### 12.2 Operable Standards
- **Touch Target Discipline:** Every interactive button, icon button, category chip, and nav toggle meets **`min-height: 44px; min-width: 44px`** (`48px` for Hero/Contact primary CTAs and Search input).
- **Focus Visibility:** Custom `:focus-visible` outline (`2px solid #174C42`, `outline-offset: 3px` on light surfaces; `2px solid #E1C68D`, `outline-offset: 3px` on dark burgundy surfaces) guarantees unmistakable keyboard position without distracting mouse clicks.
- **Timing & Motion Control:** Zero auto-advancing carousels, zero blinking banners, zero scroll-jacking. Full `@media (prefers-reduced-motion: reduce)` + `<MotionConfig reducedMotion="user">`.
- **No Hover Traps:** Zero essential information (prices, units, sweet names, ingredients) hidden behind hover overlays.
- **Bypass Blocks:** Visually hidden skip link sits as first interactive element on every route.

### 12.3 Understandable & Robust Standards
- **Language Attributes:** `<html lang="en-IN">`; every Devanagari span explicitly wrapped with `<span lang="hi">…</span>` for accurate screen-reader pronunciation.
- **Semantic Landmarks:** Single `<header>`, `<nav aria-label="Primary navigation">`, `<main id="main-content">`, `<section aria-labelledby="...">` for every chamber, `<article>` per sweet card, `<footer aria-label="Site footer">`.
- **Heading Hierarchy:** Strict `h1 → h2 → h3` order with exactly one `<h1>` per page (`/` and `/sweets/[slug]/`).
- **Accessible Dialogs:** `role="dialog"`, `aria-modal="true"`, `aria-labelledby`, `aria-describedby`, real focus trap via keyboard `Tab`/`Shift+Tab` listener inside modal + `Escape` close + trigger focus restoration.
- **Live Regions:** Polite `aria-live="polite"` status node for catalogue search/filter count updates and copy confirmation feedback.
- **Form Accessibility (Search Input):** Explicit `<label class="sr-only" for="mithai-search">Search sweets by name, taste, or texture</label>`, `type="search"`, descriptive placeholder, accessible clear button (`aria-label="Clear search query"`).

### 12.4 Screen Reader & Assistive-Tech Announcement Matrix
| User Action | Screen Reader Output Target | Mechanism |
| --- | --- | --- |
| Presses `Tab` on page load | `"Skip to main content, link"` | Native `<a href="#main-content">` |
| Clicks `"Milk Sweets"` tab | `"Milk Sweets, toggle button, pressed"` + `"Showing 2 preview sweets in Milk Sweets"` | `aria-pressed` + `aria-live="polite"` |
| Types non-matching query `"xyz"` | `"Showing 0 sweets. No sweets matched your search."` | `aria-live="polite"` |
| Opens Quick View | `"Kaju Katli Style, Preview, dialog"` + focus lands on `"Close sweet details, button"` | `role="dialog"` + `aria-labelledby` + `focus()` |
| Presses `Escape` | Returns silently to `"Quick view Kaju Katli Style, button"` | Focus ref restoration |
| Clicks `"Copy Maps Link"` | `"Google Maps link copied to clipboard"` | `aria-live="polite"` |
| Enters Devanagari accent word | Switches TTS voice cleanly to Hindi/Devanagari | `<span lang="hi">` |

---

## CHAPTER 13 — PERFORMANCE ENGINEERING

### 13.1 Image Optimization Strategy
- **Astro Build-Time Asset Pipeline (`astro:assets`):** Store editorial high-res master images in `src/assets/editorial/` and import via static ESM so Astro outputs resized responsive **AVIF / WebP** (with JPEG/PNG fallbacks) using `<Image />` / `<Picture />` (`widths={[400, 640, 800, 1200]}`) and explicit `sizes` attributes matching exact grid column widths!
- **Hero LCP Optimization:**
  - `loading="eager"`, `decoding="sync"`, `fetchpriority="high"` on Hero `<ArchFrame />` image only.
  - Zero blocking splash preloader screen delaying First/Largest Contentful Paint.
- **Below-the-Fold Discipline:** All catalogue card thumbnails, storytelling still-life images, and collection photos use `loading="lazy"` and `decoding="async"`.
- **Zero Layout Shift (CLS):** Every image container declares matching `aspect-[4/3]` or `aspect-[4/5]` + intrinsic `width`/`height`.

### 13.2 Font Loading Optimization
- Load Google Fonts with `display=swap`, `<link rel="preconnect" href="https://fonts.googleapis.com">`, and `<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>`.
- Load **only exact needed weights**: `Cormorant Garamond` (`400, 500, 600, 400 italic`), `Plus Jakarta Sans` (`400, 500, 600`), and `Tiro Devanagari Hindi` (`400` only).
- Set metric-compatible fallback fonts (`Georgia`, `system-ui`) so text remains instantly legible during font swap with negligible CLS.

### 13.3 JavaScript & Bundle Discipline
- Static sections ship **zero JavaScript**.
- Direct named imports from `@phosphor-icons/react` (no wildcard namespace imports).
- Use `motion/react` selectively inside interactive islands (`MobileNavIsland`, `CatalogueIsland`, `ProductDetailIsland`).
- Zero third-party analytics, chat widgets, map SDKs, or cookie popups loaded at startup.
- Optional Google Maps embed mounts **strictly on user click** (saves ~500KB+ JS on initial mobile load!).

### 13.4 Animation & Paint Performance
- Compositor-only properties (`transform`, `opacity`).
- `backdrop-blur` restricted solely to fixed header bar (when scrolled) and modal overlay backdrop — never on large scrolling containers or cards.
- Cotton-paper SVG grain isolated on a single `fixed inset-0 pointer-events-none` layer.
- `will-change` omitted globally; applied sparingly only where beneficial.

### 13.5 Caching & Hosting Recommendations
- Hashed Astro build assets (`/_astro/*`): `Cache-Control: public, max-age=31536000, immutable`.
- HTML documents (`index.html`, `/sweets/*/index.html`): `Cache-Control: public, max-age=0, must-revalidate` so owner menu updates appear instantly after redeploy.
- Static media (`public/favicon.svg`, manifests): `max-age=86400`.

### 13.6 Lighthouse Targets & Asset Budget (Production Build, Mobile Slow 4G)
| Budget Item | Target | Maximum Hard Cap | Verification Tool |
| --- | ---: | ---: | --- |
| **Lighthouse Performance** | `≥ 95` | `≥ 90` | Lighthouse CI |
| **Lighthouse Accessibility** | `100` | `≥ 95` | Lighthouse CI + axe |
| **Lighthouse Best Practices** | `≥ 95` | `≥ 95` | Lighthouse CI |
| **Lighthouse SEO** *(live verified mode)* | `≥ 95` | `≥ 95` | Lighthouse CI |
| **LCP (Largest Contentful Paint)** | `≤ 1800 ms` | `≤ 2500 ms` | Lighthouse + DevTools |
| **TBT (INP Lab Proxy)** | `≤ 100 ms` | `≤ 200 ms` | Lighthouse |
| **CLS (Cumulative Layout Shift)** | `≤ 0.02` | `≤ 0.1` | Lighthouse + Playwright |
| **Hero Image (WebP/AVIF mobile)** | `≤ 95 KB` | `≤ 180 KB` | Build output check |
| **Card Image (WebP/AVIF 640w)** | `≤ 55 KB` | `≤ 85 KB` | Build output check |
| **Initial JS (gzipped)** | `≤ 95 KB` | `≤ 130 KB` | Build output check |

---

## CHAPTER 14 — SEO & DISCOVERABILITY

### 14.1 Metadata Architecture (`BaseLayout.astro`)
- Unique `<title>` per page:
  - Home: `Mahalakshmi Sweets — The Art of Traditional Indian Mithai`
  - Product Detail: `<Sweet Name> | Mahalakshmi Sweets`
- Honest `<meta name="description">` free of unverified location/award claims.
- Open Graph (`og:title`, `og:description`, `og:type="website"`, `og:url`, `og:image`) + Twitter (`summary_large_image`) configured from one single metadata helper.
- `<meta name="theme-color" content="#641B25" />`.
- **Preview Protection Flag:** While `business.json` has `verificationStatus !== "verified"` (or `PUBLIC_SHOW_PREVIEW_CATALOGUE === "true"`), emit `<meta name="robots" content="noindex, nofollow" />` automatically so unfinished preview details can **never** pollute Google Search! Flip to `index, follow` strictly at verified launch.

### 14.2 Semantic Structure & Image SEO
- Single `<h1>`, logical `<h2>` chamber headings, `<article>` semantics for cards and product detail dossiers.
- Clean kebab-case URLs (`/sweets/kaju-katli-style/`) and readable breadcrumb navigation.
- Descriptive, factual `alt` text on every photograph.

### 14.3 Structured Data (JSON-LD) Honesty Gate
- **During Preview (`verificationStatus !== "verified"`):** Emit **ZERO** `LocalBusiness`, `Product`, `Offer`, `AggregateRating`, or `Review` JSON-LD — prevents Google Structured Data penalties and misleading search snippets (`08_TECHNICAL_GUARDRAILS.md`).
- **Post-Verification Launch (Phase 5):** Unlock clean JSON-LD `FoodEstablishment` / `Store` containing strictly verified `name`, `address`, `telephone`, `openingHoursSpecification`, `hasMap`, and `url`, plus `ItemList`/`MenuItem` matching visibly rendered verified prices only.

### 14.4 Sitemap, Robots, Social Previews & Local Business Checklist
- `@astrojs/sitemap` configured cleanly once production domain is provided by owner (`O-22`).
- `public/robots.txt` prepared cleanly with reminder comment to add `Sitemap: https://<verified-domain>/sitemap-index.xml` once domain goes live.
- Canonical `<link rel="canonical">` emitted only when `PUBLIC_SITE_URL` is confirmed (never hardcode `localhost` or fake `.com` domains!).
- Confirm Google Business Profile name, address, phone, and hours match the website identically (NAP consistency) once owner completes `O-07`–`O-12` in [`09_OWNER_CONTENT_CHECKLIST.md`](09_OWNER_CONTENT_CHECKLIST.md).

---

## CHAPTER 15 — CONTENT MANAGEMENT (NO ADMIN DASHBOARD)

### 15.1 Maintainable Single-Source Workflow
Because an admin panel/database is explicitly out of scope, the shop owner updates the site via **4 tiny, human-readable JSON files** under `src/content/`:

| File | What It Controls | Typical Update Frequency |
| --- | --- | --- |
| `src/content/site/business.json` | Shop name, Devanagari name, verified phone, Gmail, physical address, hours, Google Maps URL, optional WhatsApp/FSSAI, About story, preview mode notes | Rare (launch + hour/contact changes) |
| `src/content/catalogue/categories.json` | Category IDs, display labels, descriptions, tab order, active toggle | Seasonal / rare |
| `src/content/catalogue/collections.json` | Curated pavilion collections (Festive, Traditional, Dry Fruit, Seasonal) + featured links | Festive seasons |
| `src/content/catalogue/sweets.json` | Every sweet's name, category, descriptions, taste, texture, verified ingredients, allergens, image key, unit prices, availability, `verificationStatus` | Monthly / festival price updates |

### 15.2 Step-by-Step Owner Update Playbook
1. **Updating a Price:** Open `src/content/catalogue/sweets.json`, locate the sweet by `name` or `id`, update `amount` (integer INR), update `lastVerifiedAt` (`YYYY-MM-DD`), rebuild & redeploy.
2. **Adding a New Sweet:**
   - Place high-res photo (`≥1600×1200`, `4:3`, warm natural light, kebab-case filename) into `src/assets/editorial/` (or `src/assets/sweets/`).
   - Register the static import key in `src/shared/utils/mediaRegistry.ts`.
   - Append one validated product object to `sweets.json` with `verificationStatus: "verified"` and `mediaOrigin: "verified_shop_photo"`.
   - Run `npm run build` — Zod immediately catches typos, broken categories, duplicate slugs, missing prices, or invalid image keys!
3. **Pausing a Seasonal Sweet:** Set `availability.status: "temporarily_unavailable"` (or `"seasonal"` with `seasonOrLeadTime`) — or switch `verificationStatus: "draft_hidden"` to hide cleanly without deleting its history.
4. **Updating Contact Information or Maps Pin:** Edit `src/content/site/business.json` (`telephone`, `email`, `address`, `hours`, `googleMapsUrl`, optional `whatsappNumber`), set corresponding verification flags to `true`, rebuild. Contact CTAs automatically activate native `tel:`, `mailto:`, and WhatsApp links!
5. **Switching from Preview Mode to Official Launch:**
   - Complete all P0 items in [`09_OWNER_CONTENT_CHECKLIST.md`](09_OWNER_CONTENT_CHECKLIST.md).
   - Replace preview entries with verified shop inventory (`verificationStatus: "verified"`).
   - Set `PUBLIC_SHOW_PREVIEW_CATALOGUE=false` and `business.verificationStatus = "verified"`.
   - Rebuild — preview badges vanish, `robots` switches to `index, follow`, and JSON-LD unlocks!

### 15.3 Content Governance Checklist (Per Menu Update)
- [ ] Price integer matches counter rate sheet exactly (no paise rounding surprise).
- [ ] Unit label (`Per Piece`, `250 g`, `500 g`, `1 kg`) matches actual shop packaging.
- [ ] Allergen booleans (`containsNuts`, `containsDairy`, `containsGluten`) left `null` if not 100% certain.
- [ ] Photo belongs legally to Mahalakshmi Sweets and shows the real product faithfully.
- [ ] `npm run build` exits `0` cleanly with Zod validation passed.

---

## CHAPTER 16 — COMPREHENSIVE TESTING PLAN

### 16.1 Build & Static Verification Checks
- `npx astro check` / TypeScript strict typecheck (`0` errors).
- Zod content schema validation executed automatically during `npm run build`.
- Production static bundle output check (`dist/index.html`, `dist/sweets/*/index.html`, zero broken asset references).

### 16.2 Automated Playwright QA Matrix (`tests/qa_verify.py`)
Serve the built production output (`dist/`) locally via Python HTTP server and execute headless Chromium verification:

| Suite ID | Test Scenario | Pass Criterion |
| --- | --- | --- |
| QA-01 | **15-Viewport Overflow Sweep** (`320, 360, 375, 390, 414, 430, 600, 768, 820, 1024, 1280, 1366, 1440, 1600, 1920`) | `scrollWidth - clientWidth === 0` at **every** width; zero header collision or off-viewport buttons |
| QA-02 | **Landscape Orientation Sweep** (`800×360`, `844×390`, `932×430`, `1024×768`) | `scrollWidth === 0`; readable hero/nav/modal framing |
| QA-03 | **Console & Network Health** | `0` uncaught `pageerror`, `0` `console.error`, `0` failed requests (`status >= 400`) |
| QA-04 | **Image Integrity** | Every `<img>` resolves with `complete === true && naturalWidth > 0`; zero stretched distortion |
| QA-05 | **Navigation & Mobile Drawer** | Opens/closes on click and `Escape`; body scrolls cleanly afterward; focus restores to toggle button |
| QA-06 | **Catalogue Search & Category Filter** | Typing filters live; category click updates count & `aria-pressed`; empty query triggers clean empty state; `Clear Filters` resets all |
| QA-07 | **Quick View Modal & Bottom Sheet** | Desktop (`1440×900`) opens centered modal; mobile (`390×844`) opens bottom sheet; unit pill updates displayed rate; `Escape` closes & restores focus |
| QA-08 | **Dedicated Product Route (`/sweets/[slug]/`)** | Loads HTTP 200, unique `<title>`, single `<h1>`, breadcrumb, unit switcher, related sweets, `← Back to Collection` |
| QA-09 | **Contact & Google Maps Verification** | `Get Directions` links to `https://share.google/jZrR5gisZKeMYP6tP` with `target="_blank" rel="noopener noreferrer"`; zero fake `tel:`/`mailto:` links |
| QA-10 | **Reduced-Motion Check** | With `reduced_motion="reduce"`, all sections remain clearly visible (`opacity > 0.9`) and usable |
| QA-11 | **Touch Target Audit (Mobile `390×844`)** | Interactive controls satisfy `height >= 44px` (except inline text links inside prose) |
| QA-12 | **Visual Screenshot Inspection** | Capture and inspect rendered PNGs for `360×800`, `390×844`, `430×932`, `768×1024`, `1366×768`, `1920×1080`, Quick View modal, mobile drawer, and `/sweets/[slug]/` |

### 16.3 Manual & Real-Device Verification Checklist (Pre-Launch)
- Cross-browser visual check on Microsoft Edge, Firefox, macOS Safari, iOS Safari (real dynamic bar + home-indicator safe area), and Android Chrome.
- Screen reader check using NVDA (Windows) and VoiceOver (iOS) verifying skip link, headings, Devanagari `<span lang="hi">`, and dialog announcements.
- Real telephone dial and email dispatch test after owner populates authentic `tel:` and `mailto:`.
- Lighthouse CI production run (`lighthouserc.cjs`) after deployment URL is active.

---

## CHAPTER 17 — DEPLOYMENT READINESS (DOCUMENTATION ONLY — DO NOT DEPLOY YET)

### 17.1 Build Requirements
- **Node.js:** `≥ 20 LTS` (locally verified `v26.4.0`).
- **Build Command:** `npm run build`
- **Output Directory:** `dist/` (100% static HTML/CSS/JS/AVIF/WebP).

### 17.2 Environment Variables
| Variable | Preview / Staging Value | Official Verified Production Value | Purpose |
| --- | --- | --- | --- |
| `PUBLIC_SHOW_PREVIEW_CATALOGUE` | `true` (default in dev preview) | `false` | Controls whether `owner_verification_required` preview items appear with disclosure badges or are strictly excluded/blocked. |
| `PUBLIC_SITE_URL` | *(unset until domain confirmed)* | `https://<owner-verified-domain>` | Enables canonical URL, absolute `og:image`, and production `sitemap-index.xml`. |

### 17.3 Hosting Compatibility
Zero server runtime required — deployable to **Cloudflare Pages**, **Vercel**, or **Netlify** with free/low-cost global CDN distribution (fast Indian edge PoPs).

### 17.4 Production HTTP Security Headers Blueprint
- `Strict-Transport-Security: max-age=31536000; includeSubDomains`
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=()`
- `Content-Security-Policy` restricting scripts/styles/fonts/frames cleanly to `'self'`, Google Fonts, and optional owner-verified Google Maps embed domain (`frame-src https://www.google.com https://maps.google.com`).

### 17.5 Pre-Deployment Go-Live Gate
- [ ] All P0 items in [`09_OWNER_CONTENT_CHECKLIST.md`](09_OWNER_CONTENT_CHECKLIST.md) confirmed in writing.
- [ ] Real owner photography replaces all illustrative editorial assets (or owner explicitly approves editorial imagery honestly).
- [ ] `PUBLIC_SHOW_PREVIEW_CATALOGUE=false` build completes cleanly with zero errors.
- [ ] `robots` switches to `index, follow`; canonical domain & `sitemap-index.xml` verified.
- [ ] Explicit user instruction received to deploy.

---

## CHAPTER 18 — ACCEPTANCE CRITERIA (MITHAI MAHAL EDITION)

### 18.1 Creative Direction & Brand Craft
- [ ] Looks bespoke and architecturally art-directed ("The Indian Mithai Mahal"), never like a default Tailwind/Bootstrap template.
- [ ] Alternates sunlit Warm Ivory/Cream (`#FBF5E9`/`#F3E8D4`) and velvet Deep Burgundy/Maroon (`#3C1019`/`#641B25`) chambers cleanly.
- [ ] Features signature reusable Indian elements: `<ArchFrame />`, `<JaaliBackdrop />`, `<OrnamentDivider />`, `<LotusMark />`, `<DoubleBezelCard />`, `<ActionPill />`.
- [ ] Zero emojis anywhere in UI, markup, data, or `alt` attributes.
- [ ] Zero copied logos, text, layouts, or images from researched brands.

### 18.2 Catalogue & Inquiry Functionality
- [ ] Search filters sweets live; category tabs animate smoothly; `Clear Filters` resets cleanly; empty state renders elegantly.
- [ ] Every card displays cohesive photo, sweet name, short description, taste/texture cue, price/unit (or transparent `"Price pending verification"`), Quick View button, and full `/sweets/[slug]/` link.
- [ ] Dedicated `/sweets/[slug]/` pages build cleanly for every catalogued sweet with breadcrumb, sensory dossier, unit display selector, inquiry block, and related sweets.
- [ ] Zero shopping cart, checkout, payment, login, account, dashboard, or backend database code exists.
- [ ] Contact section displays Google Maps link (`https://share.google/jZrR5gisZKeMYP6tP`) cleanly and flags all unverified contact fields honestly as `OWNER VERIFICATION REQUIRED`.

### 18.3 Responsiveness, Motion & Accessibility
- [ ] Zero horizontal overflow (`scrollWidth - clientWidth === 0`) verified programmatically across all **15 widths (`320`–`1920px`)** + landscape viewports (`800×360`, `844×390`, `932×430`, `1024×768`).
- [ ] Priority viewports (`360×800`, `390×844`, `430×932`, `768×1024`, `1366×768`, `1920×1080`) visually inspected via rendered screenshots — mobile feels intentionally art-directed!
- [ ] Smooth `Silk` motion choreography active on desktop, toned cleanly on mobile, fully compliant with `prefers-reduced-motion: reduce`.
- [ ] WCAG 2.2 AA contrast verified mathematically on every text/background pair; single `<h1>`; `min-h-[44px]` touch targets; keyboard tab/focus trap/Escape verified on drawer and modal; `<span lang="hi">` on Devanagari accents.

### 18.4 Build, QA & Truthfulness Sign-Off
- [ ] `npm run build` succeeds with zero TypeScript, Astro, Zod, or bundler errors.
- [ ] Playwright QA script confirms `0` console errors, `0` failed requests, `0` broken images, and passing functional tests.
- [ ] Zero fabricated shop prices, phone numbers, emails, addresses, hours, founding years, awards, reviews, or fake ingredient claims anywhere in UI or JSON-LD.
- [ ] Illustrative editorial visuals clearly disclosed as illustrative pending official Mahalakshmi Sweets photography.
- [ ] Website **NOT** deployed (awaiting explicit user instruction).

---

## APPENDIX A — CROSS-DOCUMENT RECONCILIATION & TRACEABILITY MATRIX

This matrix confirms that every existing source-of-truth document (`00`–`11`) aligns cleanly with this blueprint (`12`) and records exact ownership of every system decision.

| Source Doc | Topic Owned | Reconciliation Status with Blueprint `12` | Specific Alignment Note |
| --- | --- | --- | --- |
| [`00_MASTER_SOURCE_OF_TRUTH.md`](00_MASTER_SOURCE_OF_TRUTH.md) | Supreme governance, skill registry, conflict rules | Updated via Change Log `1.1` | References `12`, adopts reconciled `#641B25` / `#3C1019` / `#C6A15B` / `#E1C68D` / `#FBF5E9` / `#F3E8D4` / `#174C42` / `#17372E` / `#30231F` tokens. |
| [`01_PROJECT_BRIEF.md`](01_PROJECT_BRIEF.md) | Business objectives, FR-01–FR-11, boundaries | Fully Aligned | Strict catalogue & inquiry model preserved; zero cart/checkout/auth/admin/DB. |
| [`02_BRAND_AND_VISUAL_DIRECTION.md`](02_BRAND_AND_VISUAL_DIRECTION.md) | Brand thesis, palette, type, motifs, photography | Superseded solely on HEX refinements by `12` Preface | Original structure, 60-30-10 discipline, Devanagari spacing rules, and Double-Bezel craft preserved verbatim. |
| [`03_SITE_MAP_AND_UX.md`](03_SITE_MAP_AND_UX.md) | Sitemap, journeys, filtering, modal/sheet UX | Expanded cleanly | Adds dedicated `/sweets/[slug]/` SSG routes alongside Quick-View modal/bottom sheet, matching Section 5 SEO preference. |
| [`04_MENU_CONTENT_MODEL.md`](04_MENU_CONTENT_MODEL.md) | Product & category schema, verification enum | Expanded cleanly | Adds `collectionIds` (Section 7) and `mediaOrigin` disclosure enum; keeps `amount: null` for unverified prices. |
| [`05_INTERACTION_AND_MOTION.md`](05_INTERACTION_AND_MOTION.md) | `Silk` personality, timing, GPU & reduced-motion | Fully Aligned | Standardizes on `motion/react` + CSS transitions; GSAP intentionally excluded from MVP. |
| [`06_RESPONSIVE_AND_ACCESSIBILITY.md`](06_RESPONSIVE_AND_ACCESSIBILITY.md) | Mobile-first rules, WCAG 2.2 AA, overflow gate | Expanded cleanly | Adds explicit `375`, `414`, `600`, `820`, `1366`, `1600` widths so all **15** requested viewports + 4 landscape ratios are verified. |
| [`07_CONTENT_ASSETS_AND_TRUST.md`](07_CONTENT_ASSETS_AND_TRUST.md) | Photo specs, Maps rules, legal/claim honesty | Fully Aligned | Bespoke generated assets explicitly tagged `illustrative_editorial` and disclosed on screen pending official shoot. |
| [`08_TECHNICAL_GUARDRAILS.md`](08_TECHNICAL_GUARDRAILS.md) | Stack recommendation, folder layout, security | Selected Option A | Implements **Astro + React 19 Islands + TypeScript + Tailwind v4 + Motion + Zod + `@astrojs/sitemap`**. |
| [`09_OWNER_CONTENT_CHECKLIST.md`](09_OWNER_CONTENT_CHECKLIST.md) | Owner intake items `O-01`–`O-35` | Fully Aligned | Every missing authentic item remains flagged `OWNER VERIFICATION REQUIRED` and blocks strict live mode. |
| [`10_ACCEPTANCE_CRITERIA.md`](10_ACCEPTANCE_CRITERIA.md) | Launch gates across 12 quality areas | Fully Aligned | Paired with automated `tests/qa_verify.py` assertions + visual screenshot inspection. |
| [`11_DESIGN_REFERENCE_RESEARCH.md`](11_DESIGN_REFERENCE_RESEARCH.md) | Heritage & luxury reference research | Expanded cleanly | Chapter 3 adds **Desai Bhaishankar**, **Chitale Sweet Home**, and transparent Behance/Khoya & Co. status notes. |

---

## APPENDIX B — BESPOKE EDITORIAL ASSET & MEDIA REGISTRY SPECIFICATION

All Phase D generated visual assets are stored in `src/assets/editorial/` and processed through Astro's `astro:assets` optimization pipeline (`AVIF` / `WebP` responsive output). **Every asset below is explicitly marked `illustrative_editorial` — never presented as verified proof of official Mahalakshmi Sweets shop inventory.**

| Registry Key | Target Aspect | Visual Subject (Art Direction) | Placement in Website | Disclosure Handling |
| --- | :---: | --- | --- | --- |
| `hero-mithai` | `3:4` / `4:5` | Overhead assorted mithai thali on antique hammered brass over travertine with haveli arch shadows | Section 2 — Hero `<ArchFrame />` | Subtle caption: *Illustrative editorial photography* |
| `story-ingredients` | `4:3` | Kashmiri saffron in brass katori, green cardamom, almonds, pistachio slivers, golden ghee on cream linen | Section 6 — Visual Storytelling | Caption frames classic Indian mithai tradition broadly |
| `story-craft` | `4:3` | Hammered brass platter lined with parchment, tiny copper bowls, burgundy silk blur, jaali daylight shadows | Section 3 — Brand Introduction | Editorial ambience still life — zero fake storefront signage |
| `kaju-katli-style` | `4:3` | Diamond pale-ivory cashew fudge pieces with fine silver leaf edge on matte cream stoneware | Preview card + `/sweets/kaju-katli-style/` | `Illustrative Preview · Pending Verification` |
| `motichoor-laddu-style` | `4:3` | Five saffron-amber fine-pearled laddus with pistachio slivers in antique brass bowl | Preview card + `/sweets/motichoor-laddu-style/` | `Illustrative Preview · Pending Verification` |
| `gulab-jamun-style` | `4:3` | Three golden-mahogany milk dumplings in amber syrup inside peacock-green (`#174C42`) ceramic bowl | Preview card + `/sweets/gulab-jamun-style/` | `Illustrative Preview · Pending Verification` |
| `rasmalai-style` | `4:3` | Soft ivory milk discs in pale-saffron thickened milk inside low brushed-brass rimmed bowl | Preview card + `/sweets/rasmalai-style/` | `Illustrative Preview · Pending Verification` |
| `kesar-peda-style` | `4:3` | Five pale saffron-gold hand-pressed milk pedas on matte ivory porcelain dish | Preview card + `/sweets/kesar-peda-style/` | `Illustrative Preview · Pending Verification` |
| `besan-laddu-style` | `4:3` | Five roasted golden-ochre besan laddus with toasted melon seeds on dark teak & brass platter | Preview card + `/sweets/besan-laddu-style/` | `Illustrative Preview · Pending Verification` |

### Colour-Grading Cohesion Guardrails (When Owner Replaces With Official Shoot)
1. **White Balance:** Match warm daylight window range (`3900K–4400K`) so ivory backgrounds never swing cool blue or sickly green next to `#FBF5E9`.
2. **Contrast & Exposure:** Retain crisp highlight detail on pale milk sweets and white silver *varq* while keeping dark syrupy sweets (`Gulab Jamun`) richly textured without crushed black shadows.
3. **Framing Safe Zone:** Reserve `15%–18%` edge margin around the serving plate so rounded cards, `<ArchFrame />`, and hover scale (`1.045`) preserve every garnish completely.
4. **No Text-on-Photo Clutter:** Never burn prices, weights, discounts, phone numbers, or shop watermarks into image pixels — all metadata renders crisply in accessible HTML.

---

## APPENDIX C — PHASE G VISUAL AUDIT & DEFECT-REMEDIATION RUBRIC

When reviewing rendered Playwright screenshots during Phases F & G (`ui-visual-validator` + `design-spatial` + `emil-design-eng` workflow), evaluate every screenshot against these concrete defect categories before calling the build finished:

| Defect Category | What to Hunt For in Screenshots | Required Remediation Standard |
| --- | --- | --- |
| **Horizontal Overflow** | Any right-edge clipping, stray horizontal scrollbar, or card shadow spilling viewport edge | Eliminate root-cause fixed width or nowrap row (`min-width: 0`, `flex-wrap`, responsive `clamp()`) — re-measure `scrollWidth - clientWidth === 0`. |
| **Hero Fold Balance** | Hero H1, intro, CTAs, or arch photo pushed awkwardly below fold on `360×800`, `390×844`, `1280×720`, or `1366×768` | Tune vertical padding, `clamp()` display scale, and mobile arch max-width until the primary story reads cleanly on first glance. |
| **Header Collisions** | Wordmark overlapping nav links, wrapped two-line link text, or missing mobile toggle clearance | Adjust link spacing, collapse gracefully to drawer below `1024px`, constrain wordmark font-size cleanly at `320px`. |
| **Typography & Matras** | Cramped line-height clipping Devanagari *matras* or descenders (`g, y, p`), unreadable tiny uppercase labels, harsh Arial fallback | Enforce `≥12px` minimum eyebrows, `≥16px` body, `letter-spacing: 0` on Devanagari, verify `document.fonts` loaded. |
| **Contrast Violations** | Faint gold text on ivory/cream, dim secondary captions, low-contrast badges over bright image areas | Swap to `#805F1E`/`#74551A` on light, `#E1C68D`/`#FBF5E9` on dark, or add soft translucent scrim behind overlaid photo badges. |
| **Card & Grid Alignment** | Uneven card footer heights inside the same row, squished image crops, awkward orphan gaps | Use `flex flex-col h-full` inside `<article>` with `mt-auto` locking price/action footer rows along one crisp horizontal baseline. |
| **Modal / Sheet Ergonomics** | Modal overflowing short laptop height, close button hidden below scroll, mobile sticky bar covering text | Set `max-h-[88dvh]` desktop / `92dvh` mobile with independent inner scrolling region and `safe-area-inset-bottom` padding. |
| **Ornamental Balance** | Jaali pattern distracting behind text, thick clunky gold borders, excessive visual noise | Lower pattern opacity to `≤0.06`, tighten hairline strokes to `1px`, restore generous ivory breathing room. |
| **Trust & Honesty Leakage** | Any accidental fake price (`₹450`), invented phone/email, or unlabelled illustrative image | Restore `amount: null`, `OWNER VERIFICATION REQUIRED`, and explicit illustrative editorial disclosure caption immediately. |

### Structured Defect Log Format (Used During Phase G Repairs)
Record every visual or functional issue caught during QA using the crisp `Before | After | Why` table mandated by `emil-design-eng`:
- **Column 1 (`Before`):** Exact viewport, section, and defect observed in screenshot or DOM measurement.
- **Column 2 (`After`):** Concrete CSS/component/layout adjustment applied.
- **Column 3 (`Why`):** Measurable UX, visual, accessibility, or responsive justification — followed by fresh re-screenshot verification.

---

## APPENDIX D — ANNOTATED IMPLEMENTATION EXECUTION CHECKLIST

Traceable checklist mapping Phases A–H end-to-end so nothing falls through the cracks:

- [x] **Phase A — Inspection:** Confirmed empty workspace, Node `v26.4.0`, npm `11.17.0`, Python `3.14.2`, Python Playwright OK, Chrome/Edge available, 2,585 installed skill folders audited.
- [x] **Phase B — Research:** Verified public observations for Desai Bhaishankar, Chitale Sweet Home, Chitale Bandhu, Haldiram's, Khoya Mithai, Anand Sweets, Arq Mithai, Taj Hotels, Aman, and Good Earth (transparently noting Behance ID `247574425` text wasn't publicly indexed).
- [x] **Phase C — Documentation:** Created `12_PREMIUM_DESIGN_AND_IMPLEMENTATION_BLUEPRINT.md` with 18 chapters + 4 appendices; line count & non-empty count validated via terminal command.
- [x] **Phase D — Visual Architecture & Asset Collection:** Moved all 9 cohesive editorial photographs into `src/assets/editorial/`, registered static ESM imports in `mediaRegistry.ts`, configured design tokens & ornament SVGs.
- [x] **Phase E — Implementation:** Scaffolded Astro + React 19 + TypeScript + Tailwind v4 + Motion + Zod + `@phosphor-icons/react` + `@astrojs/sitemap`; built all 9 homepage sections + dedicated `/sweets/[slug]/` routes + Quick-View modal/bottom sheet.
- [x] **Phase F — Responsive Optimisation:** Verified priority viewports (`360×800`, `390×844`, `430×932`, `768×1024`, `1366×768`, `1920×1080`) plus remaining widths down to `320px` and landscape modes.
- [x] **Phase G — Quality Assurance:** Executed `npm run build`, `astro check` (0 errors/0 warnings), full 18-viewport Playwright QA suite (`tests/qa_verify.py` exit code 0), inspected screenshots visually, fixed every discovered defect, rebuilt and re-verified.
- [x] **Phase H — Final Report:** Delivered verified report listing skills used, references researched, exact Markdown line counts, files created, stack, features, viewport QA results, accessibility & performance notes, remaining owner-verification items, and explicit confirmation that the site was **not** deployed.
