# Mahalakshmi Sweets — Digital Catalogue Documentation

> **Current Project Status:** Phase D–G — *The Indian Mithai Mahal* Design Blueprint (`12`) Complete & Website Implementation In Progress (Local build & QA only — **not** deployed).
>
> **Single Source of Truth:** [`docs/source-of-truth/00_MASTER_SOURCE_OF_TRUTH.md`](docs/source-of-truth/00_MASTER_SOURCE_OF_TRUTH.md) · **Implementation Blueprint:** [`docs/source-of-truth/12_PREMIUM_DESIGN_AND_IMPLEMENTATION_BLUEPRINT.md`](docs/source-of-truth/12_PREMIUM_DESIGN_AND_IMPLEMENTATION_BLUEPRINT.md)

---

## 1. Project Overview

**Mahalakshmi Sweets** is a planned premium, traditional Indian sweets (*mithai*) digital catalogue and business inquiry website. It is **not** an e-commerce store: there is no shopping cart, checkout, online payment, customer login, or order-tracking portal in scope. Its purpose is to express Indian craft, warmth, and luxury hospitality online while enabling visitors to explore verified sweets (photographs, descriptions, taste, texture, ingredients, prices, and units) and contact the shop directly via phone, email, or Google Maps directions.

- **Business Name:** Mahalakshmi Sweets
- **Provided Google Maps Link (Starting Point for Verification):** <https://share.google/jZrR5gisZKeMYP6tP>
- **Authentic Contact, Address, Menu & History Status:** `OWNER VERIFICATION REQUIRED` (no facts have been fabricated)

---

## 2. Documentation Directory

```text
MAHALAKSHMI-SWEETS/
│
├── docs/
│   └── source-of-truth/
│       ├── 00_MASTER_SOURCE_OF_TRUTH.md
│       ├── 01_PROJECT_BRIEF.md
│       ├── 02_BRAND_AND_VISUAL_DIRECTION.md
│       ├── 03_SITE_MAP_AND_UX.md
│       ├── 04_MENU_CONTENT_MODEL.md
│       ├── 05_INTERACTION_AND_MOTION.md
│       ├── 06_RESPONSIVE_AND_ACCESSIBILITY.md
│       ├── 07_CONTENT_ASSETS_AND_TRUST.md
│       ├── 08_TECHNICAL_GUARDRAILS.md
│       ├── 09_OWNER_CONTENT_CHECKLIST.md
│       ├── 10_ACCEPTANCE_CRITERIA.md
│       ├── 11_DESIGN_REFERENCE_RESEARCH.md
│       └── 12_PREMIUM_DESIGN_AND_IMPLEMENTATION_BLUEPRINT.md
│
└── README.md
```

---

## 3. Purpose of Each Document

| File | Primary Responsibility | Audience |
| --- | --- | --- |
| [`00_MASTER_SOURCE_OF_TRUTH.md`](docs/source-of-truth/00_MASTER_SOURCE_OF_TRUTH.md) | Supreme governing authority for scope, visual thesis, technical guardrails, skill registry, conflict resolutions, and future agent rules. | All contributors & AI agents (**read first**) |
| [`01_PROJECT_BRIEF.md`](docs/source-of-truth/01_PROJECT_BRIEF.md) | Business objectives, audience profiles, functional/non-functional requirements, success metrics, and explicit out-of-scope boundaries. | Product owner, strategist, engineering lead |
| [`02_BRAND_AND_VISUAL_DIRECTION.md`](docs/source-of-truth/02_BRAND_AND_VISUAL_DIRECTION.md) | Colour palette with verified WCAG 2.2 contrast ratios, Latin + Devanagari typography system, Indian heritage motifs, spatial rules, photography art direction, and UI component styling. | Designer, frontend engineer |
| [`03_SITE_MAP_AND_UX.md`](docs/source-of-truth/03_SITE_MAP_AND_UX.md) | Complete sitemap, navigation structure, homepage section blueprint, user journeys, discovery/filter UX, product detail drawer/modal, inquiry flow, and mobile navigation. | UX architect, frontend engineer |
| [`04_MENU_CONTENT_MODEL.md`](docs/source-of-truth/04_MENU_CONTENT_MODEL.md) | Product and category data schema, verification state model, multi-variant unit pricing structure, illustrative placeholder records (marked unverified), and editorial validation rules. | Content lead, frontend engineer |
| [`05_INTERACTION_AND_MOTION.md`](docs/source-of-truth/05_INTERACTION_AND_MOTION.md) | Motion personality, easing/duration tokens, 11-category choreography plan, single-library conflict resolution, mobile adaptations, GPU performance rules, and `prefers-reduced-motion`. | Motion designer, frontend engineer |
| [`06_RESPONSIVE_AND_ACCESSIBILITY.md`](docs/source-of-truth/06_RESPONSIVE_AND_ACCESSIBILITY.md) | Mobile-first strategy, 6-tier breakpoint matrix, zero-overflow defenses, aspect-ratio resilience, Devanagari scaling, WCAG 2.2 AA requirements, touch ergonomics, and keyboard/dialog specs. | Frontend engineer, QA engineer |
| [`07_CONTENT_ASSETS_AND_TRUST.md`](docs/source-of-truth/07_CONTENT_ASSETS_AND_TRUST.md) | Photography shot specifications, file naming conventions, AVIF/WebP optimization, logo/favicon specs, contact & Google Maps integration rules, trust/provenance, and copyright compliance. | Shop owner, photographer, frontend engineer |
| [`08_TECHNICAL_GUARDRAILS.md`](docs/source-of-truth/08_TECHNICAL_GUARDRAILS.md) | Environment inspection findings, stack evaluation & recommendation, modular architecture, data layer, Core Web Vitals/Lighthouse budgets, SEO & Schema eligibility, security headers, and hosting. | Frontend architect, DevOps |
| [`09_OWNER_CONTENT_CHECKLIST.md`](docs/source-of-truth/09_OWNER_CONTENT_CHECKLIST.md) | Actionable collection sheet for every authentic asset and fact needed from the Mahalakshmi Sweets owner before Phase 4/Launch. | Shop owner, project manager |
| [`10_ACCEPTANCE_CRITERIA.md`](docs/source-of-truth/10_ACCEPTANCE_CRITERIA.md) | Measurable pass/fail launch gates across design, cultural authenticity, catalogue, product details, contact, responsiveness, browsers, motion, performance, accessibility, SEO, and testing. | QA engineer, product owner |
| [`11_DESIGN_REFERENCE_RESEARCH.md`](docs/source-of-truth/11_DESIGN_REFERENCE_RESEARCH.md) | Verified research across heritage Indian sweet brands, contemporary independent mithai boutiques, luxury hospitality benchmarks, typography references, and Adopt/Adapt/Avoid synthesis. | Designer, brand strategist |
| [`12_PREMIUM_DESIGN_AND_IMPLEMENTATION_BLUEPRINT.md`](docs/source-of-truth/12_PREMIUM_DESIGN_AND_IMPLEMENTATION_BLUEPRINT.md) | Complete 18-chapter, 1,000+ non-empty line design & implementation blueprint for **The Indian Mithai Mahal** (reconciled palette, architecture, motion, responsive specs, CMS workflow, and QA matrix). | Full multidisciplinary team |

---

## 4. Authority & Documentation Update Rules

1. **Precedence Hierarchy:** If any statement in documents `01`–`11` or this `README.md` conflicts with `00_MASTER_SOURCE_OF_TRUTH.md`, **`00_MASTER_SOURCE_OF_TRUTH.md` wins** until formally amended.
2. **Mandatory Pre-Read:** Every future developer or AI implementation agent must read `00_MASTER_SOURCE_OF_TRUTH.md` in full before writing code, installing packages, or proposing architectural changes.
3. **Owner Data Verification Rule:** Placeholder fields marked `OWNER VERIFICATION REQUIRED` may only be replaced with authentic information explicitly supplied and confirmed by the shop owner. Update both `09_OWNER_CONTENT_CHECKLIST.md` and the affected specification document (plus `04_MENU_CONTENT_MODEL.md` / `07_CONTENT_ASSETS_AND_TRUST.md`) in the same change.
4. **Change Control:** Every substantive scope, palette, typography, stack, or motion decision change must:
   - Be recorded in the **Change Log** table of `00_MASTER_SOURCE_OF_TRUTH.md`.
   - Bump the `Document Version` / `Last Updated` metadata on every modified file.
   - Re-verify cross-references and WCAG contrast ratios if colour or type tokens change.
5. **No Silent Scope Creep:** Features explicitly excluded in `00_MASTER_SOURCE_OF_TRUTH.md` and `01_PROJECT_BRIEF.md` (cart, checkout, payments, accounts, admin CMS, fake reviews) require explicit owner approval before entering any document or codebase.

---

## 5. Future Implementation Phases

| Phase | Name | Entry Prerequisite | Key Deliverable | Status |
| --- | --- | --- | --- | --- |
| **Phase 1** | Documentation Foundation | User brief received | Complete 13-file Markdown documentation suite | **Complete — Waiting for User Approval** |
| **Phase 2** | Stack Confirmation & Design System | User approves Phase 1 docs + confirms tech stack (`08`) | Scaffolded project, design tokens, font setup, core layout shell, base UI primitives | Not Started |
| **Phase 3** | Interactive Catalogue & Motion | Phase 2 approved | Hero, About shell, filterable Catalogue, Product Detail modal/drawer, Contact section, motion system (still clearly flagged with dev placeholders if owner assets pending) | Not Started |
| **Phase 4** | Authentic Content Integration & Verification | Owner completes P0 items in `09_OWNER_CONTENT_CHECKLIST.md` | Real logo, menu, photography, prices, contact, Google Maps verified; full QA (`10`) including Playwright, DevTools MCP, axe, Lighthouse CI | Not Started |
| **Phase 5** | Pre-Launch Sign-Off & Deployment | All `10_ACCEPTANCE_CRITERIA.md` gates pass | Production build deployed to static host/CDN with security headers, sitemap, canonical URLs, and post-launch smoke test | Not Started |

---

## 6. How to Begin Phase 2

Do **not** begin coding automatically. When ready to start Phase 2:

1. Review and approve the recommendations in [`00_MASTER_SOURCE_OF_TRUTH.md`](docs/source-of-truth/00_MASTER_SOURCE_OF_TRUTH.md) and confirm the preferred stack from [`08_TECHNICAL_GUARDRAILS.md`](docs/source-of-truth/08_TECHNICAL_GUARDRAILS.md).
2. Share any already-available owner items from [`09_OWNER_CONTENT_CHECKLIST.md`](docs/source-of-truth/09_OWNER_CONTENT_CHECKLIST.md) (especially logo, confirmed Google Maps details, phone, email, and initial sweets list).
3. Explicitly instruct the next phase agent to begin **Phase 2 only** after reading `00_MASTER_SOURCE_OF_TRUTH.md`.
