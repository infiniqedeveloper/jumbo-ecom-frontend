"use client";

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
      <ul className="mt-2 space-y-2 text-xs text-foreground sm:mt-3 sm:text-sm">
        {[
          getVariationSummary(attributes),
          "Extra price is per customer buy unit (per bhari for TMT). 0 = no extra.",
          "Effective price = region base price + extras. A variant can override its extra.",
          "Saving regenerates variants. Existing SKUs, images and status are kept.",
        ].map((item) => (
          <li key={item} className="flex gap-2">
            <span
              className="mt-1.5 size-1.5 shrink-0 rounded-full bg-brand-primary"
              aria-hidden="true"
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </aside>
  );
}
