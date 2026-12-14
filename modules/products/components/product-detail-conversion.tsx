import ProductDetailUnits from "@/modules/products/components/product-detail-units";
import type { Product } from "@/types/products";

interface IProps {
  product: Product;
  buyUnit: string;
  sellUnit: string;
}

export default function ProductDetailConversion({
  product,
  buyUnit,
  sellUnit,
}: IProps) {
  return (
    <div className="min-w-0 px-3 py-4 sm:px-4">
      <ProductDetailUnits
        product={product}
        buyUnit={buyUnit}
        sellUnit={sellUnit}
      />
    </div>
  );
}
