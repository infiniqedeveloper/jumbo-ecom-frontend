"use client";

import SearchInput from "@/components/common/search-input";
import type { RoleStatusFilter } from "@/types/roles";

import RoleStatusFilters from "./role-status-filters";

interface IProps {
  search: string;
  status: RoleStatusFilter;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: RoleStatusFilter) => void;
}

export default function RolesToolbar({
  search,
  status,
  onSearchChange,
  onStatusChange,
}: IProps) {
  return (
    <div className="flex w-full min-w-0 flex-col gap-3 sm:flex-row sm:items-center">
      <RoleStatusFilters value={status} onChange={onStatusChange} />
      <div className="w-full min-w-0 sm:ml-auto sm:w-[240px]">
        <SearchInput
          value={search}
          onValueChange={onSearchChange}
          size="sm"
          placeholder="Search by name or slug..."
        />
      </div>
    </div>
  );
}
