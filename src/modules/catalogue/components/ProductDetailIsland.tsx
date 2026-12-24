import { MotionConfig } from "motion/react";
import type { BusinessInfo, SweetCardDTO } from "@/shared/schemas/siteSchemas";
import { ProductDetailBody } from "./ProductDetailBody";

interface ProductDetailIslandProps {
  product: SweetCardDTO;
  business: BusinessInfo;
}

export function ProductDetailIsland({
  product,
  business,
}: ProductDetailIslandProps) {
  return (
    <MotionConfig reducedMotion="user">
      <ProductDetailBody product={product} business={business} isModal={false} />
    </MotionConfig>
  );
}
