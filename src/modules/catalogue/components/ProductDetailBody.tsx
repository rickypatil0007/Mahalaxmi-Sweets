import { useState } from "react";
import {
  ArrowUpRightIcon,
  EnvelopeSimpleIcon,
  InfoIcon,
  MapPinIcon,
  PhoneIcon,
} from "@phosphor-icons/react";
import type { BusinessInfo, SweetCardDTO } from "@/shared/schemas/siteSchemas";
import {
  buildInquiryMailto,
  cn,
  formatPriceINR,
  getAvailabilityLabel,
  getCallableTelHref,
  getSafeHref,
} from "@/shared/utils/formatters";

interface ProductDetailBodyProps {
  product: SweetCardDTO;
  business: BusinessInfo;
  isModal?: boolean;
  onClose?: () => void;
}

export function ProductDetailBody({
  product,
  business,
  isModal = false,
  onClose,
}: ProductDetailBodyProps) {
  const defaultIdx = Math.max(
    0,
    product.pricing.variants.findIndex((v) => v.isDefaultDisplay),
  );
  const [selectedIdx, setSelectedIdx] = useState(defaultIdx);

  const selectedVariant =
    product.pricing.variants[selectedIdx] ?? product.pricing.variants[0];
  const isVerified = product.verificationStatus === "verified";
  const mapsHref = getSafeHref(business.googleMapsUrl);
  const telHref = getCallableTelHref(business);
  const mailHref = getSafeHref(buildInquiryMailto(business.email, product.name));

  return (
    <div className={cn("flex flex-col min-w-0", isModal ? "gap-4.5" : "gap-6")}>
      {/* Status + Category Eyebrow */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#805F1E]">
          {product.categoryName}
        </span>
        <span
          className="hidden sm:inline-block h-3 w-px bg-[#C6A15B]/50"
          aria-hidden="true"
        />
        <span
          className={cn(
            "inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold tracking-[0.04em] border",
            isVerified
              ? "bg-[#17372E] text-[#FBF5E9] border-[#17372E]"
              : "bg-[#F3E8D4] text-[#74551A] border-[#C6A15B]/45",
          )}
        >
          {isVerified
            ? getAvailabilityLabel(product.availability.status)
            : "Illustrative Preview · Pending Verification"}
        </span>
      </div>

      {/* Product Heading */}
      <div>
        {isModal ? (
          <h2
            id="quickview-title"
            className="font-display text-[clamp(2rem,3.4vw,2.75rem)] font-medium leading-[1.1] tracking-[-0.02em] text-[#3C1019]"
          >
            {product.name}
          </h2>
        ) : (
          <h1 className="font-display text-[clamp(2.25rem,4.6vw,3.65rem)] font-medium leading-[1.08] tracking-[-0.02em] text-[#3C1019]">
            {product.name}
          </h1>
        )}
        {product.nameDevanagari && (
          <p lang="hi" className="font-devanagari mt-1 text-[18px] text-[#74551A]">
            {product.nameDevanagari}
          </p>
        )}
        <p
          id={isModal ? "quickview-desc" : undefined}
          className="mt-4 text-[16px] leading-[1.68] text-[#30231F] max-w-[60ch]"
        >
          {product.fullDescription}
        </p>
      </div>

      {/* Sensory Dossier (Taste & Texture) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-y border-[#E3D3B7] py-5">
        <div className="min-w-0">
          <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#805F1E]">
            Taste Profile
          </p>
          <p className="mt-1.5 text-[15px] font-medium text-[#3C1019]">
            {product.tasteProfile.tags.join(" · ")}
          </p>
          <p className="mt-1 text-[14px] leading-[1.55] text-[#5E4A43]">
            {product.tasteProfile.summary}
          </p>
        </div>

        <div className="min-w-0 sm:border-l sm:border-[#E3D3B7] sm:pl-5">
          <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#805F1E]">
            Texture &amp; Feel
          </p>
          <p className="mt-1.5 text-[15px] font-medium text-[#3C1019]">
            {product.texture.primary}
          </p>
          {product.texture.description && (
            <p className="mt-1 text-[14px] leading-[1.55] text-[#5E4A43]">
              {product.texture.description}
            </p>
          )}
        </div>
      </div>

      {/* Display-Only Quantity & Reference Rate Selector */}
      <div className="rounded-[16px] border border-[#C6A15B]/35 bg-[#F3E8D4]/65 p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#74551A]">
            Available Quantities (Display Only)
          </p>
          <span className="text-[12px] text-[#5E4A43]">No online checkout</span>
        </div>

        <div
          className="mt-3 flex flex-wrap gap-2"
          role="group"
          aria-label="Select quantity unit to view reference price"
        >
          {product.pricing.variants.map((variant, idx) => {
            const active = idx === selectedIdx;
            return (
              <button
                key={variant.unitLabel}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedIdx(idx)}
                className={cn(
                  "press-tactile min-h-[44px] rounded-full px-4 py-2 text-[13px] font-medium border cursor-pointer",
                  active
                    ? "bg-[#641B25] text-[#FFFFFF] border-[#641B25]"
                    : "bg-[#FBF5E9] text-[#30231F] border-[#E3D3B7] hover:border-[#C6A15B]",
                )}
              >
                {variant.unitLabel}
              </button>
            );
          })}
        </div>

        <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2 border-t border-[#E3D3B7] pt-3.5">
          <span className="text-[14px] text-[#5E4A43]">
            Reference Rate ({selectedVariant?.unitLabel})
          </span>
          <span
            className={cn(
              "tabular-nums",
              selectedVariant?.amount !== null && selectedVariant?.amount !== undefined
                ? "text-[22px] font-semibold text-[#641B25]"
                : "text-[15px] font-semibold text-[#74551A]",
            )}
          >
            {formatPriceINR(selectedVariant?.amount ?? null, product.verificationStatus)}
          </span>
        </div>

        {product.pricing.displayNote && (
          <p className="mt-2 text-[12px] text-[#5E4A43]">
            {product.pricing.displayNote}
          </p>
        )}
      </div>

      {/* Ingredients & Allergens (Strictly Honest) */}
      <div className="space-y-3">
        <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#805F1E]">
          Ingredients &amp; Dietary Notes
        </p>

        {product.ingredients.verified && product.ingredients.main.length > 0 ? (
          <ul className="flex flex-wrap gap-2" aria-label="Verified ingredients">
            {product.ingredients.main.map((ing) => (
              <li
                key={ing}
                className="rounded-full border border-[#17372E]/25 bg-[#FBF5E9] px-3 py-1 text-[13px] text-[#17372E]"
              >
                {ing}
              </li>
            ))}
          </ul>
        ) : (
          <div className="flex items-start gap-2.5 rounded-[12px] border border-[#E3D3B7] bg-[#FBF5E9] p-3.5 text-[14px] leading-[1.55] text-[#5E4A43]">
            <InfoIcon size={18} weight="light" className="mt-0.5 shrink-0 text-[#805F1E]" aria-hidden="true" />
            <p>
              {product.ingredients.note ??
                "Ingredient details pending confirmation by Mahalakshmi Sweets."}
            </p>
          </div>
        )}

        {product.dietaryAndAllergens.allergenNote && (
          <p className="text-[13px] leading-[1.55] text-[#5E4A43]">
            <strong className="font-semibold text-[#30231F]">Allergen Notice:</strong>{" "}
            {product.dietaryAndAllergens.allergenNote}
          </p>
        )}
      </div>

      {/* Direct Inquiry Actions (Never Fake Links!) */}
      <div className="flex flex-wrap items-center gap-3 pt-1">
        {telHref ? (
          <a
            href={telHref}
            className="press-tactile action-pill-primary inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full bg-[#641B25] pl-6 pr-2.5 py-2 text-[14px] font-medium text-[#FFFFFF] hover:bg-[#3C1019]"
          >
            <span>Call to Inquire</span>
            <span className="action-pill-icon flex h-8 w-8 items-center justify-center rounded-full bg-[#FFFFFF]/15">
              <PhoneIcon size={15} weight="light" aria-hidden="true" />
            </span>
          </a>
        ) : (
          <a
            href="/#contact"
            onClick={() => onClose?.()}
            className="press-tactile action-pill-primary inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full bg-[#641B25] pl-6 pr-2.5 py-2 text-[14px] font-medium text-[#FFFFFF] hover:bg-[#3C1019]"
          >
            <span>Inquiry Details</span>
            <span className="action-pill-icon flex h-8 w-8 items-center justify-center rounded-full bg-[#FFFFFF]/15">
              <PhoneIcon size={15} weight="light" aria-hidden="true" />
            </span>
          </a>
        )}

        {mailHref ? (
          <a
            href={mailHref}
            className="press-tactile inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#641B25]/35 bg-[#FBF5E9] px-5 py-2 text-[14px] font-medium text-[#641B25] hover:border-[#641B25] hover:bg-[#F3E8D4]"
          >
            <EnvelopeSimpleIcon size={17} weight="light" aria-hidden="true" />
            <span>Email Inquiry</span>
          </a>
        ) : (
          mapsHref && (
            <a
              href={mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="press-tactile inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#641B25]/35 bg-[#FBF5E9] px-5 py-2 text-[14px] font-medium text-[#641B25] hover:border-[#641B25] hover:bg-[#F3E8D4]"
            >
              <MapPinIcon size={17} weight="light" aria-hidden="true" />
              <span>Find Shop on Maps</span>
            </a>
          )
        )}

        {isModal && (
          <a
            href={`/sweets/${product.slug}/`}
            className="press-tactile inline-flex min-h-[44px] items-center gap-1.5 px-2 text-[13px] font-semibold tracking-[0.04em] text-[#174C42] hover:text-[#641B25]"
          >
            <span>Open Full Page</span>
            <ArrowUpRightIcon size={15} weight="light" aria-hidden="true" />
          </a>
        )}
      </div>

      {/* Honest Editorial Photography Disclosure */}
      {product.media.mediaOrigin === "illustrative_editorial" && (
        <p className="text-[12px] leading-[1.5] text-[#5E4A43] border-t border-[#E3D3B7]/80 pt-3">
          Photography note: Illustrative editorial imagery is displayed for design preview and does not represent verified proof of current Mahalakshmi Sweets inventory.
        </p>
      )}
    </div>
  );
}
