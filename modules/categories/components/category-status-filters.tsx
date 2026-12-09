"use client";

import StatusCountFilters from "@/components/common/status-count-filters";
import type { CategoryStatusFilter } from "@/types/categories";

interface IProps {
  value: CategoryStatusFilter;
  onChange: (value: CategoryStatusFilter) => void;
}

export default function CategoryStatusFilters({ value, onChange }: IProps) {
  return (
    <StatusCountFilters
      ariaLabel="Category status"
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
