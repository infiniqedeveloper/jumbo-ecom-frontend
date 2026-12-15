"use client";

import { useMemo } from "react";
import type { OnChangeFn, SortingState } from "@tanstack/react-table";

import DataTable, {
  createDataTableColumnHelper,
} from "@/components/common/data-table";
import EmptyValue from "@/components/common/empty-value";
import ListingEmptyState from "@/components/common/listing-empty-state";
import TablePagination from "@/components/common/table-pagination";
import { formatUnitUpdatedAt } from "@/modules/units/helpers/format-unit-date";
import type { Unit } from "@/types/units";

import NewUnitButton from "./new-unit-button";
import UnitRowActions from "./unit-row-actions";
import UnitStatusCell from "./unit-status-cell";

const columnHelper = createDataTableColumnHelper<Unit>();

interface IProps {
  units: Unit[];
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
  onEditUnit: (unit: Unit) => void;
  onDeleteUnit: (unit: Unit) => void;
  onAddUnit: () => void;
}

export default function UnitsTable({
  units,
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
  onEditUnit,
  onDeleteUnit,
  onAddUnit,
}: IProps) {
  const columns = useMemo(
    () =>
      columnHelper.columns([
        columnHelper.accessor("name", {
          header: "Unit Name",
          meta: { width: "280px", className: "whitespace-normal" },
          cell: ({ getValue }) => (
            <EmptyValue
              value={getValue()}
              emptyLabel="No name"
              className="font-semibold whitespace-normal"
            />
          ),
        }),
        columnHelper.accessor("shortCode", {
          header: "Short Code",
          meta: { width: "160px" },
          cell: ({ getValue }) => {
            const shortCode = getValue()?.trim();

            return shortCode ? (
              <span className="inline-flex items-center rounded-md border border-border bg-muted px-2 py-0.5 text-xs font-semibold text-foreground">
                {shortCode}
              </span>
            ) : (
              <EmptyValue value="" emptyLabel="No short code" />
            );
          },
        }),
        columnHelper.accessor("isActive", {
          header: "Status",
          meta: { align: "center", width: "130px" },
          cell: ({ row }) => <UnitStatusCell unit={row.original} />,
        }),
        columnHelper.accessor("updatedAt", {
          header: "Updated",
          meta: { width: "160px" },
          cell: ({ getValue }) => (
            <EmptyValue
              value={formatUnitUpdatedAt(getValue())}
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
            <UnitRowActions
              unitName={row.original.name}
              onEdit={() => onEditUnit(row.original)}
              onDelete={() => onDeleteUnit(row.original)}
            />
          ),
        }),
      ]),
    [onDeleteUnit, onEditUnit],
  );

  return (
    <div className="flex flex-col gap-4">
      <DataTable
        columns={columns}
        data={units}
        loading={loading}
        sorting={sorting}
        onSortingChange={onSortingChange}
        tableClassName="[&_thead_th]:px-4 [&_tbody_td]:px-4 [&_tbody_td]:py-3"
        NoData={
          <ListingEmptyState
            hasActiveFilters={hasActiveFilters}
            emptyTitle="No units yet"
            filteredTitle="No units match"
            filteredDescription="Try a different search or status."
            action={<NewUnitButton isLabelVisible onClick={onAddUnit} />}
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
