"use client";

import { useMemo } from "react";

import DataTable, {
  createDataTableColumnHelper,
} from "@/components/common/data-table";
import EmptyValue from "@/components/common/empty-value";
import ListingEmptyState from "@/components/common/listing-empty-state";
import TablePagination from "@/components/common/table-pagination";
import { formatIstDateTime } from "@/modules/app-versions/helpers/format-ist-datetime";
import type { AppVersionBump } from "@/modules/app-versions/helpers/version";
import type { AppVersion, AppVersionPlatform } from "@/types/app-versions";

import AddReleaseButton from "./add-release-button";
import AppVersionRowActions from "./app-version-row-actions";
import AppVersionStatusCell from "./app-version-status-cell";
import AppVersionStoreUrlCell from "./app-version-store-url-cell";
import AppVersionUpdateTypeChip from "./app-version-update-type-chip";

const columnHelper = createDataTableColumnHelper<AppVersion>();

interface IProps {
  platform: AppVersionPlatform;
  appVersions: AppVersion[];
  loading?: boolean;
  total: number;
  page: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (pageSize: number) => void;
  onEditAppVersion: (appVersion: AppVersion) => void;
  onDeleteAppVersion: (appVersion: AppVersion) => void;
  onAddRelease: (bump: AppVersionBump) => void;
}

export default function AppVersionsTable({
  platform,
  appVersions,
  loading = false,
  total,
  page,
  pageSize,
  onPageChange,
  onPageSizeChange,
  onEditAppVersion,
  onDeleteAppVersion,
  onAddRelease,
}: IProps) {
  const columns = useMemo(
    () =>
      columnHelper.columns([
        columnHelper.accessor("version", {
          header: "Version",
          enableSorting: false,
          meta: { width: "120px" },
        }),
        columnHelper.accessor("buildNumber", {
          header: "Build",
          enableSorting: false,
          meta: { width: "100px" },
          cell: ({ getValue }) => {
            const value = getValue();

            return (
              <EmptyValue
                value={typeof value === "number" ? String(value) : ""}
                emptyLabel="No build"
              />
            );
          },
        }),
        columnHelper.accessor("updateType", {
          header: "Update Type",
          enableSorting: false,
          meta: { width: "130px" },
          cell: ({ getValue }) => (
            <AppVersionUpdateTypeChip updateType={getValue()} />
          ),
        }),
        columnHelper.accessor("storeUrl", {
          header: "Store URL",
          enableSorting: false,
          meta: { width: "240px", className: "whitespace-normal" },
          cell: ({ getValue }) => (
            <AppVersionStoreUrlCell storeUrl={getValue()} />
          ),
        }),
        columnHelper.accessor("isActive", {
          header: "Status",
          enableSorting: false,
          meta: { align: "center", width: "120px" },
          cell: ({ row }) => (
            <AppVersionStatusCell appVersion={row.original} />
          ),
        }),
        columnHelper.accessor("createdAt", {
          header: "Created At",
          enableSorting: false,
          meta: { width: "190px" },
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
          meta: { align: "right", width: "120px" },
          cell: ({ row }) => (
            <AppVersionRowActions
              version={row.original.version}
              onEdit={() => onEditAppVersion(row.original)}
              onDelete={() => onDeleteAppVersion(row.original)}
            />
          ),
        }),
      ]),
    [onDeleteAppVersion, onEditAppVersion],
  );

  return (
    <div className="flex flex-col gap-4">
      <DataTable
        columns={columns}
        data={appVersions}
        loading={loading}
        tableClassName="[&_thead_th]:px-4 [&_tbody_td]:px-4 [&_tbody_td]:py-3"
        NoData={
          <ListingEmptyState
            hasActiveFilters={false}
            emptyTitle={`No ${platform === "android" ? "Android" : "iOS"} releases yet`}
            filteredTitle="No releases match"
            filteredDescription="Try a different filter."
            action={
              <AddReleaseButton isLabelVisible onSelectBump={onAddRelease} />
            }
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
