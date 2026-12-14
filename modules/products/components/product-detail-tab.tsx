import ProductDetailCopy from "@/modules/products/components/product-detail-copy";
import ProductDetailFeatures from "@/modules/products/components/product-detail-features";
import ProductDetailGallery from "@/modules/products/components/product-detail-gallery";
import ProductDetailOverview from "@/modules/products/components/product-detail-overview";
import ProductDetailSpecs from "@/modules/products/components/product-detail-specs";
import type { Product } from "@/types/products";

interface IProps {
  product: Product;
  categoryName: string;
  brandName: string;
}

export default function ProductDetailTab({
  product,
  categoryName,
  brandName,
}: IProps) {
  return (
    <div className="flex min-w-0 flex-col">
      <div className="grid min-w-0 items-stretch border-b border-border lg:grid-cols-[minmax(220px,320px)_minmax(0,1fr)] xl:grid-cols-[minmax(280px,400px)_minmax(0,1fr)]">
        <ProductDetailGallery
          images={product.images ?? []}
          productName={product.productName}
        />
        <ProductDetailOverview
          product={product}
          categoryName={categoryName}
          brandName={brandName}
        />
      </div>
      <div className="grid min-w-0 items-stretch border-b border-border md:grid-cols-2">
        <ProductDetailSpecs specs={product.specHighlights ?? []} />
        <ProductDetailFeatures features={product.featureHighlights ?? []} />
      </div>
      <ProductDetailCopy
        description={product.description}
        returnRefundPolicy={product.returnRefundPolicy}
      />
    </div>
  );
}
