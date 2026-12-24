# 04 — Menu Content Model

> **Parent Authority:** [`00_MASTER_SOURCE_OF_TRUTH.md`](00_MASTER_SOURCE_OF_TRUTH.md)  
> **Document Version:** 1.0  
> **Last Updated:** 2026-12-24  
> **Critical Rule:** **ALL sweet names, categories, descriptions, ingredients, allergens, prices, units, and availability statuses in this document are illustrative structural placeholders marked `OWNER VERIFICATION REQUIRED`.** Never treat them as Mahalakshmi Sweets' confirmed menu.

---

## 1. Content Modeling Philosophy

1. **Single Structured Source:** In Phase 2+, all sweets live in one validated data file/collection (e.g., `src/content/catalogue/sweets.json` or Astro Content Collection — see `08_TECHNICAL_GUARDRAILS.md`). Zero hardcoded product strings scattered across JSX components.
2. **Explicit Provenance:** Every product record carries a `verificationStatus` field so automated checks and builds can block unverified placeholders from accidentally reaching production.
3. **Catalogue-Only Honesty:** Price structures communicate **reference pricing by unit** — no inventory counts, SKU cart IDs, checkout taxes, or shipping fields.
4. **Nullable Unverified Fields:** Missing shop facts use `null` or empty arrays `[]` rather than fabricated guesses (`"price": null`, never `"price": 450` pretending it is real).

---

## 2. Verification Status Enum

| Value | Meaning | Visible in Dev/Staging? | Allowed in Production Launch? |
| --- | --- | --- | --- |
| `"verified"` | Confirmed in writing/photo by Mahalakshmi Sweets owner. | Yes | **Yes** |
| `"owner_verification_required"` | Placeholder or draft awaiting owner confirmation. | Yes (with dev watermark/badge) | **NO — Build Gate Blocks** |
| `"draft_hidden"` | Work-in-progress entry not ready even for preview. | Hidden unless preview flag set | **NO — Excluded** |

---

## 3. Category Taxonomy Model

### Schema Fields (`CategoryRecord`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` (kebab-case) | Yes | Stable unique key (e.g., `"milk-sweets"`). Never use array index as key. |
| `name` | `string` | Yes | Display name shown in filter tab and section labels. |
| `nameDevanagari` | `string \| null` | No | Optional verified Devanagari label (only when confirmed). |
| `description` | `string \| null` | No | Brief 1-sentence editorial subtitle for the category. |
| `sortOrder` | `number` | Yes | Deterministic tab order starting from `1`. |
| `isActive` | `boolean` | Yes | Toggle category visibility without deleting records. |
| `verificationStatus` | enum | Yes | `"verified" \| "owner_verification_required" \| "draft_hidden"`. |

### Illustrative Possible Categories *(Unconfirmed Examples Only)*

| Example `id` | Example Label | Status |
| --- | --- | --- |
| `milk-sweets` | Milk Sweets | `OWNER VERIFICATION REQUIRED` |
| `dry-fruit-sweets` | Dry Fruit Sweets | `OWNER VERIFICATION REQUIRED` |
| `bengali-sweets` | Bengali Sweets | `OWNER VERIFICATION REQUIRED` |
| `traditional-mithai` | Traditional Indian Mithai | `OWNER VERIFICATION REQUIRED` |
| `laddu-collection` | Laddu Collection | `OWNER VERIFICATION REQUIRED` |
| `festive-specialities` | Festive Specialities | `OWNER VERIFICATION REQUIRED` |

*Replace completely with Mahalakshmi Sweets' actual counter categories upon owner confirmation (`09`).*

---

## 4. Product Data Model (`SweetProduct`)

| Field Path | Type | Required | Validation / Notes |
| --- | --- | --- | --- |
| `id` | `string` | Yes | Unique stable ID, format `MS-001` (immutable even if name changes). |
| `slug` | `string` | Yes | URL-safe kebab-case slug for `?sweet=<slug>` deep-links and asset names (e.g., `example-kaju-katli`). |
| `name` | `string` | Yes | Official sweet display name as used by the shop. |
| `nameDevanagari` | `string \| null` | No | Optional verified Devanagari name (exact owner script). |
| `categoryId` | `string` | Yes | Foreign key referencing an active `CategoryRecord.id`. |
| `shortDescription` | `string` | Yes | Concise card copy (target `60–115` chars; fits cleanly in 2 lines). Concrete sensory words — no AI clichés ("elevate", "unleash", "seamless"). |
| `fullDescription` | `string` | Yes | Detailed modal narrative (`180–420` chars) explaining what the sweet is and how it is traditionally presented — zero unverified craft/origin claims. |
| `tasteProfile` | `object` | Yes | `{ summary: string, tags: string[], sweetnessLevel: "mild" \| "balanced" \| "rich" \| null }` — `sweetnessLevel` only when owner confirms. |
| `texture` | `object` | Yes | `{ primary: string, tags: string[], description: string \| null }` — e.g., soft, creamy, granular, flaky, crunchy, chewy, syrupy. |
| `ingredients` | `object` | Yes | `{ main: string[], verified: boolean, note: string \| null }`. Keep `main: []` and `verified: false` if unconfirmed. |
| `dietaryAndAllergens` | `object` | Yes | `{ isVegetarian: boolean \| null, containsNuts: boolean \| null, containsDairy: boolean \| null, containsGluten: boolean \| null, containsSugarFreeOption: boolean \| null, allergenNote: string \| null }`. **Never assume `false`!** Unknown = `null`. |
| `media` | `object` | Yes | `{ primary: ImageAsset, gallery: ImageAsset[] }`. Each `ImageAsset`: `{ src: string \| null, alt: string, width: number \| null, height: number \| null, aspectRatio: "4:3" \| "4:5" \| "1:1", status: "verified" \| "pending_photo" }`. |
| `pricing` | `object` | Yes | `{ currency: "INR", displayNote: string \| null, variants: PriceVariant[] }`. Each `PriceVariant`: `{ unitLabel: string, amount: number \| null, isDefaultDisplay: boolean, notes: string \| null }`. Examples of `unitLabel`: `"Per Piece"`, `"250 g"`, `"500 g"`, `"1 kg"`, `"Box of 6"` (owner-confirmed only!). |
| `availability` | `object` | Yes | `{ status: "available" \| "seasonal" \| "made_to_order" \| "limited" \| "temporarily_unavailable" \| "unverified", seasonOrLeadTime: string \| null }`. |
| `specialInfo` | `object` | Yes | `{ isSignatureHighlight: boolean, isFestiveSpecial: boolean, shelfLife: string \| null, storageAdvice: string \| null, servingSuggestion: string \| null, advanceOrderNote: string \| null }`. |
| `sortOrder` | `number` | Yes | Display ordering inside category / All grid. |
| `lastVerifiedAt` | `string \| null` | Yes | ISO date (`YYYY-MM-DD`) when owner last confirmed price & ingredients; `null` until verified. |
| `verificationStatus` | enum | Yes | `"verified" \| "owner_verification_required" \| "draft_hidden"`. |

---

## 5. Illustrative Placeholder Data Examples (NOT Real Shop Data)

> **WARNING:** The JSON below demonstrates exact schema shape **only**. All values are placeholders (`amount: null`, `verificationStatus: "owner_verification_required"`, `src: null`) so future developers never confuse sample shapes with authentic Mahalakshmi Sweets offerings.

```json
{
  "categories": [
    {
      "id": "dry-fruit-sweets",
      "name": "Dry Fruit Sweets",
      "nameDevanagari": null,
      "description": "OWNER VERIFICATION REQUIRED — confirm if this category exists on the shop menu.",
      "sortOrder": 1,
      "isActive": true,
      "verificationStatus": "owner_verification_required"
    },
    {
      "id": "laddu-collection",
      "name": "Laddu Collection",
      "nameDevanagari": null,
      "description": "OWNER VERIFICATION REQUIRED — confirm if this category exists on the shop menu.",
      "sortOrder": 2,
      "isActive": true,
      "verificationStatus": "owner_verification_required"
    },
    {
      "id": "milk-sweets",
      "name": "Milk Sweets",
      "nameDevanagari": null,
      "description": "OWNER VERIFICATION REQUIRED — confirm if this category exists on the shop menu.",
      "sortOrder": 3,
      "isActive": true,
      "verificationStatus": "owner_verification_required"
    }
  ],
  "products": [
    {
      "id": "MS-SAMPLE-001",
      "slug": "placeholder-kaju-katli",
      "name": "Kaju Katli (Sample Placeholder)",
      "nameDevanagari": null,
      "categoryId": "dry-fruit-sweets",
      "shortDescription": "OWNER VERIFICATION REQUIRED — illustrative example: diamond-cut cashew sweet with a smooth, delicately sweet finish.",
      "fullDescription": "OWNER VERIFICATION REQUIRED — replace with confirmed Mahalakshmi Sweets description explaining preparation style, sweetness, and presentation.",
      "tasteProfile": {
        "summary": "OWNER VERIFICATION REQUIRED",
        "tags": ["Nutty", "Mildly Sweet"],
        "sweetnessLevel": null
      },
      "texture": {
        "primary": "Smooth & Fudgy",
        "tags": ["Smooth", "Melt-in-mouth"],
        "description": "OWNER VERIFICATION REQUIRED — confirm exact shop texture notes."
      },
      "ingredients": {
        "main": [],
        "verified": false,
        "note": "OWNER VERIFICATION REQUIRED — do not publish ingredient claims until confirmed by owner."
      },
      "dietaryAndAllergens": {
        "isVegetarian": null,
        "containsNuts": null,
        "containsDairy": null,
        "containsGluten": null,
        "containsSugarFreeOption": null,
        "allergenNote": "OWNER VERIFICATION REQUIRED — confirm exact allergens (e.g., cashews, milk solids, silver leaf)."
      },
      "media": {
        "primary": {
          "src": null,
          "alt": "Placeholder photograph slot awaiting verified Mahalakshmi Sweets product photography",
          "width": 1200,
          "height": 900,
          "aspectRatio": "4:3",
          "status": "pending_photo"
        },
        "gallery": []
      },
      "pricing": {
        "currency": "INR",
        "displayNote": "Reference price — OWNER VERIFICATION REQUIRED",
        "variants": [
          { "unitLabel": "250 g", "amount": null, "isDefaultDisplay": false, "notes": "OWNER VERIFICATION REQUIRED" },
          { "unitLabel": "500 g", "amount": null, "isDefaultDisplay": true, "notes": "OWNER VERIFICATION REQUIRED" },
          { "unitLabel": "1 kg", "amount": null, "isDefaultDisplay": false, "notes": "OWNER VERIFICATION REQUIRED" }
        ]
      },
      "availability": {
        "status": "unverified",
        "seasonOrLeadTime": null
      },
      "specialInfo": {
        "isSignatureHighlight": false,
        "isFestiveSpecial": false,
        "shelfLife": null,
        "storageAdvice": null,
        "servingSuggestion": null,
        "advanceOrderNote": null
      },
      "sortOrder": 1,
      "lastVerifiedAt": null,
      "verificationStatus": "owner_verification_required"
    },
    {
      "id": "MS-SAMPLE-002",
      "slug": "placeholder-motichoor-laddu",
      "name": "Motichoor Laddu (Sample Placeholder)",
      "nameDevanagari": null,
      "categoryId": "laddu-collection",
      "shortDescription": "OWNER VERIFICATION REQUIRED — illustrative example: soft, fine-pearled festive laddus with warm aromatic sweetness.",
      "fullDescription": "OWNER VERIFICATION REQUIRED — replace with confirmed shop copy detailing ingredients, aroma, and festive availability.",
      "tasteProfile": {
        "summary": "OWNER VERIFICATION REQUIRED",
        "tags": ["Sweet", "Aromatic"],
        "sweetnessLevel": null
      },
      "texture": {
        "primary": "Soft & Granular",
        "tags": ["Soft", "Fine-pearled"],
        "description": "OWNER VERIFICATION REQUIRED"
      },
      "ingredients": {
        "main": [],
        "verified": false,
        "note": "OWNER VERIFICATION REQUIRED"
      },
      "dietaryAndAllergens": {
        "isVegetarian": null,
        "containsNuts": null,
        "containsDairy": null,
        "containsGluten": null,
        "containsSugarFreeOption": null,
        "allergenNote": "OWNER VERIFICATION REQUIRED"
      },
      "media": {
        "primary": {
          "src": null,
          "alt": "Placeholder photograph slot awaiting verified Mahalakshmi Sweets product photography",
          "width": 1200,
          "height": 900,
          "aspectRatio": "4:3",
          "status": "pending_photo"
        },
        "gallery": []
      },
      "pricing": {
        "currency": "INR",
        "displayNote": "Reference price — OWNER VERIFICATION REQUIRED",
        "variants": [
          { "unitLabel": "Per Piece", "amount": null, "isDefaultDisplay": false, "notes": "OWNER VERIFICATION REQUIRED" },
          { "unitLabel": "500 g", "amount": null, "isDefaultDisplay": true, "notes": "OWNER VERIFICATION REQUIRED" },
          { "unitLabel": "1 kg", "amount": null, "isDefaultDisplay": false, "notes": "OWNER VERIFICATION REQUIRED" }
        ]
      },
      "availability": {
        "status": "unverified",
        "seasonOrLeadTime": null
      },
      "specialInfo": {
        "isSignatureHighlight": false,
        "isFestiveSpecial": false,
        "shelfLife": null,
        "storageAdvice": null,
        "servingSuggestion": null,
        "advanceOrderNote": null
      },
      "sortOrder": 1,
      "lastVerifiedAt": null,
      "verificationStatus": "owner_verification_required"
    }
  ]
}
```

### Additional Illustrative Sweet Examples (Names Only — All Unconfirmed)
Examples referenced solely for photography & template edge-case testing (not confirmed as sold by Mahalakshmi Sweets):
- *Besan Laddu* (dense/roasted/crumbly texture test)
- *Gulab Jamun* (warm syrupy/soft, often sold per piece & by weight)
- *Rasmalai* (chilled creamy Bengali sweet, per-piece/cup unit test)
- *Kesar Peda* (compact milk sweet, saffron-toned photography test)
- *Milk Cake* (caramelized granular block sweet)
- *Soan Papdi* (flaky airy texture test)
- *Regional Mithai* (`OWNER VERIFICATION REQUIRED` — confirm if regional specialities like *Mysore Pak*, *Dharwad Peda*, *Modak*, *Balushahi*, *Ghewar*, *Sandesh*, or *Amrakhand* belong on the menu)

---

## 6. Price Formatting & Display Rules

- Format confirmed INR values cleanly using Indian numbering locale (`Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 })` — e.g., `₹1,200` when decimals are absent).
- Always render price paired with its explicit `unitLabel` (e.g., `₹XXX / 500 g`).
- Exactly **one** variant per product may set `isDefaultDisplay: true` (shown on the catalogue card summary); all verified variants appear inside the Product Detail modal/drawer.
- If a seasonal sweet's price fluctuates or is inquiry-only (`amount: null` with owner permission), display `"Price on inquiry"` — **never** `"₹0"` or `"Free"`.

---

## 7. Build-Time Schema Validation Rules (For Phase 2+)

Validate the catalogue JSON with a strict schema validator (e.g., Zod / Astro Content Collections):
1. All `id` and `slug` values are globally unique.
2. Every `product.categoryId` resolves to an existing `category.id`.
3. Every `verified` product has: non-empty `shortDescription`, non-empty `fullDescription`, `media.primary.status === "verified"` with non-null `src` matching an existing file in disk/assets, `lastVerifiedAt !== null`, and either verified pricing or explicit owner-approved `"Price on inquiry"`.
4. Production build mode **fails loudly** (or strips entries with explicit warning) if any rendered item still has `verificationStatus === "owner_verification_required"` — preventing accidental launch of placeholder prices or ingredients.
5. Zero duplicate `isDefaultDisplay: true` variants within one product.
6. Zero emojis allowed in `name`, `shortDescription`, `fullDescription`, `tags`, or `alt`.

---

## 8. Future Content Update Workflow

1. Owner sends menu/price/photo update (spreadsheet, WhatsApp notes, or revised `09_OWNER_CONTENT_CHECKLIST.md`).
2. Developer updates the single typed catalogue data file and places optimized images per `07_CONTENT_ASSETS_AND_TRUST.md`.
3. Run schema validation + visual card check (`10_ACCEPTANCE_CRITERIA.md`) + rebuild/redeploy static site.
4. Update `lastVerifiedAt` date on every modified product.
