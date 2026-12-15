"use client";

import { useMemo } from "react";
import type { OnChangeFn, SortingState } from "@tanstack/react-table";

import DataTable, {
  createDataTableColumnHelper,
} from "@/components/common/data-table";
import EmptyValue from "@/components/common/empty-value";
import ListingEmptyState from "@/components/common/listing-empty-state";
import TablePagination from "@/components/common/table-pagination";
import { formatBannerUpdatedAt } from "@/modules/banners/helpers/format-banner-date";
import type { Banner } from "@/types/banners";

import BannerCell from "./banner-cell";
import BannerRowActions from "./banner-row-actions";
import BannerStatusCell from "./banner-status-cell";
import NewBannerButton from "./new-banner-button";

const columnHelper = createDataTableColumnHelper<Banner>();

interface IProps {
  banners: Banner[];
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
  onEditBanner: (banner: Banner) => void;
  onDeleteBanner: (banner: Banner) => void;
  onAddBanner: () => void;
}

export default function BannersTable({
  banners,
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
  onEditBanner,
  onDeleteBanner,
  onAddBanner,
}: IProps) {
  const columns = useMemo(
    () =>
      columnHelper.columns([
        columnHelper.accessor("name", {
          header: "Banner",
          meta: { width: "360px", className: "whitespace-normal" },
          cell: ({ row }) => <BannerCell banner={row.original} />,
        }),
        columnHelper.accessor("sortOrder", {
          header: "Order",
          meta: { width: "120px" },
          cell: ({ getValue }) => (
            <EmptyValue value={String(getValue())} emptyLabel="No order" />
          ),
        }),
        columnHelper.accessor("isActive", {
          header: "Status",
          meta: { align: "center", width: "130px" },
          cell: ({ row }) => <BannerStatusCell banner={row.original} />,
        }),
        columnHelper.accessor("updatedAt", {
          header: "Updated",
          meta: { width: "160px" },
          cell: ({ getValue }) => (
            <EmptyValue
              value={formatBannerUpdatedAt(getValue())}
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
            <BannerRowActions
              bannerName={row.original.name}
              onEdit={() => onEditBanner(row.original)}
              onDelete={() => onDeleteBanner(row.original)}
            />
          ),
        }),
      ]),
    [onDeleteBanner, onEditBanner],
  );

  return (
    <div className="flex flex-col gap-4">
      <DataTable
        columns={columns}
        data={banners}
        loading={loading}
        sorting={sorting}
        onSortingChange={onSortingChange}
        tableClassName="[&_thead_th]:px-4 [&_tbody_td]:px-4 [&_tbody_td]:py-3"
        NoData={
          <ListingEmptyState
            hasActiveFilters={hasActiveFilters}
            emptyTitle="No banners yet"
            filteredTitle="No banners match"
            filteredDescription="Try a different search or status."
            action={<NewBannerButton isLabelVisible onClick={onAddBanner} />}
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
