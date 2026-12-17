import EmptyValue from "@/components/common/empty-value";
import ProductDetailField from "@/modules/products/components/product-detail-field";
import ProductDetailRelation from "@/modules/products/components/product-detail-relation";
import {
  displayProductValue,
  formatProductRate,
} from "@/modules/products/helpers/product-detail-display";
import { getRelatedImageSources } from "@/modules/products/helpers/related-image";
import type { Product } from "@/types/products";

interface IProps {
  product: Product;
}

export default function ProductDetailOverview({ product }: IProps) {
  const shortDescription = product.shortDescription?.trim();
  const categoryName = product.category?.name ?? "";
  const brandName = product.brand?.name ?? "";

  return (
    <section className="flex min-w-0 flex-col bg-card">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-border px-3 py-4 sm:gap-4 sm:px-5">
        <div className="min-w-0">
          <p className="text-[11px] font-medium tracking-wide text-muted-foreground uppercase">
            Rate
          </p>
          <div className="mt-1">
            <EmptyValue
              value={formatProductRate(product.rate)}
              emptyLabel="No rate"
              className="text-2xl font-semibold tracking-tight sm:text-3xl"
            />
          </div>
        </div>
        <div className="flex min-w-0 flex-wrap items-center gap-x-4 gap-y-1">
          <EmptyValue value={categoryName} emptyLabel="No category" />
          <EmptyValue value={brandName} emptyLabel="No brand" />
        </div>
      </div>
      <div className="grid gap-x-6 gap-y-4 px-3 py-4 sm:grid-cols-2 sm:px-5">
        <ProductDetailField
          label="Product Name"
          value={displayProductValue(product.productName)}
          emptyLabel="No name"
          className="sm:col-span-2"
        />
        <ProductDetailRelation
          label="Category"
          name={product.category?.name}
          description={product.category?.description}
          imageSources={getRelatedImageSources(product.category?.images)}
          emptyLabel="No category"
          comingSoon={product.category?.isComingSoon}
        />
        <ProductDetailRelation
          label="Brand"
          name={product.brand?.name}
          description={product.brand?.description}
          imageSources={getRelatedImageSources(product.brand?.images)}
          emptyLabel="No brand"
        />
      </div>
      <div className="border-t border-border px-3 py-4 sm:px-5">
        <p className="text-[11px] font-medium tracking-wide text-muted-foreground uppercase">
          Short Description
        </p>
        <p className="mt-1.5">
          <EmptyValue
            value={shortDescription}
            emptyLabel="No short description"
            className="leading-relaxed"
          />
        </p>
      </div>
    </section>
  );
}
