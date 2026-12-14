import ProductDetailVariationValue from "@/modules/products/components/product-detail-variation-value";
import { sortActiveByOrder } from "@/modules/products/helpers/product-detail-display";
import type { ProductVariationAttribute } from "@/types/products";

interface IProps {
  attribute: ProductVariationAttribute;
}

export default function ProductDetailVariationCard({ attribute }: IProps) {
  const values = sortActiveByOrder(attribute.values ?? []);

  return (
    <section className="min-w-0 rounded-2xl border border-border bg-card p-3 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3">
        <h2 className="min-w-0 text-sm font-semibold break-words text-foreground">
          {attribute.name}
        </h2>
        <span className="shrink-0 rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
          {values.length} {values.length === 1 ? "value" : "values"}
        </span>
      </div>
      <div className="mt-3 flex flex-col gap-2">
        {values.length ? (
          values.map((item) => (
            <ProductDetailVariationValue
              key={item.id}
              value={item.value}
              adjustmentType={item.adjustmentType}
              adjustmentAmount={item.adjustmentAmount}
            />
          ))
        ) : (
          <p className="text-sm text-muted-foreground">No values added.</p>
        )}
      </div>
    </section>
  );
}
