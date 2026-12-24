import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { CheckIcon, CopyIcon, WarningCircleIcon } from "@phosphor-icons/react";
import { cn } from "@/shared/utils/formatters";
import { EASE_SILK_OUT } from "@/shared/motion/motionTokens";

interface CopyDetailButtonProps {
  value: string;
  label: string;
  announcement: string;
  tone?: "light" | "dark";
}

export function CopyDetailButton({
  value,
  label,
  announcement,
  tone = "light",
}: CopyDetailButtonProps) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleCopy = async () => {
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        await navigator.clipboard.writeText(value);
        setStatus("copied");
      } else {
        setStatus("failed");
      }
    } catch {
      setStatus("failed");
    }
    window.setTimeout(() => setStatus("idle"), 2700);
  };

  const toastMessage =
    status === "copied" ? announcement : `Copy unavailable — select: ${value}`;

  return (
    <MotionConfig reducedMotion="user">
      <div className="inline-flex items-center">
        <button
          type="button"
          onClick={handleCopy}
          data-testid="copy-detail-button"
          className={cn(
            "press-tactile inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-5 text-[13px] font-medium border cursor-pointer",
            tone === "dark"
              ? "border-[#E1C68D]/40 bg-[#FFFFFF]/5 text-[#FBF5E9] hover:border-[#E1C68D] hover:bg-[#FFFFFF]/10"
              : "border-[#641B25]/30 bg-[#FBF5E9] text-[#641B25] hover:border-[#641B25] hover:bg-[#F3E8D4]",
          )}
        >
          {status === "copied" ? (
            <CheckIcon size={16} weight="bold" aria-hidden="true" />
          ) : (
            <CopyIcon size={16} weight="light" aria-hidden="true" />
          )}
          <span>{status === "copied" ? "Copied!" : label}</span>
        </button>

        <span className="sr-only" aria-live="polite">
          {status !== "idle" ? toastMessage : ""}
        </span>

        {mounted &&
          createPortal(
            <AnimatePresence>
              {status !== "idle" && (
                <motion.div
                  role="status"
                  aria-live="polite"
                  data-testid="copy-toast"
                  initial={{ opacity: 0, y: 18, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 12, scale: 0.96 }}
                  transition={{ duration: 0.28, ease: EASE_SILK_OUT }}
                  className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[55] flex items-center gap-2.5 rounded-full border border-[#E1C68D]/45 bg-[#3C1019] px-5 py-3 text-[13px] font-medium text-[#FBF5E9] shadow-[0_20px_50px_-14px_rgba(24,5,9,0.55)] whitespace-nowrap max-w-[calc(100vw-2rem)]"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#E1C68D] text-[#3C1019]">
                    {status === "copied" ? (
                      <CheckIcon size={13} weight="bold" aria-hidden="true" />
                    ) : (
                      <WarningCircleIcon size={14} weight="bold" aria-hidden="true" />
                    )}
                  </span>
                  <span className="truncate">{toastMessage}</span>
                </motion.div>
              )}
            </AnimatePresence>,
            document.body,
          )}
      </div>
    </MotionConfig>
  );
}
