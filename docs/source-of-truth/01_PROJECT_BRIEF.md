# 01 — Project Brief

> **Parent Authority:** [`00_MASTER_SOURCE_OF_TRUTH.md`](00_MASTER_SOURCE_OF_TRUTH.md)  
> **Document Version:** 1.0  
> **Last Updated:** 2026-12-24

---

## 1. Project Overview

**Mahalakshmi Sweets** needs a flagship digital catalogue and inquiry website that elevates its local and festive reputation into a refined, contemporary Indian luxury mithai experience. Many traditional Indian sweet shops rely solely on word-of-mouth, map listings, or cluttered social posts; this site creates a calm, trustworthy, tactile digital counter where visitors can browse offerings, understand ingredients, taste, texture, and confirmed prices before calling, emailing, or visiting the shop in person.

Because this is **not** an e-commerce store, the entire experience prioritizes **sensory clarity, cultural authenticity, trust, and frictionless direct inquiry**.

---

## 2. Business Objectives

| ID | Objective | How the Website Supports It | Verification Needed |
| --- | --- | --- | --- |
| BO-01 | Establish a distinguished, culturally authentic digital identity for Mahalakshmi Sweets. | Editorial typography, royal maroon/ivory/gold system, refined Indian architectural motifs, cohesive photography. | Official logo, signage spelling, tagline (`OWNER VERIFICATION REQUIRED`). |
| BO-02 | Help visitors discover available sweets clearly before visiting or calling. | Interactive category navigation, clear scannable cards, sensory metadata (taste, texture, verified ingredients), confirmed prices/units. | Verified menu, prices, units, photos (`OWNER VERIFICATION REQUIRED`). |
| BO-03 | Build ingredient & pricing transparency and customer confidence. | Clean presentation of confirmed ingredients, units, dietary/allergen notes (only when owner-verified), zero hidden pricing. | Ingredient/allergen sheet (`OWNER VERIFICATION REQUIRED`). |
| BO-04 | Convert browsing intent into direct phone calls, email inquiries, and store visits. | Clear, accessible Contact & Inquiry section, mobile tap-to-call (`tel:`), tap-to-email (`mailto:`), and verified Google Maps directions. | Phone, email, full address, hours, Maps pin (`OWNER VERIFICATION REQUIRED`). |
| BO-05 | Deliver effortless performance on mid-range Indian mobile networks and modern desktops alike. | Static-first architecture, optimized AVIF/WebP imagery, lightweight JS islands, mobile-first motion discipline. | Measured post-build via Lighthouse CI (`10`). |

---

## 3. Target Audience (Illustrative Segments)

> These segments describe typical visitors for a traditional Indian sweet shop catalogue. Geographic specifics and local festival calendars remain `OWNER VERIFICATION REQUIRED` until the shop's exact city/neighbourhood is confirmed from the Google Maps listing.

| Segment | Context & Goal | Key Needs | Primary Device |
| --- | --- | --- | --- |
| **Local Household Buyers** | Checking what sweets are available and prices before dropping by or picking up a box for guests. | Fast load, crystal-clear sweet names, verified prices/units, exact directions & hours. | Mobile phone (Android / iOS) |
| **Festive & Family Celebration Planners** | Researching mithai assortments for weddings, engagements, Diwali, Raksha Bandhan, pujas, or family milestones. | High-trust premium aesthetic, sensory details (taste/texture/ingredients), easy call/email inquiry. | Mobile & Laptop/Desktop |
| **Corporate / Bulk Gift Inquirers** | Shortlisting dignified Indian sweet shops for client or team gifting inquiries. | Professional visual credibility, ingredient clarity, clean contact details & email inquiry path. | Laptop / Desktop |
| **New / First-Time Visitors (via Google Maps or Share Links)** | Found Mahalakshmi Sweets through <https://share.google/jZrR5gisZKeMYP6tP> or a WhatsApp-shared link. | Immediate confirmation of identity, inviting first impression, quick peek at highlights, one-tap call or directions. | Mobile phone |
| **Older / Accessibility-Sensitive Visitors** | Reading menu details and finding the phone number or address comfortably. | High contrast, legible font sizes (`≥16px` body), generous touch targets, minimal distracting motion. | Mobile / Tablet / Desktop |

---

## 4. Website Goals & Measurable Indicators

*Note: No third-party analytics tool is mandated in Phase 1 (respecting privacy and lightweight MVP goals). If the owner later authorizes privacy-friendly analytics, track these indicators:*

| Goal | Practical Signal | Target Direction |
| --- | --- | --- |
| Clarity of Purpose | Visitors understand within 5 seconds this is Mahalakshmi Sweets' catalogue (not a checkout store). | Zero confusion between catalogue browsing and online purchasing. |
| Catalogue Engagement | Visitors open category filters and individual Product Detail modals/drawers smoothly. | Fast, responsive interaction (`INP ≤ 200ms`). |
| Inquiry Readiness | Visitors effortlessly locate Call, Email, Address, and Get Directions controls. | Persistent header/hero access + dedicated Contact footer section. |
| Visual & Technical Craft | Production build satisfies every criterion in `10_ACCEPTANCE_CRITERIA.md`. | 100% pass on P0/P1 acceptance gates. |

---

## 5. Functional Requirements

| ID | Requirement | Priority | Reference Doc |
| --- | --- | --- | --- |
| FR-01 | Branded asymmetric editorial Hero with Mahalakshmi Sweets identity, hero sweet photography, short intro, `Explore Our Sweets` CTA, and `Contact Us` CTA. | P0 | `02`, `03` |
| FR-02 | About section introducing Mahalakshmi Sweets using **only** owner-verified copy (no invented heritage, founding dates, or awards). | P0 | `03`, `07`, `09` |
| FR-03 | Interactive Sweets Catalogue organized by owner-confirmed categories with smooth category switching/filtering and optional client-side text search (useful once catalog exceeds ~12 items). | P0 | `03`, `04` |
| FR-04 | Product Cards displaying photo, sweet name, short description, taste profile, texture, verified main ingredients summary, price, price unit, availability badge (if applicable), and `View Details` trigger. | P0 | `02`, `04` |
| FR-05 | Accessible Product Detail view (modal on desktop, drawer/bottom sheet on mobile) displaying complete sensory profile, verified ingredients, allergens/dietary labels (only when verified), unit/price variants, special/storage/shelf-life notes (when verified), and inquiry action (`Call to Inquire` / `Email About This Sweet`). | P0 | `03`, `04`, `06` |
| FR-06 | Optional graceful deep-linking (e.g., URL hash or query param `?sweet=<slug>`) so sharing a specific sweet opens its detail view directly. | P1 | `03`, `08` |
| FR-07 | Contact & Inquiry section featuring verified telephone (`tel:`), verified Gmail/email (`mailto:` with optional pre-filled subject line), full address, verified operating hours (if supplied), Google Maps link, and `Get Directions` / `Call Now` / `Email Inquiry` CTAs. | P0 | `03`, `07`, `09` |
| FR-08 | Empty, loading, and image-fallback states for catalogue filters, search results, and missing photos. | P0 | `03`, `05` |
| FR-09 | Responsive navigation menu (desktop pill/bar + animated mobile full-screen overlay) and smooth anchor scrolling to sections. | P0 | `03`, `05`, `06` |
| FR-10 | Complete `prefers-reduced-motion` compliance and scroll/entrance/hover choreography per motion specs. | P0 | `05`, `06` |
| FR-11 | Optional subtle Devanagari accent labels (e.g., verified brand name in Devanagari or classic section flourishes), strictly verified for spelling and meaning before launch. | P2 | `02`, `09` |

---

## 6. Non-Functional Requirements

| Category | Requirement | Standard / Target |
| --- | --- | --- |
| **Performance** | Core Web Vitals on simulated mobile (Moto G4 / slow 4G) | `LCP ≤ 2500 ms`, `INP ≤ 200 ms` (`TBT ≤ 200 ms` lab), `CLS ≤ 0.1` |
| **Accessibility** | Inclusive keyboard, screen-reader, visual, and motor support | **WCAG 2.2 Level AA** |
| **Responsiveness** | Zero clipping, overlap, or horizontal overflow across all viewports | `320px` through `1920px+`, `scrollWidth - clientWidth === 0` |
| **Browser Support** | Modern evergreen browsers | Chrome, Edge, Safari (macOS + iOS), Firefox (latest 2 major releases) |
| **Security & Privacy** | Static attack surface, zero tracking surprises, safe external links | HTTPS, CSP/HSTS/security headers, `rel="noopener noreferrer"`, no cookies/DB required |
| **SEO & Discoverability** | Clean semantic HTML, metadata, Open Graph, sitemap, honest JSON-LD | Valid metadata only; no fabricated structured data (`08`) |
| **Maintainability** | Non-developers/engineers can update sweets cleanly from one typed data file | Single structured catalogue source validated by schema (`04`) |
| **Data Integrity** | Authentic shop facts only | Zero invented business claims (`00`, `07`, `09`) |

---

## 7. Project Boundaries & Explicitly Excluded Features

The following are **explicitly excluded** from this project unless requested and approved later in a revised Master Source of Truth:

- Shopping cart, wishlist, or quantity selector checkout flow.
- Online payment gateways (UPI/card/wallet checkout).
- Automated order placement, delivery slot booking, or order tracking.
- Customer accounts, authentication, passwords, or OTP flows.
- Custom backend server, REST/GraphQL APIs, or database.
- Admin dashboard or CMS login interface.
- Live chat widgets or unapproved WhatsApp floating bubbles (WhatsApp number is NOT verified — add only if owner explicitly requests and supplies an authentic number).
- Unverified star ratings, testimonials, press badges, "since 19xx" claims, or "100% pure / organic / award-winning" marketing claims without owner confirmation.
- Multi-branch store locator (assume single shop location from the provided Google Maps link unless owner confirms additional branches).
- Automatic language switcher / full bilingual site translation (Phase 1 recommends English-primary with tasteful optional verified Devanagari brand/accent typography; full Hindi/Marathi/regional toggle is a possible future phase only if requested).

---

## 8. Key Dependencies & Open Owner Questions

1. **Exact City, Address & Google Maps Confirmation:** Verify <https://share.google/jZrR5gisZKeMYP6tP> directly with the owner (`09`).
2. **Regional Sweet Tradition:** Are Mahalakshmi Sweets offerings predominantly North Indian, Maharashtrian, Rajasthani, Bengali, South Indian, or a pan-Indian mix? This informs authentic photography props, motif choices, and verified category names.
3. **Devanagari Preference:** Does the shop use Hindi, Marathi, Sanskrit, or English-only branding on its physical signage/packaging?
4. **Catalogue Size:** Is the verified menu ~10–20 signature items or 40–100+ items? (If > 20 items, include search + sticky category chips + optional taste/texture quick filters in Phase 3.)
5. **Tech Stack Confirmation:** Confirm Phase 2 recommendation in `08_TECHNICAL_GUARDRAILS.md` (Astro + React Islands vs Next.js Static Export).
