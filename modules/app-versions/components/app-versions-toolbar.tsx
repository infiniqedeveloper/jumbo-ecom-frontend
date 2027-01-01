"use client";

import CustomSelect from "@/components/common/custom-select";
import SearchInput from "@/components/common/search-input";
import type { AppVersionStatusFilter } from "@/types/app-versions";

interface IProps {
  search: string;
  status: AppVersionStatusFilter;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: AppVersionStatusFilter) => void;
}

const STATUS_OPTIONS = [
  { label: "All statuses", value: "all" },
  { label: "Active", value: "ACTIVE" },
  { label: "Inactive", value: "INACTIVE" },
];

export default function AppVersionsToolbar({
  search,
  status,
  onSearchChange,
  onStatusChange,
}: IProps) {
  return (
    <div className="flex w-full min-w-0 flex-col gap-3 sm:flex-row sm:items-center">
      <div className="w-full min-w-0 sm:w-[180px]">
        <CustomSelect
          options={STATUS_OPTIONS}
          value={status}
          onValueChange={(value) =>
            onStatusChange((value as AppVersionStatusFilter) || "all")
          }
          placeholder="All statuses"
          isSearchable={false}
          size="sm"
        />
      </div>
      <div className="w-full min-w-0 sm:ml-auto sm:w-[260px]">
        <SearchInput
          value={search}
          onValueChange={onSearchChange}
          size="sm"
          placeholder="Search by version, title, or notes..."
        />
      </div>
    </div>
  );
}
