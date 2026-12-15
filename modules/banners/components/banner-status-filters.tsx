"use client";

import StatusCountFilters from "@/components/common/status-count-filters";
import type { BannerStatusFilter } from "@/types/banners";

interface IProps {
  value: BannerStatusFilter;
  onChange: (value: BannerStatusFilter) => void;
}

export default function BannerStatusFilters({ value, onChange }: IProps) {
  return (
    <StatusCountFilters
      ariaLabel="Banner status"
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
