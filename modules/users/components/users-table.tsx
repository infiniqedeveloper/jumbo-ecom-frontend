"use client";

import { useMemo } from "react";
import type { OnChangeFn, SortingState } from "@tanstack/react-table";

import DataTable, {
  createDataTableColumnHelper,
} from "@/components/common/data-table";
import EmptyValue from "@/components/common/empty-value";
import ListingEmptyState from "@/components/common/listing-empty-state";
import TablePagination from "@/components/common/table-pagination";
import { formatUserUpdatedAt } from "@/modules/users/helpers/format-user-date";
import type { User } from "@/types/users";

import NewUserButton from "./new-user-button";
import UserNameCell from "./user-name-cell";
import UserRowActions from "./user-row-actions";
import UserStatusCell from "./user-status-cell";

const columnHelper = createDataTableColumnHelper<User>();

interface IProps {
  users: User[];
  roleNames: Record<string, string>;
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
  onEditUser: (user: User) => void;
  onManageAddresses: (user: User) => void;
  onDeleteUser: (user: User) => void;
  onAddUser: () => void;
}

export default function UsersTable({
  users,
  roleNames,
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
  onEditUser,
  onManageAddresses,
  onDeleteUser,
  onAddUser,
}: IProps) {
  const columns = useMemo(
    () =>
      columnHelper.columns([
        columnHelper.accessor("name", {
          header: "Name",
          meta: { width: "220px", className: "whitespace-normal" },
          cell: ({ row }) => <UserNameCell user={row.original} />,
        }),
        columnHelper.accessor("contactNo", {
          header: "Contact",
          meta: { width: "150px" },
          cell: ({ getValue }) => (
            <EmptyValue value={getValue()} emptyLabel="No contact" />
          ),
        }),
        columnHelper.accessor("email", {
          header: "Email",
          enableSorting: true,
          meta: { width: "220px" },
          cell: ({ getValue }) => (
            <EmptyValue value={getValue()} emptyLabel="No email" />
          ),
        }),
        columnHelper.accessor("roleId", {
          header: "Role",
          enableSorting: false,
          meta: { width: "160px" },
          cell: ({ getValue }) => {
            const roleId = getValue();

            return (
              <EmptyValue
                value={roleId ? roleNames[roleId] : ""}
                emptyLabel="No role"
              />
            );
          },
        }),
        columnHelper.accessor("isActive", {
          header: "Status",
          meta: { align: "center", width: "120px" },
          cell: ({ row }) => <UserStatusCell user={row.original} />,
        }),
        columnHelper.accessor("updatedAt", {
          header: "Updated",
          meta: { width: "140px" },
          cell: ({ getValue }) => (
            <EmptyValue
              value={formatUserUpdatedAt(getValue())}
              emptyLabel="No date"
            />
          ),
        }),
        columnHelper.display({
          id: "actions",
          header: "Actions",
          enableSorting: false,
          meta: { align: "right", width: "140px" },
          cell: ({ row }) => (
            <UserRowActions
              userName={row.original.name}
              onEdit={() => onEditUser(row.original)}
              onAddresses={() => onManageAddresses(row.original)}
              onDelete={() => onDeleteUser(row.original)}
            />
          ),
        }),
      ]),
    [onDeleteUser, onEditUser, onManageAddresses, roleNames],
  );

  return (
    <div className="flex flex-col gap-4">
      <DataTable
        columns={columns}
        data={users}
        loading={loading}
        sorting={sorting}
        onSortingChange={onSortingChange}
        tableClassName="[&_thead_th]:px-4 [&_tbody_td]:px-4 [&_tbody_td]:py-3"
        NoData={
          <ListingEmptyState
            hasActiveFilters={hasActiveFilters}
            emptyTitle="No users yet"
            filteredTitle="No users match"
            filteredDescription="Try a different search or status."
            action={<NewUserButton isLabelVisible onClick={onAddUser} />}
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
