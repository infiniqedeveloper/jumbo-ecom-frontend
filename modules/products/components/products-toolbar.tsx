"use client";

import SearchInput from "@/components/common/search-input";
import ProductStatusFilters from "@/modules/products/components/product-status-filters";
import type { ProductStatusFilter } from "@/types/products";

interface IProps {
  search: string;
  status: ProductStatusFilter;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: ProductStatusFilter) => void;
}

export default function ProductsToolbar({
  search,
  status,
  onSearchChange,
  onStatusChange,
}: IProps) {
  return (
    <div className="flex w-full min-w-0 flex-col gap-3 sm:flex-row sm:items-center">
      <ProductStatusFilters value={status} onChange={onStatusChange} />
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
