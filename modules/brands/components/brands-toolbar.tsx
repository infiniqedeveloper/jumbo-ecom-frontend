"use client";

import SearchInput from "@/components/common/search-input";
import BrandStatusFilters from "@/modules/brands/components/brand-status-filters";
import type { BrandStatusFilter } from "@/types/brands";

interface IProps {
  search: string;
  status: BrandStatusFilter;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: BrandStatusFilter) => void;
}

export default function BrandsToolbar({
  search,
  status,
  onSearchChange,
  onStatusChange,
}: IProps) {
  return (
    <div className="flex w-full min-w-0 flex-col gap-3 sm:flex-row sm:items-center">
      <BrandStatusFilters value={status} onChange={onStatusChange} />
      <div className="w-full min-w-0 sm:ml-auto sm:w-[240px]">
        <SearchInput
          value={search}
          onValueChange={onSearchChange}
          size="sm"
          placeholder="Search by name or description..."
        />
      </div>
    </div>
  );
}
