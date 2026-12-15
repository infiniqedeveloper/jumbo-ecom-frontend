"use client";

import { useMemo } from "react";
import type { OnChangeFn, SortingState } from "@tanstack/react-table";

import DataTable, {
  createDataTableColumnHelper,
} from "@/components/common/data-table";
import EmptyValue from "@/components/common/empty-value";
import CountLabelCell from "@/components/common/count-label-cell";
import ListingEmptyState from "@/components/common/listing-empty-state";
import TablePagination from "@/components/common/table-pagination";
import { formatBrandUpdatedAt } from "@/modules/brands/helpers/format-brand-date";
import type { Brand } from "@/types/brands";

import BrandCell from "./brand-cell";
import BrandRowActions from "./brand-row-actions";
import BrandStatusCell from "./brand-status-cell";
import NewBrandButton from "./new-brand-button";

const columnHelper = createDataTableColumnHelper<Brand>();

interface IProps {
  brands: Brand[];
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
  onEditBrand: (brand: Brand) => void;
  onDeleteBrand: (brand: Brand) => void;
  onAddBrand: () => void;
}

export default function BrandsTable({
  brands,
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
  onEditBrand,
  onDeleteBrand,
  onAddBrand,
}: IProps) {
  const columns = useMemo(
    () =>
      columnHelper.columns([
        columnHelper.accessor("name", {
          header: "Brand",
          meta: { width: "320px", className: "whitespace-normal" },
          cell: ({ row }) => <BrandCell brand={row.original} />,
        }),
        columnHelper.accessor("productsCount", {
          header: "Products",
          enableSorting: false,
          meta: { width: "160px" },
          cell: ({ getValue }) => (
            <CountLabelCell
              count={getValue()}
              singular="product"
              plural="products"
            />
          ),
        }),
        columnHelper.accessor("isActive", {
          header: "Status",
          meta: { align: "center", width: "130px" },
          cell: ({ row }) => <BrandStatusCell brand={row.original} />,
        }),
        columnHelper.accessor("updatedAt", {
          header: "Updated",
          meta: { width: "160px" },
          cell: ({ getValue }) => (
            <EmptyValue
              value={formatBrandUpdatedAt(getValue())}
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
            <BrandRowActions
              brandName={row.original.name}
              onEdit={() => onEditBrand(row.original)}
              onDelete={() => onDeleteBrand(row.original)}
            />
          ),
        }),
      ]),
    [onDeleteBrand, onEditBrand],
  );

  return (
    <div className="flex flex-col gap-4">
      <DataTable
        columns={columns}
        data={brands}
        loading={loading}
        sorting={sorting}
        onSortingChange={onSortingChange}
        tableClassName="[&_thead_th]:px-4 [&_tbody_td]:px-4 [&_tbody_td]:py-3"
        NoData={
          <ListingEmptyState
            hasActiveFilters={hasActiveFilters}
            emptyTitle="No brands yet"
            filteredTitle="No brands match"
            filteredDescription="Try a different search or status."
            action={<NewBrandButton isLabelVisible onClick={onAddBrand} />}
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
