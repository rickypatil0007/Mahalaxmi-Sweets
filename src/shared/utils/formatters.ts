import type { BusinessInfo } from "@/shared/schemas/siteSchemas";

export function formatPriceINR(
  amount: number | null,
  verificationStatus?: string,
): string {
  if (amount === null || Number.isNaN(amount)) {
    return verificationStatus === "verified"
      ? "Price on inquiry"
      : "Price pending verification";
  }
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getSafeHref(raw: string | null | undefined): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (
    trimmed.startsWith("/") ||
    trimmed.startsWith("#") ||
    trimmed.startsWith("https://") ||
    trimmed.startsWith("tel:") ||
    trimmed.startsWith("mailto:")
  ) {
    return trimmed;
  }
  return null;
}

/**
 * Returns a real `tel:` href ONLY when the number is verified and NOT a demo placeholder.
 * Prevents creating misleading calling links for `+91 00000 00000`.
 */
export function getCallableTelHref(business: BusinessInfo): string | null {
  if (business.telephoneIsDemo || !business.telephone) return null;
  const cleaned = business.telephone.replace(/[^\d+]/g, "");
  if (cleaned.length < 10 || /^(\+?91)?0+$/.test(cleaned)) return null;
  return getSafeHref(`tel:${cleaned}`);
}

export function buildInquiryMailto(
  email: string | null,
  sweetName?: string,
): string | null {
  if (!email) return null;
  const subject = sweetName
    ? `Inquiry: ${sweetName} - Mahalakshmi Sweets`
    : "General Inquiry - Mahalakshmi Sweets";
  return `mailto:${email}?subject=${encodeURIComponent(subject)}`;
}

export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export function getAvailabilityLabel(status: string): string {
  switch (status) {
    case "available":
      return "Available";
    case "seasonal":
      return "Seasonal";
    case "made_to_order":
      return "Made to Order";
    case "limited":
      return "Limited Batch";
    case "temporarily_unavailable":
      return "Temporarily Unavailable";
    default:
      return "Pending Verification";
  }
}
