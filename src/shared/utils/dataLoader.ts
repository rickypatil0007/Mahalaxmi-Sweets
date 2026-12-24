import { getImage } from "astro:assets";
import businessRaw from "@/content/site/business.json";
import categoriesRaw from "@/content/catalogue/categories.json";
import collectionsRaw from "@/content/catalogue/collections.json";
import sweetsRaw from "@/content/catalogue/sweets.json";
import farsanRaw from "@/content/catalogue/farsan.json";
import {
  BusinessSchema,
  CategorySchema,
  CollectionSchema,
  FarsanItemSchema,
  SweetProductSchema,
  type BusinessInfo,
  type CategoryRecord,
  type CollectionRecord,
  type FarsanItem,
  type SweetCardDTO,
  type SweetProduct,
} from "@/shared/schemas/siteSchemas";
import { getMediaAsset } from "@/shared/utils/mediaRegistry";

/**
 * Preview mode flag:
 * - Defaults to `true` for local design preview / QA builds so the complete
 *   catalogue, filters, search, modals, and /sweets/[slug]/ routes are usable
 *   while every unverified record stays unmistakably disclosed.
 * - Set `PUBLIC_SHOW_PREVIEW_CATALOGUE=false` at verified production launch to
 *   exclude all non-verified entries automatically.
 */
export function isPreviewCatalogueEnabled(): boolean {
  const flag =
    (typeof import.meta !== "undefined" && import.meta.env?.PUBLIC_SHOW_PREVIEW_CATALOGUE) ??
    process.env.PUBLIC_SHOW_PREVIEW_CATALOGUE;
  if (flag === "false" || flag === "0") return false;
  return true;
}

export function loadBusinessInfo(): BusinessInfo {
  return BusinessSchema.parse(businessRaw);
}

export function loadCategories(): CategoryRecord[] {
  const parsed = categoriesRaw.map((item) => CategorySchema.parse(item));
  const ids = new Set<string>();
  for (const cat of parsed) {
    if (ids.has(cat.id)) {
      throw new Error(`Duplicate category id detected: ${cat.id}`);
    }
    ids.add(cat.id);
  }
  const showPreview = isPreviewCatalogueEnabled();
  return parsed
    .filter((cat) => {
      if (!cat.isActive) return false;
      if (cat.verificationStatus === "draft_hidden") return false;
      if (!showPreview && cat.verificationStatus !== "verified") return false;
      return true;
    })
    .sort((a, b) => a.sortOrder - b.sortOrder);
}

export function loadCollections(): CollectionRecord[] {
  const parsed = collectionsRaw.map((item) => CollectionSchema.parse(item));
  const showPreview = isPreviewCatalogueEnabled();
  return parsed
    .filter((col) => {
      if (col.verificationStatus === "draft_hidden") return false;
      if (!showPreview && col.verificationStatus !== "verified") return false;
      return true;
    })
    .sort((a, b) => a.sortOrder - b.sortOrder);
}

export function loadRawSweets(): SweetProduct[] {
  const allCategories = categoriesRaw.map((c) => CategorySchema.parse(c));
  const categoryIds = new Set(allCategories.map((c) => c.id));
  const allCollections = collectionsRaw.map((c) => CollectionSchema.parse(c));
  const collectionIds = new Set(allCollections.map((c) => c.id));

  const parsed = sweetsRaw.map((item) => SweetProductSchema.parse(item));
  const seenIds = new Set<string>();
  const seenSlugs = new Set<string>();

  for (const sweet of parsed) {
    if (seenIds.has(sweet.id)) throw new Error(`Duplicate sweet id: ${sweet.id}`);
    if (seenSlugs.has(sweet.slug)) throw new Error(`Duplicate sweet slug: ${sweet.slug}`);
    seenIds.add(sweet.id);
    seenSlugs.add(sweet.slug);

    if (!categoryIds.has(sweet.categoryId)) {
      throw new Error(`Sweet ${sweet.id} references unknown categoryId: ${sweet.categoryId}`);
    }
    for (const colId of sweet.collectionIds) {
      if (!collectionIds.has(colId)) {
        throw new Error(`Sweet ${sweet.id} references unknown collectionId: ${colId}`);
      }
    }
    const defaults = sweet.pricing.variants.filter((v) => v.isDefaultDisplay);
    if (defaults.length !== 1) {
      throw new Error(
        `Sweet ${sweet.id} must have exactly 1 isDefaultDisplay variant (found ${defaults.length})`,
      );
    }
  }

  const showPreview = isPreviewCatalogueEnabled();
  return parsed
    .filter((s) => {
      if (s.verificationStatus === "draft_hidden") return false;
      if (!showPreview && s.verificationStatus !== "verified") return false;
      return true;
    })
    .sort((a, b) => a.sortOrder - b.sortOrder);
}

export function loadFarsanItems(): FarsanItem[] {
  const parsed = farsanRaw.map((item) => FarsanItemSchema.parse(item));
  const showPreview = isPreviewCatalogueEnabled();
  return parsed.filter((item) => {
    if (item.verificationStatus === "draft_hidden") return false;
    if (!showPreview && item.verificationStatus !== "verified") return false;
    return true;
  });
}

export async function loadSweetCardDTOs(): Promise<SweetCardDTO[]> {
  const sweets = loadRawSweets();
  const categories = loadCategories();
  const categoryNameMap = new Map(categories.map((c) => [c.id, c.name]));

  return Promise.all(
    sweets.map(async (sweet) => {
      const meta = getMediaAsset(sweet.media.assetKey);
      let imageSrc: string | null = null;
      let imageWidth: number | null = null;
      let imageHeight: number | null = null;

      if (meta) {
        const optimized = await getImage({
          src: meta,
          width: 900,
          format: "webp",
          quality: 82,
        });
        imageSrc = optimized.src;
        imageWidth = optimized.attributes.width ? Number(optimized.attributes.width) : meta.width;
        imageHeight = optimized.attributes.height ? Number(optimized.attributes.height) : meta.height;
      }

      return {
        ...sweet,
        categoryName: categoryNameMap.get(sweet.categoryId) ?? "Sweets",
        imageSrc,
        imageWidth,
        imageHeight,
      };
    }),
  );
}
