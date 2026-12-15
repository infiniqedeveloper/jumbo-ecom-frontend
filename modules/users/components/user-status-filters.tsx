"use client";

import StatusCountFilters from "@/components/common/status-count-filters";
import type { UserStatusFilter } from "@/types/users";

interface IProps {
  value: UserStatusFilter;
  onChange: (value: UserStatusFilter) => void;
}

export default function UserStatusFilters({ value, onChange }: IProps) {
  return (
    <StatusCountFilters
      ariaLabel="User status"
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
