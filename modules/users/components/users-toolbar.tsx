"use client";

import SearchInput from "@/components/common/search-input";
import type { UserStatusFilter } from "@/types/users";

import UserStatusFilters from "./user-status-filters";

interface IProps {
  search: string;
  status: UserStatusFilter;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: UserStatusFilter) => void;
}

export default function UsersToolbar({
  search,
  status,
  onSearchChange,
  onStatusChange,
}: IProps) {
  return (
    <div className="flex w-full min-w-0 flex-col gap-3 sm:flex-row sm:items-center">
      <UserStatusFilters value={status} onChange={onStatusChange} />
      <div className="w-full min-w-0 sm:ml-auto sm:w-[240px]">
        <SearchInput
          value={search}
          onValueChange={onSearchChange}
          size="sm"
          placeholder="Search by name, email, or contact..."
        />
      </div>
    </div>
  );
}
