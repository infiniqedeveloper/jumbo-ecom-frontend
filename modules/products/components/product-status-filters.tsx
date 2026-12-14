"use client";

import StatusCountFilters from "@/components/common/status-count-filters";
import type { ProductStatusFilter } from "@/types/products";

interface IProps {
  value: ProductStatusFilter;
  onChange: (value: ProductStatusFilter) => void;
}

export default function ProductStatusFilters({ value, onChange }: IProps) {
  return (
    <StatusCountFilters
      ariaLabel="Product status"
      value={value}
      onChange={onChange}
      options={[
        { value: "all", label: "All" },
        { value: "active", label: "Active" },
        { value: "inactive", label: "Inactive" },
      ]}
    />
  );
}
