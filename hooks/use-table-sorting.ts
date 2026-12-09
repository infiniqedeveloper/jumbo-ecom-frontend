import { useCallback, useMemo, type SetStateAction } from "react";

import type { DataTableSort } from "@/components/common/data-table";
import type { SortOrder } from "@/types/base";

type UseTableSortingOptions = {
  sortBy?: string;
  orderBy?: SortOrder;
  updateListing: (
    key: "sortBy" | "orderBy" | "currentPage",
    value: string | SortOrder | undefined | number,
  ) => void;
  columnToApiSort?: Record<string, string>;
};

export function useTableSorting({
  sortBy,
  orderBy,
  updateListing,
  columnToApiSort = {},
}: UseTableSortingOptions) {
  const toApiSortBy = useCallback(
    (columnId: string) => columnToApiSort[columnId] ?? columnId,
    [columnToApiSort],
  );

  const toColumnSortId = useCallback(
    (apiSortBy: string) => {
      const match = Object.entries(columnToApiSort).find(
        ([, apiField]) => apiField === apiSortBy,
      );

      return match?.[0] ?? apiSortBy;
    },
    [columnToApiSort],
  );

  const sorting = useMemo((): DataTableSort[] => {
    if (!sortBy || !orderBy) {
      return [];
    }

    return [
      {
        id: toColumnSortId(sortBy),
        desc: orderBy === "DESC",
      },
    ];
  }, [sortBy, orderBy, toColumnSortId]);

  const setSorting = useCallback(
    (updater: SetStateAction<DataTableSort[]>) => {
      const next = typeof updater === "function" ? updater(sorting) : updater;
      const active = next[0];

      if (!active) {
        updateListing("sortBy", undefined);
        updateListing("orderBy", undefined);
      } else {
        updateListing("sortBy", toApiSortBy(active.id));
        updateListing("orderBy", (active.desc ? "DESC" : "ASC") as SortOrder);
      }

      updateListing("currentPage", 1);
    },
    [sorting, updateListing, toApiSortBy],
  );

  return { sorting, setSorting };
}
