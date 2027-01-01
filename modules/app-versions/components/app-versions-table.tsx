"use client";

import { useMemo } from "react";
import type { OnChangeFn, SortingState } from "@tanstack/react-table";

import DataTable, {
  createDataTableColumnHelper,
} from "@/components/common/data-table";
import EmptyValue from "@/components/common/empty-value";
import ListingEmptyState from "@/components/common/listing-empty-state";
import TablePagination from "@/components/common/table-pagination";
import { Button } from "@/components/ui/button";
import { formatIstDateTime } from "@/modules/app-versions/helpers/ist-datetime";
import type { AppVersion } from "@/types/app-versions";

import AppVersionRowActions from "./app-version-row-actions";
import AppVersionStatusChip from "./app-version-status-chip";

const columnHelper = createDataTableColumnHelper<AppVersion>();

interface IProps {
  releases: AppVersion[];
  loading?: boolean;
  total: number;
  page: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (pageSize: number) => void;
  sorting: SortingState;
  onSortingChange: OnChangeFn<SortingState>;
  hasActiveFilters: boolean;
  onResetFilters: () => void;
  onEditRelease: (release: AppVersion) => void;
  onActivateRelease: (release: AppVersion) => void;
  onViewHistory: (release: AppVersion) => void;
  onDeleteRelease: (release: AppVersion) => void;
  onAddRelease: () => void;
}

export default function AppVersionsTable({
  releases,
  loading = false,
  total,
  page,
  pageSize,
  onPageChange,
  onPageSizeChange,
  sorting,
  onSortingChange,
  hasActiveFilters,
  onResetFilters,
  onEditRelease,
  onActivateRelease,
  onViewHistory,
  onDeleteRelease,
  onAddRelease,
}: IProps) {
  const columns = useMemo(
    () =>
      columnHelper.columns([
        columnHelper.accessor("version", {
          header: "Version",
          meta: { width: "120px" },
          cell: ({ getValue }) => (
            <EmptyValue value={getValue()} emptyLabel="No version" />
          ),
        }),
        columnHelper.accessor("buildNumber", {
          header: "Build",
          meta: { width: "90px" },
          cell: ({ getValue }) => (
            <EmptyValue
              value={
                typeof getValue() === "number" ? String(getValue()) : ""
              }
              emptyLabel="No build"
            />
          ),
        }),
        columnHelper.accessor("updateType", {
          header: "Update type",
          meta: { width: "120px" },
          cell: ({ getValue }) => (
            <EmptyValue value={getValue()} emptyLabel="No update type" />
          ),
        }),
        columnHelper.accessor("title", {
          header: "Title",
          meta: { width: "220px", className: "whitespace-normal" },
          cell: ({ getValue }) => (
            <EmptyValue value={getValue()} emptyLabel="No title" />
          ),
        }),
        columnHelper.accessor("status", {
          header: "Status",
          meta: { align: "center", width: "120px" },
          cell: ({ row }) => <AppVersionStatusChip status={row.original.status} />,
        }),
        columnHelper.accessor("releasedAt", {
          header: "Released",
          meta: { width: "180px" },
          cell: ({ getValue }) => (
            <EmptyValue
              value={formatIstDateTime(getValue())}
              emptyLabel="No release date"
            />
          ),
        }),
        columnHelper.accessor("updatedAt", {
          header: "Updated",
          meta: { width: "180px" },
          cell: ({ getValue }) => (
            <EmptyValue
              value={formatIstDateTime(getValue())}
              emptyLabel="No date"
            />
          ),
        }),
        columnHelper.display({
          id: "actions",
          header: "Actions",
          enableSorting: false,
          meta: { align: "right", width: "90px" },
          cell: ({ row }) => (
            <AppVersionRowActions
              release={row.original}
              onEdit={() => onEditRelease(row.original)}
              onActivate={() => onActivateRelease(row.original)}
              onViewHistory={() => onViewHistory(row.original)}
              onDelete={() => onDeleteRelease(row.original)}
            />
          ),
        }),
      ]),
    [onActivateRelease, onDeleteRelease, onEditRelease, onViewHistory],
  );

  return (
    <div className="flex flex-col gap-4">
      <DataTable
        columns={columns}
        data={releases}
        loading={loading}
        sorting={sorting}
        onSortingChange={onSortingChange}
        getRowClassName={(release) =>
          release.status === "ACTIVE" ? "bg-brand-primary/5" : undefined
        }
        tableClassName="[&_thead_th]:px-4 [&_tbody_td]:px-4 [&_tbody_td]:py-3"
        NoData={
          <ListingEmptyState
            hasActiveFilters={hasActiveFilters}
            emptyTitle="No releases yet"
            filteredTitle="No releases match"
            filteredDescription="Try a different search or status."
            action={
              <Button
                type="button"
                size="sm"
                className="h-8 w-auto rounded-lg px-3 text-sm"
                onClick={onAddRelease}
              >
                Add Release
              </Button>
            }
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
