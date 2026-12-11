"use client";

import SearchInput from "@/components/common/search-input";
import UnitStatusFilters from "@/modules/units/components/unit-status-filters";
import type { UnitStatusFilter } from "@/types/units";

interface IProps {
  search: string;
  status: UnitStatusFilter;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: UnitStatusFilter) => void;
}

export default function UnitsToolbar({
  search,
  status,
  onSearchChange,
  onStatusChange,
}: IProps) {
  return (
    <div className="flex w-full min-w-0 flex-col gap-3 sm:flex-row sm:items-center">
      <UnitStatusFilters value={status} onChange={onStatusChange} />
      <div className="w-full min-w-0 sm:ml-auto sm:w-[240px]">
        <SearchInput
          value={search}
          onValueChange={onSearchChange}
          size="sm"
          placeholder="Search by name or short code..."
        />
      </div>
    </div>
  );
}
