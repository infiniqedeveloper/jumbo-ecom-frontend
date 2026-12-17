import EmptyValue from "@/components/common/empty-value";
import ProductDetailDiscountBadge from "@/modules/products/components/product-detail-discount-badge";
import ProductDetailStruckPrice from "@/modules/products/components/product-detail-struck-price";
import ProductDetailField from "@/modules/products/components/product-detail-field";
import ProductDetailRelation from "@/modules/products/components/product-detail-relation";
import {
  displayProductValue,
  formatProductRate,
  getProductDiscount,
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
  const rate = formatProductRate(product.rate);
  const mrp = formatProductRate(product.mrp);
  const discount = getProductDiscount(product.mrp, product.discountAmount);

  return (
    <section className="flex min-w-0 flex-col bg-card">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-border px-3 py-4 sm:gap-4 sm:px-5">
        <div className="min-w-0">
          <p className="text-[11px] font-medium tracking-wide text-muted-foreground uppercase">
            Rate
          </p>
          <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1.5">
            <EmptyValue
              value={rate}
              emptyLabel="No rate"
              className={
                rate && mrp
                  ? "product-rate-reveal inline-block text-2xl font-semibold tracking-tight sm:text-3xl"
                  : "text-2xl font-semibold tracking-tight sm:text-3xl"
              }
            />
            {mrp ? <ProductDetailStruckPrice value={mrp} /> : null}
            {discount ? <ProductDetailDiscountBadge amount={discount} /> : null}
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
