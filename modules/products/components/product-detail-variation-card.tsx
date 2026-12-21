import ProductDetailVariationValue from "@/modules/products/components/product-detail-variation-value";
import { sortActiveByOrder } from "@/modules/products/helpers/product-detail-display";
import type { ProductVariationAttribute } from "@/types/products";

interface IProps {
  attribute: ProductVariationAttribute;
}

export default function ProductDetailVariationCard({ attribute }: IProps) {
  const values = sortActiveByOrder(attribute.values ?? []);

  return (
    <section className="min-w-0 border-b border-border bg-card last:border-b-0">
      <div className="flex items-center justify-between gap-3 border-b border-border px-3 py-3 sm:px-5">
        <h2 className="min-w-0 text-sm font-semibold break-words text-foreground">
          {attribute.name}
        </h2>
        <span className="text-xs text-muted-foreground">{values.length}</span>
      </div>
      {values.length ? (
        <div>
          {values.map((item) => (
            <ProductDetailVariationValue
              key={item.id}
              value={item.value}
              hintText={item.hintText ?? ""}
              imageUrl={item.image?.filePath ?? ""}
              adjustmentType={item.adjustmentType}
              adjustmentAmount={item.adjustmentAmount}
            />
          ))}
        </div>
      ) : (
        <p className="px-3 py-4 text-sm text-muted-foreground sm:px-5">
          No values
        </p>
      )}
    </section>
  );
}
