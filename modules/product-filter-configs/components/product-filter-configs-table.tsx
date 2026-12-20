"use client";

import { useMemo } from "react";
import type { OnChangeFn, SortingState } from "@tanstack/react-table";

import DataTable, {
  createDataTableColumnHelper,
} from "@/components/common/data-table";
import EmptyValue from "@/components/common/empty-value";
import ListingEmptyState from "@/components/common/listing-empty-state";
import TablePagination from "@/components/common/table-pagination";
import { formatProductFilterConfigUpdatedAt } from "@/modules/product-filter-configs/helpers/format-product-filter-config-date";
import type { ProductFilterConfig } from "@/types/product-filter-configs";

import NewProductFilterConfigButton from "./new-product-filter-config-button";
import ProductFilterConfigRowActions from "./product-filter-config-row-actions";
import ProductFilterConfigStatusCell from "./product-filter-config-status-cell";

const columnHelper = createDataTableColumnHelper<ProductFilterConfig>();

interface IProps {
  configs: ProductFilterConfig[];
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
  onPreviewConfig: (config: ProductFilterConfig) => void;
  onEditConfig: (config: ProductFilterConfig) => void;
  onDeleteConfig: (config: ProductFilterConfig) => void;
  onAddConfig: () => void;
}

export default function ProductFilterConfigsTable({
  configs,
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
  onPreviewConfig,
  onEditConfig,
  onDeleteConfig,
  onAddConfig,
}: IProps) {
  const columns = useMemo(
    () =>
      columnHelper.columns([
        columnHelper.accessor("scopeName", {
          header: "Applies to",
          cell: ({ row }) => (
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-foreground">
                {row.original.scopeName}
              </p>
              <p className="text-xs capitalize text-muted-foreground">
                {row.original.scopeType}
              </p>
            </div>
          ),
        }),
        columnHelper.display({
          id: "filters",
          header: "Filters",
          cell: ({ row }) => {
            const enabled = row.original.items.filter((item) => item.isActive);

            if (enabled.length === 0) {
              return <EmptyValue value="" emptyLabel="No filters" />;
            }

            return (
              <span className="text-sm text-foreground">
                {enabled.map((item) => item.attributeName).join(", ")}
              </span>
            );
          },
        }),
        columnHelper.accessor("updatedAt", {
          header: "Updated",
          cell: ({ getValue }) => (
            <span className="text-sm text-foreground">
              {formatProductFilterConfigUpdatedAt(getValue())}
            </span>
          ),
        }),
        columnHelper.display({
          id: "status",
          header: "Status",
          cell: ({ row }) => (
            <ProductFilterConfigStatusCell config={row.original} />
          ),
        }),
        columnHelper.display({
          id: "actions",
          header: "",
          cell: ({ row }) => (
            <ProductFilterConfigRowActions
              scopeName={row.original.scopeName}
              onPreview={() => onPreviewConfig(row.original)}
              onEdit={() => onEditConfig(row.original)}
              onDelete={() => onDeleteConfig(row.original)}
            />
          ),
        }),
      ]),
    [onDeleteConfig, onEditConfig, onPreviewConfig],
  );

  return (
    <div className="flex flex-col gap-4">
      <DataTable
        columns={columns}
        data={configs}
        loading={loading}
        sorting={sorting}
        onSortingChange={onSortingChange}
        rowClick={onEditConfig}
        tableClassName="[&_thead_th]:px-4 [&_tbody_td]:px-4 [&_tbody_td]:py-3"
        NoData={
          <ListingEmptyState
            hasActiveFilters={hasActiveFilters}
            emptyTitle="No filter configurations yet"
            filteredTitle="No filter configurations match"
            filteredDescription="Try a different search or status."
            action={
              <NewProductFilterConfigButton
                isLabelVisible
                onClick={onAddConfig}
              />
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
