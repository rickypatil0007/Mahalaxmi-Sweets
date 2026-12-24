import { useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { MagnifyingGlassIcon, XIcon } from "@phosphor-icons/react";
import type {
  BusinessInfo,
  CategoryRecord,
  SweetCardDTO,
} from "@/shared/schemas/siteSchemas";
import { EASE_SILK_OUT, SPRING_TACTILE } from "@/shared/motion/motionTokens";
import { cn } from "@/shared/utils/formatters";
import { LotusMark } from "@/shared/components/LotusMark";
import { useCatalogueFilter } from "../hooks/useCatalogueFilter";
import { ProductCard } from "./ProductCard";
import { ProductQuickView } from "./ProductQuickView";

interface CatalogueIslandProps {
  products: SweetCardDTO[];
  categories: CategoryRecord[];
  business: BusinessInfo;
  isPreviewMode: boolean;
}

export function CatalogueIsland({
  products,
  categories,
  business,
  isPreviewMode,
}: CatalogueIslandProps) {
  const {
    activeCategory,
    setActiveCategory,
    searchQuery,
    setSearchQuery,
    availableCategories,
    filteredProducts,
    clearFilters,
    hasActiveFilter,
  } = useCatalogueFilter(products, categories);

  const [selectedProduct, setSelectedProduct] = useState<SweetCardDTO | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const handleOpenQuickView = (
    product: SweetCardDTO,
    triggerEl: HTMLButtonElement | null,
  ) => {
    triggerRef.current = triggerEl;
    setSelectedProduct(product);
  };

  const handleCloseQuickView = () => {
    setSelectedProduct(null);
    window.setTimeout(() => {
      triggerRef.current?.focus();
    }, 30);
  };

  // Strict Verified Production Mode with Zero Verified Products Yet
  if (products.length === 0) {
    return (
      <div className="bezel-outer max-w-[760px] mx-auto">
        <div className="bezel-inner flex flex-col items-center text-center px-6 py-12 sm:px-12 sm:py-16">
          <LotusMark className="w-11 h-11 mb-4" />
          <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#805F1E]">
            Menu Confirmation in Progress
          </p>
          <h3 className="mt-2 font-display text-[clamp(1.75rem,3vw,2.4rem)] font-medium text-[#3C1019]">
            Our Verified Sweets Catalogue Is Being Finalised
          </h3>
          <p className="mt-3 max-w-[52ch] text-[15px] leading-[1.65] text-[#5E4A43]">
            To keep every product description, ingredient note, and price completely accurate, Mahalakshmi Sweets publishes items only after direct confirmation from the shop.
          </p>
          <a
            href="#contact"
            className="press-tactile mt-7 inline-flex min-h-[48px] items-center justify-center rounded-full bg-[#641B25] px-7 py-2.5 text-[14px] font-medium text-[#FFFFFF] hover:bg-[#3C1019]"
          >
            Contact the Shop
          </a>
        </div>
      </div>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="w-full min-w-0">
        {/* Transparent Preview Notice Banner */}
        {isPreviewMode && (
          <div className="mb-8 rounded-[16px] border border-[#C6A15B]/45 bg-[#F3E8D4]/85 px-4 py-3.5 sm:px-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-[13px] text-[#30231F]">
            <p className="leading-[1.5]">
              <strong className="font-semibold text-[#3C1019]">
                Design Preview Catalogue:
              </strong>{" "}
              Entries below are illustrative mithai archetypes demonstrating layout, search, filtering, and detail pages. Official menu items, ingredients, and prices remain{" "}
              <span className="font-semibold text-[#74551A]">
                OWNER VERIFICATION REQUIRED
              </span>
              .
            </p>
          </div>
        )}

        {/* Search & Category Control Bar */}
        <div className="flex flex-col gap-5 mb-8 lg:mb-10 min-w-0">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 min-w-0">
            {/* Search Input */}
            <div className="relative w-full md:max-w-[380px] min-w-0">
              <label htmlFor="mithai-search" className="sr-only">
                Search sweets by name, category, taste, or texture
              </label>
              <MagnifyingGlassIcon
                size={18}
                weight="light"
                aria-hidden="true"
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#5E4A43]"
              />
              <input
                id="mithai-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by sweet name, taste, or texture..."
                className="h-12 w-full rounded-full border border-[#E3D3B7] bg-[#F3E8D4]/65 pl-11 pr-12 text-[15px] text-[#30231F] placeholder:text-[#5E4A43]/80 transition-colors focus:border-[#641B25] focus:bg-[#FBF5E9] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#174C42]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search query"
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full text-[#5E4A43] hover:bg-[#E3D3B7]/60 hover:text-[#3C1019] cursor-pointer"
                >
                  <XIcon size={16} weight="light" aria-hidden="true" />
                </button>
              )}
            </div>

            {/* Result Status & Clear Trigger */}
            <div className="flex items-center justify-between md:justify-end gap-4 min-w-0">
              <p
                aria-live="polite"
                className="text-[13px] font-medium text-[#5E4A43] tabular-nums"
                data-testid="catalogue-count"
              >
                Showing {filteredProducts.length}{" "}
                {filteredProducts.length === 1 ? "entry" : "entries"}
                {activeCategory !== "all"
                  ? ` in ${availableCategories.find((c) => c.id === activeCategory)?.name ?? "Category"}`
                  : ""}
              </p>

              {hasActiveFilter && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="press-tactile inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#641B25]/30 px-4 text-[13px] font-medium text-[#641B25] hover:border-[#641B25] hover:bg-[#F3E8D4] cursor-pointer shrink-0"
                >
                  <XIcon size={14} weight="light" aria-hidden="true" />
                  <span>Clear Filters</span>
                </button>
              )}
            </div>
          </div>

          {/* Category Filter Tabs (Horizontal Scroll Rail on Mobile, Wrapped on Desktop) */}
          <div className="relative -mx-4 px-4 sm:mx-0 sm:px-0 min-w-0">
            <div
              className="chip-rail flex items-center gap-2 overflow-x-auto pb-1.5 sm:flex-wrap sm:overflow-visible snap-x snap-proximity"
              role="group"
              aria-label="Filter sweets by category"
            >
              {[
                { id: "all", name: "All Sweets", count: products.length },
                ...availableCategories.map((c) => ({
                  id: c.id,
                  name: c.name,
                  count: c.count,
                })),
              ].map((tab) => {
                const isActive = activeCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={(e) => {
                      setActiveCategory(tab.id);
                      e.currentTarget.scrollIntoView({
                        inline: "nearest",
                        block: "nearest",
                        behavior: "smooth",
                      });
                    }}
                    className={cn(
                      "relative snap-start press-tactile inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full px-4 sm:px-5 py-2 text-[13px] font-medium whitespace-nowrap border cursor-pointer transition-colors",
                      isActive
                        ? "border-[#641B25] text-[#FFFFFF]"
                        : "border-[#E3D3B7] bg-[#F3E8D4]/60 text-[#30231F] hover:border-[#C6A15B] hover:bg-[#F3E8D4]",
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeCategoryPill"
                        transition={SPRING_TACTILE}
                        className="absolute inset-0 -z-0 rounded-full bg-[#641B25]"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{tab.name}</span>
                    <span
                      className={cn(
                        "relative z-10 text-[11px] tabular-nums",
                        isActive ? "text-[#E1C68D]" : "text-[#5E4A43]",
                      )}
                    >
                      {tab.count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Product Grid or Graceful Empty State */}
        <AnimatePresence mode="wait">
          {filteredProducts.length > 0 ? (
            <motion.div
              key={`${activeCategory}-${searchQuery.trim().toLowerCase()}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.28, ease: EASE_SILK_OUT }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-7 xl:gap-8 2xl:gap-9 min-w-0"
              data-testid="catalogue-grid"
            >
              {filteredProducts.map((product, idx) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  index={idx}
                  onQuickView={handleOpenQuickView}
                />
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="empty-state"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: EASE_SILK_OUT }}
              className="bezel-outer max-w-[620px] mx-auto my-6"
              data-testid="catalogue-empty"
            >
              <div className="bezel-inner flex flex-col items-center text-center px-6 py-12">
                <LotusMark className="w-10 h-10 mb-3 opacity-85" />
                <h3 className="font-display text-[1.75rem] font-medium text-[#3C1019]">
                  No Matching Sweets Found
                </h3>
                <p className="mt-2 max-w-[44ch] text-[15px] text-[#5E4A43]">
                  No entries matched your current search or category selection. Clear filters to view the full catalogue.
                </p>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="press-tactile mt-6 inline-flex min-h-[46px] items-center justify-center rounded-full bg-[#641B25] px-6 text-[14px] font-medium text-[#FFFFFF] hover:bg-[#3C1019] cursor-pointer"
                >
                  Show All Sweets
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Honest Catalogue Price Footnote */}
        <p className="mt-10 text-center text-[13px] leading-[1.6] text-[#5E4A43] max-w-[68ch] mx-auto">
          Indicative catalogue showcase only — no online ordering or checkout. Once official rates are supplied, prices are reference amounts per unit and may vary with seasonal availability. Please confirm directly with Mahalakshmi Sweets.
        </p>

        {/* Accessible Quick-View Modal (Desktop) / Bottom Sheet (Mobile) */}
        <ProductQuickView
          product={selectedProduct}
          business={business}
          onClose={handleCloseQuickView}
        />
      </div>
    </MotionConfig>
  );
}
