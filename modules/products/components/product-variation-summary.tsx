"use client";

import ProductVariationSummaryPoints from "@/modules/products/components/product-variation-summary-points";
import { getVariationSummary } from "@/modules/products/helpers/variation-attributes";
import type { ProductAttributeFormValues } from "@/modules/products/helpers/validation-schemas";

interface IProps {
  attributes: ProductAttributeFormValues[];
}

export default function ProductVariationSummary({ attributes }: IProps) {
  return (
    <aside className="h-fit rounded-xl border border-border bg-card p-3 sm:p-4">
      <h2 className="text-[10px] font-semibold tracking-wide text-muted-foreground uppercase sm:text-[11px]">
        What This Creates
      </h2>
      <ProductVariationSummaryPoints
        points={[
          getVariationSummary(attributes),
          "Extra price is per customer buy unit (per bhari for TMT). 0 = no extra.",
          "Effective price = region base price + extras. A variant can override its extra.",
          "Save in Variation Attributes to preview variants. Existing SKUs, images and status are kept.",
          "Add PNG or JPG images on each variant. The main Save stores attributes and images.",
        ]}
      />
    </aside>
  );
}
