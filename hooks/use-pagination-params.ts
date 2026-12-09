import { useMemo } from "react";

import { env } from "@/lib/config";
import type { SortOrder } from "@/types/base";

type UsePaginationParamsOptions<TStatus extends string = string> = {
  currentPage: number;
  pageSize?: number;
  search?: string;
  sortBy?: string;
  sortOrder?: SortOrder;
  status?: TStatus;
};

export function usePaginationParams<TStatus extends string = string>({
  currentPage,
  pageSize = env.defaultPageSize,
  search,
  sortBy,
  sortOrder,
  status,
}: UsePaginationParamsOptions<TStatus>) {
  const trimmedSearch = search?.trim();

  return useMemo(
    () => ({
      offset: (currentPage - 1) * pageSize,
      limit: pageSize,
      ...(trimmedSearch ? { search: trimmedSearch } : {}),
      ...(sortBy && sortOrder ? { sortBy, sortOrder } : {}),
      ...(status ? { status } : {}),
    }),
    [currentPage, pageSize, trimmedSearch, sortBy, sortOrder, status],
  );
}
