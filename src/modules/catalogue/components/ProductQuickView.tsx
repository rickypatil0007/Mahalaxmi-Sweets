import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { XIcon } from "@phosphor-icons/react";
import type { BusinessInfo, SweetCardDTO } from "@/shared/schemas/siteSchemas";
import { EASE_DRAWER } from "@/shared/motion/motionTokens";
import { ProductDetailBody } from "./ProductDetailBody";
import { LotusMark } from "@/shared/components/LotusMark";

interface ProductQuickViewProps {
  product: SweetCardDTO | null;
  business: BusinessInfo;
  onClose: () => void;
}

export function ProductQuickView({
  product,
  business,
  onClose,
}: ProductQuickViewProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  // Body Scroll Lock + Escape Key + Focus Trap
  useEffect(() => {
    if (!product) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const timer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 30);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== "Tab" || !dialogRef.current) return;

      const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;
      const first = focusable[0]!;
      const last = focusable[focusable.length - 1]!;

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [product, onClose]);

  return (
    <AnimatePresence>
      {product && (
        <div
          className="fixed inset-0 z-50 flex items-end md:items-center justify-center md:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quickview-title"
          aria-describedby="quickview-desc"
          data-testid="quickview-modal"
        >
          {/* Dimmed Burgundy Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24, ease: EASE_DRAWER }}
            className="fixed inset-0 bg-[#290910]/68 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Centered Editorial Modal (Desktop) / Bottom Sheet (Mobile) */}
          <motion.div
            ref={dialogRef}
            initial={{ opacity: 0, y: 36, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 28, scale: 0.97 }}
            transition={{ duration: 0.34, ease: EASE_DRAWER }}
            className="relative z-10 flex w-full max-w-[940px] max-h-[92dvh] md:max-h-[88dvh] flex-col overflow-hidden rounded-t-[28px] md:rounded-[24px] border border-[#C6A15B]/45 bg-[#FBF5E9] shadow-[0_32px_84px_-24px_rgba(24,5,9,0.56)]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Mobile Sheet Handle Bar + Persistent Accessible Close Button */}
            <div className="flex items-center justify-between border-b border-[#E3D3B7]/85 bg-[#FBF5E9] px-5 py-3 md:hidden">
              <span
                className="mx-auto ml-11 h-1.5 w-10 rounded-full bg-[#C6A15B]/45"
                aria-hidden="true"
              />
              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                className="press-tactile inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#641B25]/20 bg-[#F3E8D4] text-[#3C1019] hover:bg-[#641B25] hover:text-[#FFFFFF] cursor-pointer"
                aria-label="Close sweet details"
              >
                <XIcon size={20} weight="light" aria-hidden="true" />
              </button>
            </div>

            {/* Desktop Floating Close Button */}
            <button
              type="button"
              onClick={onClose}
              className="hidden md:inline-flex press-tactile absolute top-4 right-4 z-20 h-11 w-11 items-center justify-center rounded-full border border-[#641B25]/20 bg-[#FBF5E9]/95 text-[#3C1019] hover:bg-[#641B25] hover:text-[#FFFFFF] shadow-sm cursor-pointer"
              aria-label="Close sweet details"
            >
              <XIcon size={20} weight="light" aria-hidden="true" />
            </button>

            {/* Scrollable Body */}
            <div className="overflow-y-auto overscroll-contain flex-1 pb-[calc(1.25rem+env(safe-area-inset-bottom))] md:pb-0">
              <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
                {/* Photo Column — Fills Balanced Vertical Frame on Desktop */}
                <div className="md:col-span-5 bg-[#F3E8D4] md:p-6 md:flex md:flex-col md:justify-start md:sticky md:top-0">
                  <div className="relative aspect-[4/3] md:aspect-[4/4.5] w-full overflow-hidden md:rounded-[16px] md:border md:border-[#C6A15B]/45 md:shadow-[0_18px_42px_-20px_rgba(60,16,25,0.28)] bg-[#F3E8D4]">
                    {product.imageSrc ? (
                      <img
                        src={product.imageSrc}
                        alt={product.media.alt}
                        width={product.imageWidth ?? 900}
                        height={product.imageHeight ?? 675}
                        className="h-full w-full object-cover object-center"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center">
                        <LotusMark className="w-12 h-12 opacity-75" />
                      </div>
                    )}
                  </div>
                  <p className="hidden md:block mt-3 text-[11px] leading-[1.5] text-[#5E4A43]">
                    Illustrative editorial photography — pending official shop images.
                  </p>
                </div>

                {/* Details Column */}
                <div className="md:col-span-7 p-5 sm:p-6 md:pr-14 md:py-7">
                  <ProductDetailBody
                    product={product}
                    business={business}
                    isModal={true}
                    onClose={onClose}
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
