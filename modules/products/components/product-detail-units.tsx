import EmptyValue from "@/components/common/empty-value";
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
    <section className="min-w-0 rounded-2xl border border-border bg-card p-3 sm:p-5">
      <h2 className="text-sm font-semibold text-foreground">Units</h2>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <div className="min-w-0 rounded-xl border border-border bg-muted/30 px-3 py-3 sm:px-3.5">
          <p className="text-[11px] font-medium tracking-wide text-muted-foreground uppercase">
            Customer Buy Unit
          </p>
          <p className="mt-1">
            <EmptyValue
              value={buyUnit}
              emptyLabel="No buy unit"
              className="font-semibold"
            />
          </p>
        </div>
        <div className="min-w-0 rounded-xl border border-border bg-muted/30 px-3 py-3 sm:px-3.5">
          <p className="text-[11px] font-medium tracking-wide text-muted-foreground uppercase">
            AD Sell Unit
          </p>
          <p className="mt-1">
            <EmptyValue
              value={sellUnit}
              emptyLabel="No sell unit"
              className="font-semibold"
            />
          </p>
        </div>
        {showConversion ? (
          <div className="min-w-0 rounded-xl border border-border bg-brand-primary/5 px-3 py-3 sm:col-span-2 sm:px-3.5">
            <p className="text-[11px] font-medium tracking-wide text-muted-foreground uppercase">
              Conversion Rate
            </p>
            <p className="mt-1">
              <EmptyValue
                value={formatProductConversion(
                  product.conversionRate,
                  buyUnit,
                  sellUnit,
                )}
                emptyLabel="No conversion"
                className="font-semibold"
              />
            </p>
          </div>
        ) : null}
      </div>
    </section>
  );
}
