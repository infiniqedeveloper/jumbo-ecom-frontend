"use client";

import SearchInput from "@/components/common/search-input";
import CategoryStatusFilters from "@/modules/categories/components/category-status-filters";
import type { CategoryStatusFilter } from "@/types/categories";

interface IProps {
  search: string;
  status: CategoryStatusFilter;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: CategoryStatusFilter) => void;
}

export default function CategoriesToolbar({
  search,
  status,
  onSearchChange,
  onStatusChange,
}: IProps) {
  return (
    <div className="flex w-full min-w-0 flex-col gap-3 sm:flex-row sm:items-center">
      <CategoryStatusFilters value={status} onChange={onStatusChange} />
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
