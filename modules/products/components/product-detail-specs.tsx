import ProductDetailSpecItem from "@/modules/products/components/product-detail-spec-item";
import { sortActiveByOrder } from "@/modules/products/helpers/product-detail-display";
import type { ProductSpecHighlight } from "@/types/products";

interface IProps {
  specs: ProductSpecHighlight[];
}

export default function ProductDetailSpecs({ specs }: IProps) {
  const items = sortActiveByOrder(specs);

  return (
    <section className="min-w-0 border-b border-border bg-card md:border-r md:border-b-0">
      <div className="flex items-center justify-between gap-3 border-b border-border px-3 py-3 sm:px-5">
        <h2 className="min-w-0 text-sm font-semibold break-words text-foreground">
          Specifications
        </h2>
        <span className="text-xs text-muted-foreground">{items.length}</span>
      </div>
      {items.length ? (
        <div>
          {items.map((item) => (
            <ProductDetailSpecItem
              key={item.id}
              label={item.label}
              value={item.value}
            />
          ))}
        </div>
      ) : (
        <p className="px-3 py-4 text-sm text-muted-foreground sm:px-5">
          No specification highlights added.
        </p>
      )}
    </section>
  );
}
