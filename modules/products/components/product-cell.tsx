"use client";

import EmptyValue from "@/components/common/empty-value";
import { getProductImageSources } from "@/modules/products/helpers/product-image";
import type { Product } from "@/types/products";

import ProductImageCarousel from "./product-image-carousel";

interface IProps {
  product: Product;
}

export default function ProductCell({ product }: IProps) {
  const shortDescription = product.shortDescription?.trim();

  return (
    <div className="flex min-w-0 items-center gap-3 py-1">
      <ProductImageCarousel
        sources={getProductImageSources(product)}
        alt={product.productName}
      />
      <div className="min-w-0 flex-1">
        <EmptyValue
          value={product.productName}
          emptyLabel="No name"
          className="block font-semibold whitespace-normal"
        />
        <EmptyValue
          value={shortDescription}
          emptyLabel="No short description"
          className="mt-0.5 block text-xs whitespace-normal text-muted-foreground"
        />
      </div>
    </div>
  );
}
