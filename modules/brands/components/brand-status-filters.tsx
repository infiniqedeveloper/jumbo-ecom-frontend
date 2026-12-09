"use client";

import StatusCountFilters from "@/components/common/status-count-filters";
import { useBrandStatistics } from "@/modules/brands/hooks/use-brand-statistics";
import type { BrandStatusFilter } from "@/types/brands";

interface IProps {
  value: BrandStatusFilter;
  onChange: (value: BrandStatusFilter) => void;
}

export default function BrandStatusFilters({ value, onChange }: IProps) {
  const { statistics } = useBrandStatistics();

  return (
    <StatusCountFilters
      ariaLabel="Brand status"
      value={value}
      onChange={onChange}
      options={[
        { value: "all", label: "All", count: statistics?.total },
        { value: "active", label: "Active", count: statistics?.active },
        { value: "inactive", label: "Inactive", count: statistics?.inactive },
      ]}
    />
  );
}
