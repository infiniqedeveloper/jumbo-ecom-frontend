"use client";

import StatusCountFilters from "@/components/common/status-count-filters";
import type { ProductFilterConfigStatusFilter } from "@/types/product-filter-configs";

interface IProps {
  value: ProductFilterConfigStatusFilter;
  onChange: (value: ProductFilterConfigStatusFilter) => void;
}

export default function ProductFilterConfigStatusFilters({
  value,
  onChange,
}: IProps) {
  return (
    <StatusCountFilters
      ariaLabel="Filter configuration status"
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
