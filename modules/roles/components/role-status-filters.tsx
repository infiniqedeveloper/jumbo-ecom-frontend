"use client";

import StatusCountFilters from "@/components/common/status-count-filters";
import type { RoleStatusFilter } from "@/types/roles";

interface IProps {
  value: RoleStatusFilter;
  onChange: (value: RoleStatusFilter) => void;
}

export default function RoleStatusFilters({ value, onChange }: IProps) {
  return (
    <StatusCountFilters
      ariaLabel="Role status"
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
