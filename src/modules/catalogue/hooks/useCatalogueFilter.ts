import { useEffect, useMemo, useState } from "react";
import type { CategoryRecord, SweetCardDTO } from "@/shared/schemas/siteSchemas";

export function useCatalogueFilter(
  products: SweetCardDTO[],
  categories: CategoryRecord[],
) {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Listen for collection pavilion cross-section filter jumps
  useEffect(() => {
    const handler = (event: Event) => {
      const custom = event as CustomEvent<{ categoryId?: string }>;
      const target = custom.detail?.categoryId;
      if (!target) return;
      const exists = categories.some((c) => c.id === target);
      if (exists || target === "all") {
        setActiveCategory(target);
        setSearchQuery("");
      } else {
        setActiveCategory("all");
      }
    };
    window.addEventListener("mithai:select-category", handler);
    return () => window.removeEventListener("mithai:select-category", handler);
  }, [categories]);

  const availableCategories = useMemo(() => {
    const counts = new Map<string, number>();
    for (const item of products) {
      counts.set(item.categoryId, (counts.get(item.categoryId) ?? 0) + 1);
    }
    return categories
      .filter((cat) => (counts.get(cat.id) ?? 0) > 0)
      .map((cat) => ({ ...cat, count: counts.get(cat.id) ?? 0 }));
  }, [products, categories]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((item) => {
      const matchesCategory =
        activeCategory === "all" || item.categoryId === activeCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      const haystack = [
        item.name,
        item.nameDevanagari ?? "",
        item.categoryName,
        item.shortDescription,
        item.texture.primary,
        ...item.texture.tags,
        ...item.tasteProfile.tags,
        ...(item.ingredients.verified ? item.ingredients.main : []),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [products, activeCategory, searchQuery]);

  const clearFilters = () => {
    setActiveCategory("all");
    setSearchQuery("");
  };

  const hasActiveFilter =
    activeCategory !== "all" || searchQuery.trim().length > 0;

  return {
    activeCategory,
    setActiveCategory,
    searchQuery,
    setSearchQuery,
    availableCategories,
    filteredProducts,
    clearFilters,
    hasActiveFilter,
  };
}
