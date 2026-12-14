import ProductDetailFeatureItem from "@/modules/products/components/product-detail-feature-item";
import { sortActiveByOrder } from "@/modules/products/helpers/product-detail-display";
import type { ProductFeatureHighlight } from "@/types/products";

interface IProps {
  features: ProductFeatureHighlight[];
}

export default function ProductDetailFeatures({ features }: IProps) {
  const items = sortActiveByOrder(features);

  return (
    <section className="min-w-0 bg-card">
      <div className="flex items-center justify-between gap-3 border-b border-border px-3 py-3 sm:px-5">
        <h2 className="min-w-0 text-sm font-semibold break-words text-foreground">
          Feature Highlights
        </h2>
        <span className="text-xs text-muted-foreground">{items.length}</span>
      </div>
      {items.length ? (
        <div>
          {items.map((item) => (
            <ProductDetailFeatureItem
              key={item.id}
              icon={item.icon}
              title={item.shortTitle}
              description={item.shortDescription}
            />
          ))}
        </div>
      ) : (
        <p className="px-3 py-4 text-sm text-muted-foreground sm:px-5">
          No feature highlights added.
        </p>
      )}
    </section>
  );
}
