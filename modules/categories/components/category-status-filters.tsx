"use client";

import StatusCountFilters from "@/components/common/status-count-filters";
import { useCategoryStatistics } from "@/modules/categories/hooks/use-category-statistics";
import type { CategoryStatusFilter } from "@/types/categories";

interface IProps {
  value: CategoryStatusFilter;
  onChange: (value: CategoryStatusFilter) => void;
}

export default function CategoryStatusFilters({ value, onChange }: IProps) {
  const { statistics } = useCategoryStatistics();

  return (
    <StatusCountFilters
      ariaLabel="Category status"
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
