import { ArrowUpRightIcon, EyeIcon } from "@phosphor-icons/react";
import { motion } from "motion/react";
import type { SweetCardDTO } from "@/shared/schemas/siteSchemas";
import { EASE_SILK_OUT } from "@/shared/motion/motionTokens";
import { useTilt3D } from "@/shared/motion/useTilt3D";
import { cn, formatPriceINR, getAvailabilityLabel } from "@/shared/utils/formatters";
import { LotusMark } from "@/shared/components/LotusMark";

interface ProductCardProps {
  product: SweetCardDTO;
  index: number;
  onQuickView: (product: SweetCardDTO, triggerEl: HTMLButtonElement | null) => void;
}

export function ProductCard({ product, index, onQuickView }: ProductCardProps) {
  const { ref, sheenRef, handleMouseMove, handleMouseLeave } =
    useTilt3D<HTMLElement>(3.5);
  const defaultVariant =
    product.pricing.variants.find((v) => v.isDefaultDisplay) ??
    product.pricing.variants[0];
  const isVerified = product.verificationStatus === "verified";
  const priceText = formatPriceINR(
    defaultVariant?.amount ?? null,
    product.verificationStatus,
  );
  const badgeText = isVerified
    ? getAvailabilityLabel(product.availability.status)
    : "Preview · Pending Verification";

  return (
    <motion.div
      initial={{ opacity: 0, y: 26, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{
        duration: 0.56,
        delay: Math.min(index * 0.06, 0.28),
        ease: EASE_SILK_OUT,
      }}
      className="flex h-full min-w-0"
    >
      <article
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="bezel-outer tilt-card-3d mithai-card-hover relative flex flex-col h-full w-full min-w-0"
        data-testid="product-card"
      >
        {/* Specular Gold Foil Sheen (Fine Pointer Hover Only) */}
        <div ref={sheenRef} className="tilt-sheen" aria-hidden="true" />

        <div className="bezel-inner relative z-[1] flex flex-col h-full overflow-hidden min-w-0">
          {/* Card Photograph (Locked 4:3 Ratio — Zero CLS) */}
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-t-[16px] bg-[#F3E8D4]">
            {product.imageSrc ? (
              <img
                src={product.imageSrc}
                alt={product.media.alt}
                width={product.imageWidth ?? 900}
                height={product.imageHeight ?? 675}
                loading="lazy"
                decoding="async"
                className="mithai-card-photo h-full w-full object-cover object-center"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#F3E8D4] px-4 text-center">
                <LotusMark className="w-10 h-10 opacity-75" />
                <span className="text-[12px] font-medium uppercase tracking-[0.14em] text-[#74551A]">
                  Photo Pending
                </span>
              </div>
            )}

            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#290910]/45 to-transparent"
              aria-hidden="true"
            />

            <div className="absolute top-3 left-3 right-3 flex items-start justify-between gap-2">
              <span
                className={cn(
                  "inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-medium tracking-[0.04em] backdrop-blur-sm border",
                  isVerified
                    ? "bg-[#17372E]/90 text-[#FBF5E9] border-[#E1C68D]/30"
                    : "bg-[#290910]/82 text-[#FBF5E9] border-[#E1C68D]/40",
                )}
              >
                {badgeText}
              </span>
            </div>
          </div>

          {/* Card Copy Body */}
          <div className="flex flex-1 flex-col p-5 min-w-0">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#805F1E] truncate">
                {product.categoryName}
              </span>
            </div>

            <h3 className="mt-1.5 font-display text-[clamp(1.42rem,1.8vw,1.65rem)] font-semibold leading-[1.18] tracking-[-0.01em] text-[#3C1019]">
              <a
                href={`/sweets/${product.slug}/`}
                className="hover:text-[#641B25] transition-colors rounded-sm"
              >
                {product.name}
              </a>
            </h3>

            {product.nameDevanagari && (
              <p lang="hi" className="font-devanagari mt-0.5 text-[15px] text-[#74551A]">
                {product.nameDevanagari}
              </p>
            )}

            <p className="mt-2.5 text-[15px] leading-[1.6] text-[#5E4A43] line-clamp-2">
              {product.shortDescription}
            </p>

            {/* Compact Sensory Tags */}
            <ul
              className="mt-4 flex flex-wrap gap-2"
              aria-label="Taste and texture notes"
            >
              <li className="inline-flex items-center rounded-full border border-[#E3D3B7] bg-[#F3E8D4]/75 px-3 py-1 text-[12px] font-medium text-[#30231F]">
                {product.tasteProfile.tags[0]}
              </li>
              <li className="inline-flex items-center rounded-full border border-[#E3D3B7] bg-[#FBF5E9] px-3 py-1 text-[12px] font-medium text-[#5E4A43]">
                {product.texture.primary}
              </li>
            </ul>

            {/* Bottom Hairline Price & Action Bar */}
            <div className="mt-auto pt-5">
              <div className="border-t border-[#E3D3B7]/90 pt-4 flex flex-col gap-3">
                <div className="flex items-baseline justify-between gap-2 min-w-0">
                  <span className="text-[12px] uppercase tracking-[0.12em] text-[#5E4A43] shrink-0">
                    {defaultVariant?.unitLabel ?? "Unit TBD"}
                  </span>
                  <span
                    className={cn(
                      "tabular-nums text-right truncate",
                      defaultVariant?.amount !== null && defaultVariant?.amount !== undefined
                        ? "text-[17px] font-semibold text-[#641B25]"
                        : "text-[13px] font-medium text-[#74551A]",
                    )}
                  >
                    {priceText}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={(e) => onQuickView(product, e.currentTarget)}
                    className="press-tactile action-pill-shimmer inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full bg-[#641B25] px-4 py-2 text-[13px] font-medium tracking-[0.04em] text-[#FFFFFF] hover:bg-[#3C1019] cursor-pointer"
                    aria-label={`Quick view details for ${product.name}`}
                  >
                    <EyeIcon size={16} weight="light" aria-hidden="true" />
                    <span>View Details</span>
                  </button>
                  <a
                    href={`/sweets/${product.slug}/`}
                    className="press-tactile inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-full border border-[#641B25]/25 bg-[#FBF5E9] text-[#641B25] hover:border-[#641B25] hover:bg-[#F3E8D4]"
                    aria-label={`Open full page for ${product.name}`}
                    title="Open full sweet page"
                  >
                    <ArrowUpRightIcon size={17} weight="light" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>
    </motion.div>
  );
}
