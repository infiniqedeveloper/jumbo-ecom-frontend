import ProductDetailField from "@/modules/products/components/product-detail-field";
import { formatProductConversion } from "@/modules/products/helpers/product-detail-display";
import type { Product } from "@/types/products";

interface IProps {
  product: Product;
  buyUnit: string;
  sellUnit: string;
}

export default function ProductDetailUnits({
  product,
  buyUnit,
  sellUnit,
}: IProps) {
  const showConversion =
    Boolean(product.customerBuyUnitId) &&
    Boolean(product.adSellUnitId) &&
    product.customerBuyUnitId !== product.adSellUnitId;

  return (
    <section className="min-w-0 bg-card">
      <div className="border-b border-border px-3 py-3 sm:px-5">
        <h2 className="text-sm font-semibold text-foreground">Units</h2>
      </div>
      <div className="grid gap-x-6 gap-y-4 px-3 py-4 sm:grid-cols-2 sm:px-5">
        <ProductDetailField
          label="Customer Buy Unit"
          value={buyUnit}
          emptyLabel="No buy unit"
        />
        <ProductDetailField
          label="AD Sell Unit"
          value={sellUnit}
          emptyLabel="No sell unit"
        />
      </div>
      {showConversion ? (
        <div className="border-t border-border px-3 py-4 sm:px-5">
          <ProductDetailField
            label="Conversion Rate"
            value={formatProductConversion(
              product.conversionRate,
              buyUnit,
              sellUnit,
            )}
            emptyLabel="No conversion"
          />
        </div>
      ) : null}
    </section>
  );
}
