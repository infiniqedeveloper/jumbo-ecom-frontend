"use client";

import { useMemo } from "react";
import type { OnChangeFn, SortingState } from "@tanstack/react-table";

import DataTable, {
  createDataTableColumnHelper,
} from "@/components/common/data-table";
import ListingEmptyState from "@/components/common/listing-empty-state";
import TablePagination from "@/components/common/table-pagination";
import { getUserAddressTitle } from "@/modules/users/helpers/address-title";
import type { UserAddress } from "@/types/user-addresses";

import NewAddressButton from "./new-address-button";
import UserAddressDefaultCell from "./user-address-default-cell";
import UserAddressRowActions from "./user-address-row-actions";
import UserAddressTypeCell from "./user-address-type-cell";

const columnHelper = createDataTableColumnHelper<UserAddress>();

interface IProps {
  addresses: UserAddress[];
  loading?: boolean;
  total: number;
  page: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (pageSize: number) => void;
  sorting: SortingState;
  onSortingChange: OnChangeFn<SortingState>;
  isSettingDefault: boolean;
  onEdit: (address: UserAddress) => void;
  onDelete: (address: UserAddress) => void;
  onSetDefault: (address: UserAddress) => void;
  onAdd: () => void;
  onOpen: (address: UserAddress) => void;
  hasActiveFilters?: boolean;
  onResetFilters?: () => void;
}

export default function UserAddressesTable({
  addresses,
  loading = false,
  total,
  page,
  pageSize,
  onPageChange,
  onPageSizeChange,
  sorting,
  onSortingChange,
  isSettingDefault,
  onEdit,
  onDelete,
  onSetDefault,
  onAdd,
  onOpen,
  hasActiveFilters = false,
  onResetFilters,
}: IProps) {
  const columns = useMemo(
    () =>
      columnHelper.columns([
        columnHelper.accessor("addressName", {
          header: "Name",
          meta: { width: "240px", className: "whitespace-normal" },
          cell: ({ row }) => (
            <div className="flex min-w-0 flex-wrap items-center gap-2">
              <span className="text-sm font-medium break-words text-foreground">
                {getUserAddressTitle(row.original)}
              </span>
              <div
                data-stop-row-click
                onClick={(event) => event.stopPropagation()}
              >
                <UserAddressDefaultCell
                  isDefault={row.original.isDefault}
                  isSettingDefault={isSettingDefault}
                  onSetDefault={() => onSetDefault(row.original)}
                />
              </div>
            </div>
          ),
        }),
        columnHelper.accessor("addressType", {
          header: "Type",
          meta: { width: "130px" },
          cell: ({ getValue }) => (
            <UserAddressTypeCell addressType={getValue()} />
          ),
        }),
        columnHelper.accessor("address", {
          header: "Address",
          enableSorting: false,
          meta: { width: "320px", className: "whitespace-normal" },
          cell: ({ getValue }) => {
            const value = getValue().trim();

            return value ? (
              <span className="text-sm break-words text-foreground">{value}</span>
            ) : (
              <span className="text-sm text-muted-foreground">No address</span>
            );
          },
        }),
        columnHelper.display({
          id: "actions",
          header: "Actions",
          enableSorting: false,
          meta: { align: "right", width: "100px" },
          cell: ({ row }) => (
            <UserAddressRowActions
              addressName={getUserAddressTitle(row.original)}
              onEdit={() => onEdit(row.original)}
              onDelete={() => onDelete(row.original)}
            />
          ),
        }),
      ]),
    [isSettingDefault, onDelete, onEdit, onSetDefault],
  );

  return (
    <div className="flex flex-col gap-4">
      <DataTable
        columns={columns}
        data={addresses}
        loading={loading}
        sorting={sorting}
        onSortingChange={onSortingChange}
        rowClick={onOpen}
        tableClassName="[&_thead_th]:px-4 [&_tbody_td]:px-4 [&_tbody_td]:py-3"
        NoData={
          <ListingEmptyState
            hasActiveFilters={hasActiveFilters}
            emptyTitle="No addresses yet"
            filteredTitle="No addresses match"
            filteredDescription="Try a different search or status."
            action={<NewAddressButton isLabelVisible onClick={onAdd} />}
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
