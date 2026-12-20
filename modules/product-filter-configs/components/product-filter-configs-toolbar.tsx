"use client";

import SearchInput from "@/components/common/search-input";
import ProductFilterConfigStatusFilters from "@/modules/product-filter-configs/components/product-filter-config-status-filters";
import type { ProductFilterConfigStatusFilter } from "@/types/product-filter-configs";

interface IProps {
  search: string;
  status: ProductFilterConfigStatusFilter;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: ProductFilterConfigStatusFilter) => void;
}

export default function ProductFilterConfigsToolbar({
  search,
  status,
  onSearchChange,
  onStatusChange,
}: IProps) {
  return (
    <div className="flex w-full min-w-0 flex-col gap-3 sm:flex-row sm:items-center">
      <ProductFilterConfigStatusFilters value={status} onChange={onStatusChange} />
      <div className="w-full min-w-0 sm:ml-auto sm:w-[240px]">
        <SearchInput
          value={search}
          onValueChange={onSearchChange}
          size="sm"
          placeholder="Search by category or brand..."
        />
      </div>
    </div>
  );
}
