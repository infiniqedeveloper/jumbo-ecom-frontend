"use client";

import { useMemo } from "react";
import type { OnChangeFn, SortingState } from "@tanstack/react-table";

import DataTable, {
  createDataTableColumnHelper,
} from "@/components/common/data-table";
import EmptyValue from "@/components/common/empty-value";
import ListingEmptyState from "@/components/common/listing-empty-state";
import TablePagination from "@/components/common/table-pagination";
import { formatProductUpdatedAt } from "@/modules/products/helpers/format-product-date";
import { clearNewProductFlowStorage } from "@/modules/products/helpers/product-flow-storage";
import { formatProductUnitPair } from "@/modules/products/helpers/product-list-lookups";
import type { Product } from "@/types/products";

import NewProductButton from "./new-product-button";
import ProductCell from "./product-cell";
import ProductRowActions from "./product-row-actions";
import ProductStatusCell from "./product-status-cell";

const columnHelper = createDataTableColumnHelper<Product>();

interface IProps {
  products: Product[];
  categoryNames: Map<string, string>;
  unitLabels: Map<string, string>;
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
  onOpenProduct: (product: Product) => void;
  onEditProduct: (product: Product) => void;
  onDeleteProduct: (product: Product) => void;
  onAddProduct: () => void;
}

export default function ProductsTable({
  products,
  categoryNames,
  unitLabels,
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
  onOpenProduct,
  onEditProduct,
  onDeleteProduct,
  onAddProduct,
}: IProps) {
  const columns = useMemo(
    () =>
      columnHelper.columns([
        columnHelper.accessor("productName", {
          header: "Product",
          meta: { width: "320px", className: "whitespace-normal" },
          cell: ({ row }) => <ProductCell product={row.original} />,
        }),
        columnHelper.accessor("categoryId", {
          header: "Category",
          meta: { width: "160px", className: "whitespace-normal" },
          cell: ({ getValue }) => (
            <EmptyValue
              value={categoryNames.get(getValue())}
              emptyLabel="No category"
            />
          ),
        }),
        columnHelper.display({
          id: "units",
          header: "Buy & Sell Unit",
          enableSorting: false,
          meta: { width: "200px", className: "whitespace-normal" },
          cell: ({ row }) => {
            const units = formatProductUnitPair(
              row.original.customerBuyUnitId,
              row.original.adSellUnitId,
              unitLabels,
            );

            if (!units.buyUnit && !units.sellUnit) {
              return <EmptyValue value="" emptyLabel="No unit" />;
            }

            return (
              <span className="text-sm">
                <EmptyValue value={units.buyUnit} emptyLabel="No buy unit" />
                <span className="text-foreground"> / </span>
                <EmptyValue value={units.sellUnit} emptyLabel="No sell unit" />
              </span>
            );
          },
        }),
        columnHelper.accessor("isActive", {
          header: "Status",
          meta: { align: "center", width: "130px" },
          cell: ({ row }) => <ProductStatusCell product={row.original} />,
        }),
        columnHelper.accessor("updatedAt", {
          header: "Updated",
          meta: { width: "180px" },
          cell: ({ getValue }) => (
            <EmptyValue
              value={formatProductUpdatedAt(getValue())}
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
            <ProductRowActions
              productName={row.original.productName}
              onEdit={() => {
                clearNewProductFlowStorage();
                onEditProduct(row.original);
              }}
              onDelete={() => onDeleteProduct(row.original)}
            />
          ),
        }),
      ]),
    [
      categoryNames,
      onDeleteProduct,
      onEditProduct,
      unitLabels,
    ],
  );

  return (
    <div className="flex flex-col gap-4">
      <DataTable
        columns={columns}
        data={products}
        loading={loading}
        sorting={sorting}
        onSortingChange={onSortingChange}
        rowClick={onOpenProduct}
        tableClassName="[&_thead_th]:px-4 [&_tbody_td]:px-4 [&_tbody_td]:py-3"
        NoData={
          <ListingEmptyState
            hasActiveFilters={hasActiveFilters}
            emptyTitle="No products yet"
            filteredTitle="No products match"
            filteredDescription="Try a different search or status."
            action={
              <NewProductButton isLabelVisible onClick={onAddProduct} />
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
