import { z } from "zod";

export const VerificationStatusSchema = z.enum([
  "verified",
  "owner_verification_required",
  "draft_hidden",
]);

export type VerificationStatus = z.infer<typeof VerificationStatusSchema>;

export const HoursRowSchema = z.object({
  days: z.string().min(1),
  hours: z.string().min(1),
});

export const BusinessSchema = z.object({
  name: z.string().min(2),
  nameDevanagari: z.string().nullable().default(null),
  tagline: z.string().min(2),
  catalogueDescription: z.string().min(20),
  aboutParagraphs: z.array(z.string().min(20)).min(1),
  googleMapsUrl: z.url(),
  googleMapsEmbedUrl: z.url().nullable().default(null),
  googleMapsVerified: z.boolean().default(false),
  telephone: z.string().nullable().default(null),
  telephoneDisplay: z.string().nullable().default(null),
  telephoneIsDemo: z.boolean().default(true),
  email: z.email().nullable().default(null),
  emailIsPlaceholder: z.boolean().default(false),
  whatsappNumber: z.string().nullable().default(null),
  address: z.string().nullable().default(null),
  hours: z.array(HoursRowSchema).default([]),
  fssaiNumber: z.string().nullable().default(null),
  verificationStatus: VerificationStatusSchema,
  lastVerifiedAt: z.string().nullable().default(null),
});

export type BusinessInfo = z.infer<typeof BusinessSchema>;

export const CategorySchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  name: z.string().min(2),
  nameDevanagari: z.string().nullable().default(null),
  description: z.string().nullable().default(null),
  sortOrder: z.number().int().positive(),
  isActive: z.boolean(),
  verificationStatus: VerificationStatusSchema,
});

export type CategoryRecord = z.infer<typeof CategorySchema>;

export const CollectionSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  title: z.string().min(2),
  subtitle: z.string().nullable().default(null),
  description: z.string().min(10),
  targetCategoryId: z.string().min(1),
  assetKey: z.string().min(1),
  sortOrder: z.number().int().positive(),
  verificationStatus: VerificationStatusSchema,
});

export type CollectionRecord = z.infer<typeof CollectionSchema>;

export const PriceVariantSchema = z.object({
  unitLabel: z.string().min(1),
  amount: z.number().nonnegative().nullable(),
  isDefaultDisplay: z.boolean(),
  notes: z.string().nullable().default(null),
});

export type PriceVariant = z.infer<typeof PriceVariantSchema>;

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

export type SweetProduct = z.infer<typeof SweetProductSchema>;

export const FarsanItemSchema = z.object({
  id: z.string().regex(/^FR-/),
  slug: z.string().regex(/^[a-z0-9-]+$/),
  name: z.string().min(2),
  categoryLabel: z.string().min(2),
  shortDescription: z.string().min(20).max(220),
  textureTag: z.string().min(2),
  tasteTag: z.string().min(2),
  assetKey: z.string().min(1),
  alt: z.string().min(10),
  mediaOrigin: z.enum(["verified_shop_photo", "illustrative_editorial", "placeholder"]),
  verificationStatus: VerificationStatusSchema,
});

export type FarsanItem = z.infer<typeof FarsanItemSchema>;

/** Serializable DTO passed into React islands with resolved image URLs. */
export interface SweetCardDTO extends SweetProduct {
  categoryName: string;
  imageSrc: string | null;
  imageWidth: number | null;
  imageHeight: number | null;
}
