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

  const isCompactMobile = index > 0;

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

        <div
          className={cn(
            "bezel-inner relative z-[1] h-full overflow-hidden min-w-0",
            isCompactMobile
              ? "flex flex-col min-[360px]:grid min-[360px]:grid-cols-12 sm:flex sm:flex-col"
              : "flex flex-col",
          )}
        >
          {/* Card Photograph (Panoramic Featured Mobile / Horizontal Ticket Mobile / 4:3 Tablet & Desktop) */}
          <div
            className={cn(
              "relative overflow-hidden bg-[#F3E8D4]",
              isCompactMobile
                ? "aspect-[4/3] w-full rounded-t-[16px] min-[360px]:col-span-5 min-[360px]:aspect-auto min-[360px]:h-full min-[360px]:min-h-[158px] min-[360px]:rounded-l-[16px] min-[360px]:rounded-tr-none sm:col-span-1 sm:aspect-[4/3] sm:min-h-0 sm:rounded-t-[16px] sm:rounded-bl-none"
                : "aspect-[16/10] sm:aspect-[4/3] w-full rounded-t-[16px]",
            )}
          >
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
              className={cn(
                "pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#290910]/45 to-transparent",
                isCompactMobile && "min-[360px]:hidden sm:block",
              )}
              aria-hidden="true"
            />

            <div
              className={cn(
                "absolute top-3 left-3 right-3 flex items-start justify-between gap-2",
                isCompactMobile && "min-[360px]:hidden sm:flex",
              )}
            >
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
          <div
            className={cn(
              "flex flex-1 flex-col min-w-0",
              isCompactMobile
                ? "p-5 min-[360px]:col-span-7 min-[360px]:p-3.5 sm:p-5"
                : "p-4 sm:p-5",
            )}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-[10.5px] sm:text-[12px] font-semibold uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[#805F1E] truncate">
                {product.categoryName}
              </span>
            </div>

            <h3
              className={cn(
                "mt-1 font-display font-semibold leading-[1.16] tracking-[-0.01em] text-[#3C1019]",
                isCompactMobile
                  ? "text-[1.42rem] min-[360px]:text-[1.2rem] sm:text-[clamp(1.42rem,1.8vw,1.65rem)]"
                  : "text-[clamp(1.42rem,1.8vw,1.65rem)]",
              )}
            >
              <a
                href={`/sweets/${product.slug}/`}
                className="hover:text-[#641B25] transition-colors rounded-sm"
              >
                {product.name}
              </a>
            </h3>

            {product.nameDevanagari && (
              <p
                lang="hi"
                className={cn(
                  "font-devanagari mt-0.5 text-[#74551A]",
                  isCompactMobile
                    ? "text-[15px] min-[360px]:text-[13.5px] sm:text-[15px]"
                    : "text-[15px]",
                )}
              >
                {product.nameDevanagari}
              </p>
            )}

            <p
              className={cn(
                "mt-2 text-[14.5px] sm:text-[15px] leading-[1.55] sm:leading-[1.6] text-[#5E4A43] line-clamp-2",
                isCompactMobile && "min-[360px]:hidden sm:block",
              )}
            >
              {product.shortDescription}
            </p>

            {/* Compact Sensory Tags */}
            <ul
              className={cn(
                "flex flex-wrap gap-1.5 sm:gap-2",
                isCompactMobile ? "mt-3 min-[360px]:mt-2 sm:mt-4" : "mt-3.5 sm:mt-4",
              )}
              aria-label="Taste and texture notes"
            >
              <li className="inline-flex items-center rounded-full border border-[#E3D3B7] bg-[#F3E8D4]/75 px-2.5 sm:px-3 py-0.5 sm:py-1 text-[11px] sm:text-[12px] font-medium text-[#30231F]">
                {product.tasteProfile.tags[0]}
              </li>
              <li
                className={cn(
                  "inline-flex items-center rounded-full border border-[#E3D3B7] bg-[#FBF5E9] px-2.5 sm:px-3 py-0.5 sm:py-1 text-[11px] sm:text-[12px] font-medium text-[#5E4A43]",
                  isCompactMobile && "min-[360px]:hidden sm:inline-flex",
                )}
              >
                {product.texture.primary}
              </li>
            </ul>

            {/* Bottom Hairline Price & Action Bar */}
            <div className={cn("mt-auto", isCompactMobile ? "pt-4 min-[360px]:pt-3 sm:pt-5" : "pt-4 sm:pt-5")}>
              <div className="border-t border-[#E3D3B7]/90 pt-3 sm:pt-4 flex flex-col gap-2.5 sm:gap-3">
                <div className="flex items-baseline justify-between gap-2 min-w-0">
                  <span className="text-[11px] sm:text-[12px] uppercase tracking-[0.1em] sm:tracking-[0.12em] text-[#5E4A43] shrink-0">
                    {defaultVariant?.unitLabel ?? "Unit TBD"}
                  </span>
                  <span
                    className={cn(
                      "tabular-nums text-right truncate",
                      defaultVariant?.amount !== null && defaultVariant?.amount !== undefined
                        ? "text-[16px] sm:text-[17px] font-semibold text-[#641B25]"
                        : "text-[11.5px] sm:text-[13px] font-medium text-[#74551A]",
                    )}
                  >
                    {defaultVariant?.amount !== null && defaultVariant?.amount !== undefined ? (
                      priceText
                    ) : isCompactMobile ? (
                      <>
                        <span className="min-[360px]:hidden sm:inline">{priceText}</span>
                        <span className="hidden min-[360px]:inline sm:hidden">Pending rate</span>
                      </>
                    ) : (
                      priceText
                    )}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={(e) => onQuickView(product, e.currentTarget)}
                    className="press-tactile action-pill-shimmer inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 sm:gap-2 rounded-full bg-[#641B25] px-3 sm:px-4 py-2 text-[12.5px] sm:text-[13px] font-medium tracking-[0.03em] sm:tracking-[0.04em] text-[#FFFFFF] hover:bg-[#3C1019] cursor-pointer whitespace-nowrap"
                    aria-label={`Quick view details for ${product.name}`}
                  >
                    <EyeIcon size={15} weight="light" aria-hidden="true" className="shrink-0" />
                    <span>
                      {isCompactMobile ? (
                        <>
                          <span className="min-[360px]:hidden sm:inline">View Details</span>
                          <span className="hidden min-[360px]:inline sm:hidden">View</span>
                        </>
                      ) : (
                        "View Details"
                      )}
                    </span>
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
