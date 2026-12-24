import { useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { MapPinIcon, XIcon } from "@phosphor-icons/react";
import { EASE_DRAWER } from "@/shared/motion/motionTokens";
import { getSafeHref } from "@/shared/utils/formatters";
import { LotusMark } from "@/shared/components/LotusMark";

interface NavItem {
  label: string;
  href: string;
}

interface MobileNavIslandProps {
  navItems: NavItem[];
  mapsUrl: string;
  brandName: string;
}

export function MobileNavIsland({
  navItems,
  mapsUrl,
  brandName,
}: MobileNavIslandProps) {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const safeMaps = getSafeHref(mapsUrl);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = window.setTimeout(() => closeRef.current?.focus(), 40);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setOpen(false);
        window.setTimeout(() => toggleRef.current?.focus(), 20);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(t);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const handleClose = () => {
    setOpen(false);
    window.setTimeout(() => toggleRef.current?.focus(), 20);
  };

  return (
    <MotionConfig reducedMotion="user">
      <button
        ref={toggleRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="mobile-nav-drawer"
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        className="lg:hidden press-tactile inline-flex h-11 w-11 shrink-0 flex-col items-center justify-center gap-1.5 rounded-full border border-[#C6A15B]/45 bg-[#FBF5E9]/90 text-[#3C1019] hover:border-[#641B25] cursor-pointer"
        data-testid="mobile-menu-toggle"
      >
        <span
          className={`block h-[1.5px] w-5 rounded-full bg-[#3C1019] transition-transform duration-200 ${
            open ? "translate-y-[3.5px] rotate-45" : ""
          }`}
        />
        <span
          className={`block h-[1.5px] w-5 rounded-full bg-[#3C1019] transition-transform duration-200 ${
            open ? "-translate-y-[3.5px] -rotate-45" : ""
          }`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: EASE_DRAWER }}
            className="dark-surface fixed inset-0 z-40 flex min-h-[100dvh] flex-col justify-between bg-[#3C1019] px-6 pb-[calc(2rem+env(safe-area-inset-bottom))] pt-5 text-[#FBF5E9] lg:hidden"
            data-testid="mobile-menu-drawer"
          >
            {/* Top Drawer Bar */}
            <div className="flex items-center justify-between border-b border-[#C6A15B]/25 pb-4">
              <div className="flex items-center gap-2.5">
                <LotusMark className="w-7 h-7" />
                <span className="font-display text-[1.25rem] font-semibold tracking-[0.01em] text-[#FBF5E9]">
                  {brandName}
                </span>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={handleClose}
                aria-label="Close navigation menu"
                className="press-tactile inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E1C68D]/40 bg-[#FFFFFF]/5 text-[#FBF5E9] hover:bg-[#641B25] cursor-pointer"
              >
                <XIcon size={20} weight="light" aria-hidden="true" />
              </button>
            </div>

            {/* Staggered Serif Links */}
            <nav aria-label="Mobile navigation links" className="my-auto py-8">
              <ul className="flex flex-col gap-5">
                {navItems.map((item, idx) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.36,
                      delay: 0.05 + idx * 0.055,
                      ease: EASE_DRAWER,
                    }}
                  >
                    <a
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="flex min-h-[48px] items-center justify-between border-b border-[#C6A15B]/15 pb-3 font-display text-[clamp(2rem,8vw,2.65rem)] font-normal leading-tight text-[#FBF5E9] hover:text-[#E1C68D] transition-colors"
                    >
                      <span>{item.label}</span>
                      <span
                        className="text-[12px] font-body font-medium tracking-[0.16em] text-[#E1C68D]"
                        aria-hidden="true"
                      >
                        0{idx + 1}
                      </span>
                    </a>
                  </motion.li>
                ))}
              </ul>
            </nav>

            {/* Bottom Utility Strip */}
            <div className="space-y-4 border-t border-[#C6A15B]/25 pt-5">
              <p className="text-[13px] leading-[1.55] text-[#F3E8D4]/85">
                Phone, email &amp; address await owner verification. Starting Google Maps pin available below.
              </p>
              {safeMaps && (
                <a
                  href={safeMaps}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="press-tactile inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#E1C68D] px-6 text-[14px] font-semibold text-[#3C1019] hover:bg-[#FBF5E9]"
                >
                  <MapPinIcon size={18} weight="light" aria-hidden="true" />
                  <span>Open Google Maps</span>
                </a>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
