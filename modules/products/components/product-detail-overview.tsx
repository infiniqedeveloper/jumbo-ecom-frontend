import ProductDetailField from "@/modules/products/components/product-detail-field";
import {
  displayProductValue,
  formatProductRate,
} from "@/modules/products/helpers/product-detail-display";
import type { Product } from "@/types/products";

interface IProps {
  product: Product;
  categoryName: string;
  brandName: string;
}

export default function ProductDetailOverview({
  product,
  categoryName,
  brandName,
}: IProps) {
  const shortDescription = product.shortDescription?.trim();

  return (
    <section className="flex min-w-0 flex-col bg-card">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-border px-3 py-4 sm:gap-4 sm:px-5">
        <div className="min-w-0">
          <p className="text-[11px] font-medium tracking-wide text-muted-foreground uppercase">
            Rate
          </p>
          <p className="mt-1 text-2xl font-semibold tracking-tight break-words text-foreground sm:text-3xl">
            {formatProductRate(product.rate)}
          </p>
        </div>
        <div className="flex min-w-0 flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
          <span className="break-words">{categoryName}</span>
          {brandName !== "—" ? (
            <span className="break-words">{brandName}</span>
          ) : null}
        </div>
      </div>
      <div className="grid gap-x-6 gap-y-4 px-3 py-4 sm:grid-cols-2 sm:px-5">
        <ProductDetailField
          label="Product Name"
          value={displayProductValue(product.productName)}
          className="sm:col-span-2"
        />
        <ProductDetailField label="Category" value={categoryName} />
        <ProductDetailField label="Brand" value={brandName} />
      </div>
      <div className="border-t border-border px-3 py-4 sm:px-5">
        <p className="text-[11px] font-medium tracking-wide text-muted-foreground uppercase">
          Short Description
        </p>
        <p className="mt-1.5 text-sm leading-relaxed break-words text-foreground">
          {shortDescription || "No short description added."}
        </p>
      </div>
    </section>
  );
}
