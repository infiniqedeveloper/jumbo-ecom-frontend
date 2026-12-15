"use client";

import SearchInput from "@/components/common/search-input";
import BannerStatusFilters from "@/modules/banners/components/banner-status-filters";
import type { BannerStatusFilter } from "@/types/banners";

interface IProps {
  search: string;
  status: BannerStatusFilter;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: BannerStatusFilter) => void;
}

export default function BannersToolbar({
  search,
  status,
  onSearchChange,
  onStatusChange,
}: IProps) {
  return (
    <div className="flex w-full min-w-0 flex-col gap-3 sm:flex-row sm:items-center">
      <BannerStatusFilters value={status} onChange={onStatusChange} />
      <div className="w-full min-w-0 sm:ml-auto sm:w-[240px]">
        <SearchInput
          value={search}
          onValueChange={onSearchChange}
          size="sm"
          placeholder="Search by name..."
        />
      </div>
    </div>
  );
}
