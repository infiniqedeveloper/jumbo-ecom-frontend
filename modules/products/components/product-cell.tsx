"use client";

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
        <p className="text-sm font-semibold break-words whitespace-normal text-foreground">
          {product.productName}
        </p>
        {shortDescription ? (
          <p className="text-xs break-words whitespace-normal text-muted-foreground">
            {shortDescription}
          </p>
        ) : null}
      </div>
    </div>
  );
}
