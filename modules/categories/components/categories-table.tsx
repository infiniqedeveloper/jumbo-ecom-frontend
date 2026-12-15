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
import { formatCategoryUpdatedAt } from "@/modules/categories/helpers/format-category-date";
import type { Category } from "@/types/categories";

import CategoryCell from "./category-cell";
import CategoryRowActions from "./category-row-actions";
import CategoryStatusCell from "./category-status-cell";
import NewCategoryButton from "./new-category-button";

const columnHelper = createDataTableColumnHelper<Category>();

interface IProps {
  categories: Category[];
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
  onEditCategory: (category: Category) => void;
  onDeleteCategory: (category: Category) => void;
  onAddCategory: () => void;
}

export default function CategoriesTable({
  categories,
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
  onEditCategory,
  onDeleteCategory,
  onAddCategory,
}: IProps) {
  const columns = useMemo(
    () =>
      columnHelper.columns([
        columnHelper.accessor("name", {
          header: "Category",
          meta: { width: "320px", className: "whitespace-normal" },
          cell: ({ row }) => <CategoryCell category={row.original} />,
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
          cell: ({ row }) => <CategoryStatusCell category={row.original} />,
        }),
        columnHelper.accessor("updatedAt", {
          header: "Updated",
          meta: { width: "160px" },
          cell: ({ getValue }) => (
            <EmptyValue
              value={formatCategoryUpdatedAt(getValue())}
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
            <CategoryRowActions
              categoryName={row.original.name}
              onEdit={() => onEditCategory(row.original)}
              onDelete={() => onDeleteCategory(row.original)}
            />
          ),
        }),
      ]),
    [onDeleteCategory, onEditCategory],
  );

  return (
    <div className="flex flex-col gap-4">
      <DataTable
        columns={columns}
        data={categories}
        loading={loading}
        sorting={sorting}
        onSortingChange={onSortingChange}
        tableClassName="[&_thead_th]:px-4 [&_tbody_td]:px-4 [&_tbody_td]:py-3"
        NoData={
          <ListingEmptyState
            hasActiveFilters={hasActiveFilters}
            emptyTitle="No categories yet"
            filteredTitle="No categories match"
            filteredDescription="Try a different search or status."
            action={
              <NewCategoryButton isLabelVisible onClick={onAddCategory} />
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
