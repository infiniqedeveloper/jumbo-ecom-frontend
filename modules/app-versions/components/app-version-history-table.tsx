"use client";

import { useMemo } from "react";

import DataTable, {
  createDataTableColumnHelper,
} from "@/components/common/data-table";
import EmptyValue from "@/components/common/empty-value";
import ListingEmptyState from "@/components/common/listing-empty-state";
import TablePagination from "@/components/common/table-pagination";
import { formatIstDateTime } from "@/modules/app-versions/helpers/format-ist-datetime";
import {
  formatHistoryAction,
  formatHistoryActor,
  formatHistoryPlatform,
  formatHistoryVersionBuild,
} from "@/modules/app-versions/helpers/history-display";
import type { AppVersionHistoryItem } from "@/types/app-versions";

import AppVersionHistoryChangeCell from "./app-version-history-change-cell";

const columnHelper = createDataTableColumnHelper<AppVersionHistoryItem>();

interface IProps {
  history: AppVersionHistoryItem[];
  loading?: boolean;
  total: number;
  page: number;
  pageSize: number;
  hasActiveFilters: boolean;
  onPageChange: (page: number) => void;
  onPageSizeChange: (pageSize: number) => void;
  onResetFilters: () => void;
}

export default function AppVersionHistoryTable({
  history,
  loading = false,
  total,
  page,
  pageSize,
  hasActiveFilters,
  onPageChange,
  onPageSizeChange,
  onResetFilters,
}: IProps) {
  const columns = useMemo(
    () =>
      columnHelper.columns([
        columnHelper.accessor("createdAt", {
          header: "Date/Time",
          enableSorting: false,
          meta: { width: "190px" },
          cell: ({ getValue }) => (
            <EmptyValue
              value={formatIstDateTime(getValue())}
              emptyLabel="No date"
            />
          ),
        }),
        columnHelper.accessor("platform", {
          header: "Platform",
          enableSorting: false,
          meta: { width: "110px" },
          cell: ({ getValue }) => (
            <EmptyValue
              value={formatHistoryPlatform(String(getValue()))}
              emptyLabel="Unknown"
            />
          ),
        }),
        columnHelper.display({
          id: "action",
          header: "Action",
          enableSorting: false,
          meta: { width: "150px" },
          cell: ({ row }) => (
            <EmptyValue
              value={formatHistoryAction(row.original)}
              emptyLabel="Unknown"
            />
          ),
        }),
        columnHelper.display({
          id: "versionBuild",
          header: "Version / Build",
          enableSorting: false,
          meta: { width: "150px" },
          cell: ({ row }) => (
            <EmptyValue
              value={formatHistoryVersionBuild(row.original)}
              emptyLabel="No version"
            />
          ),
        }),
        columnHelper.display({
          id: "changedBy",
          header: "Changed By",
          enableSorting: false,
          meta: { width: "160px" },
          cell: ({ row }) => (
            <EmptyValue
              value={formatHistoryActor(row.original)}
              emptyLabel="No actor"
            />
          ),
        }),
        columnHelper.display({
          id: "changes",
          header: "Old → New",
          enableSorting: false,
          meta: { width: "280px", className: "whitespace-normal" },
          cell: ({ row }) => (
            <AppVersionHistoryChangeCell item={row.original} />
          ),
        }),
      ]),
    [],
  );

  return (
    <div className="flex flex-col gap-4">
      <DataTable
        columns={columns}
        data={history}
        loading={loading}
        tableClassName="[&_thead_th]:px-4 [&_tbody_td]:px-4 [&_tbody_td]:py-3"
        NoData={
          <ListingEmptyState
            hasActiveFilters={hasActiveFilters}
            emptyTitle="No history yet"
            filteredTitle="No history matches"
            filteredDescription="Try a different platform or action."
            onResetFilters={onResetFilters}
          />
        }
      />
      {total > 0 ? (
        <TablePagination
          page={page}
          pageSize={pageSize}
          totalCount={total}
          isLoading={loading}
          onPageChange={onPageChange}
          onPageSizeChange={onPageSizeChange}
        />
      ) : null}
    </div>
  );
}
