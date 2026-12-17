import { Tag } from "lucide-react";

import { formatProductRate } from "@/modules/products/helpers/product-detail-display";

interface IProps {
  amount: number;
}

export default function ProductDetailDiscountBadge({ amount }: IProps) {
  return (
    <span className="product-discount-badge relative inline-flex shrink-0 items-center gap-1 overflow-hidden rounded-full bg-emerald-600 px-2.5 py-1 text-xs font-semibold text-white">
      <Tag className="product-discount-badge-icon size-3.5" aria-hidden />
      <span className="relative">{formatProductRate(amount)} off</span>
      <span
        className="product-discount-badge-shine pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/70 to-transparent"
        aria-hidden
      />
    </span>
  );
}
