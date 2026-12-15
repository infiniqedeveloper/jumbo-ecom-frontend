"use client";

import { useMemo } from "react";
import type { OnChangeFn, SortingState } from "@tanstack/react-table";

import DataTable, {
  createDataTableColumnHelper,
} from "@/components/common/data-table";
import EmptyValue from "@/components/common/empty-value";
import ListingEmptyState from "@/components/common/listing-empty-state";
import TablePagination from "@/components/common/table-pagination";
import { formatRoleUpdatedAt } from "@/modules/roles/helpers/format-role-date";
import type { Role } from "@/types/roles";

import NewRoleButton from "./new-role-button";
import RoleRowActions from "./role-row-actions";
import RoleStatusCell from "./role-status-cell";

const columnHelper = createDataTableColumnHelper<Role>();

interface IProps {
  roles: Role[];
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
  onEditRole: (role: Role) => void;
  onDeleteRole: (role: Role) => void;
  onAddRole: () => void;
}

export default function RolesTable({
  roles,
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
  onEditRole,
  onDeleteRole,
  onAddRole,
}: IProps) {
  const columns = useMemo(
    () =>
      columnHelper.columns([
        columnHelper.accessor("name", {
          header: "Name",
          meta: { width: "240px", className: "whitespace-normal" },
          cell: ({ getValue }) => (
            <EmptyValue
              value={getValue()}
              emptyLabel="No name"
              className="font-medium"
            />
          ),
        }),
        columnHelper.accessor("slug", {
          header: "Slug",
          meta: { width: "220px" },
          cell: ({ getValue }) => (
            <EmptyValue value={getValue()} emptyLabel="No slug" />
          ),
        }),
        columnHelper.accessor("isActive", {
          header: "Status",
          meta: { align: "center", width: "120px" },
          cell: ({ row }) => <RoleStatusCell role={row.original} />,
        }),
        columnHelper.accessor("updatedAt", {
          header: "Updated",
          meta: { width: "140px" },
          cell: ({ getValue }) => (
            <EmptyValue
              value={formatRoleUpdatedAt(getValue())}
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
            <RoleRowActions
              roleName={row.original.name}
              onEdit={() => onEditRole(row.original)}
              onDelete={() => onDeleteRole(row.original)}
            />
          ),
        }),
      ]),
    [onDeleteRole, onEditRole],
  );

  return (
    <div className="flex flex-col gap-4">
      <DataTable
        columns={columns}
        data={roles}
        loading={loading}
        sorting={sorting}
        onSortingChange={onSortingChange}
        tableClassName="[&_thead_th]:px-4 [&_tbody_td]:px-4 [&_tbody_td]:py-3"
        NoData={
          <ListingEmptyState
            hasActiveFilters={hasActiveFilters}
            emptyTitle="No roles yet"
            filteredTitle="No roles match"
            filteredDescription="Try a different search or status."
            action={<NewRoleButton isLabelVisible onClick={onAddRole} />}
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
