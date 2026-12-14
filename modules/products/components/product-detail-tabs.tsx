"use client";

import CountTabs from "@/components/common/count-tabs";

export type ProductDetailTabValue = "details" | "variations" | "conversion";

interface IProps {
  value: ProductDetailTabValue;
  onValueChange: (value: ProductDetailTabValue) => void;
  variationCount: number;
}

export default function ProductDetailTabs({
  value,
  onValueChange,
  variationCount,
}: IProps) {
  return (
    <CountTabs
      ariaLabel="Product sections"
      className="gap-4 overflow-x-auto sm:gap-6 lg:gap-8"
      value={value}
      onChange={onValueChange}
      options={[
        { value: "details", label: "Details" },
        { value: "variations", label: "Variations", count: variationCount },
        { value: "conversion", label: "Conversion" },
      ]}
    />
  );
}
