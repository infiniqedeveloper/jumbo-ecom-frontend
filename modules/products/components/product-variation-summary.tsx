"use client";

import ProductVariationSummaryPoints from "@/modules/products/components/product-variation-summary-points";
import { getVariationSummary } from "@/modules/products/helpers/variation-attributes";
import type { ProductAttributeFormValues } from "@/modules/products/helpers/validation-schemas";

interface IProps {
  attributes: ProductAttributeFormValues[];
}

export default function ProductVariationSummary({ attributes }: IProps) {
  return (
    <aside className="h-fit min-w-0 rounded-xl border border-border bg-card p-3 sm:p-4">
      <h2 className="text-[10px] font-semibold tracking-wide text-muted-foreground uppercase sm:text-[11px]">
        What This Creates
      </h2>
      <ProductVariationSummaryPoints
        points={[
          getVariationSummary(attributes),
          "Rate adjustment is per customer buy unit (per bhari for TMT). Use + to increase the rate and − to decrease it. 0 = no adjustment.",
          "Effective price = region base price plus or minus rate adjustments.",
          "Save stores the attributes and generates the matching combinations. Removed attributes also remove their combinations.",
          "Disable a combination from the product detail page if a SKU should not sell. Inactive combinations cannot be added to cart.",
          "Add optional hint text on each value. The main Save stores attributes, hints, and value images.",
          "Add a PNG or JPG image on each value. The main Save stores attributes and value images.",
        ]}
      />
    </aside>
  );
}
