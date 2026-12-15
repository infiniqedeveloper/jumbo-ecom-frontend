"use client";

import { useCallback, useMemo } from "react";
import type { OnChangeFn, SortingState } from "@tanstack/react-table";

import { useListingState } from "@/contexts/listing-context";
import { useListingSearch } from "@/hooks/use-listing-search";
import { useModal } from "@/hooks/use-modal";
import { env } from "@/lib/config";
import ConfirmDeleteRoleDialog from "@/modules/roles/components/confirm-delete-role-dialog";
import RoleSheet from "@/modules/roles/components/role-sheet";
import RolesHeader from "@/modules/roles/components/roles-header";
import RolesTable from "@/modules/roles/components/roles-table";
import RolesToolbar from "@/modules/roles/components/roles-toolbar";
import { toRoleIsActive } from "@/modules/roles/helpers/role-list-params";
import { useRoleList } from "@/modules/roles/hooks/use-role-list";
import { useAuth } from "@/providers/auth-provider";
import type {
  GetRolesParams,
  Role,
  RoleListingState,
  RoleSortBy,
} from "@/types/roles";

export default function Roles() {
  const { isAuthenticated } = useAuth();
  const [listingState, , updateListing] = useListingState<RoleListingState>(
    "roles.listing",
    {
      currentPage: 1,
      pageSize: env.defaultPageSize,
      search: "",
      status: "all",
      sortBy: undefined,
      sortOrder: undefined,
    },
  );
  const { currentPage, pageSize, search, status, sortBy, sortOrder } =
    listingState;
  const { handleSearchChange } = useListingSearch({ search, updateListing });
  const sorting = useMemo<SortingState>(
    () =>
      sortBy && sortOrder ? [{ id: sortBy, desc: sortOrder === "DESC" }] : [],
    [sortBy, sortOrder],
  );
  const params = useMemo<GetRolesParams>(() => {
    const isActive = toRoleIsActive(status);

    return {
      page: currentPage,
      limit: pageSize,
      ...(search.trim() ? { search: search.trim() } : {}),
      ...(isActive === undefined ? {} : { isActive }),
      ...(sortBy && sortOrder ? { sortBy, sortOrder } : {}),
    };
  }, [currentPage, pageSize, search, sortBy, sortOrder, status]);
  const { roles, total, isLoading } = useRoleList(params, isAuthenticated);
  const hasActiveFilters = Boolean(search.trim()) || status !== "all";
  const { modal, openModal, setOpen, isOpen } = useModal<"form" | "delete", Role>();

  const handleSortingChange: OnChangeFn<SortingState> = useCallback(
    (updater) => {
      const next = typeof updater === "function" ? updater(sorting) : updater;
      const active = next[0];

      updateListing("sortBy", active ? (active.id as RoleSortBy) : undefined);
      updateListing(
        "sortOrder",
        active ? (active.desc ? "DESC" : "ASC") : undefined,
      );
      updateListing("currentPage", 1);
    },
    [sorting, updateListing],
  );

  const handleStatusChange = useCallback(
    (nextStatus: RoleListingState["status"]) => {
      updateListing("status", nextStatus);
      updateListing("currentPage", 1);
    },
    [updateListing],
  );

  const handleResetFilters = useCallback(() => {
    updateListing("search", "");
    updateListing("status", "all");
    updateListing("currentPage", 1);
  }, [updateListing]);

  const handleRoleDeleted = useCallback(() => {
    if (roles.length === 1 && currentPage > 1) {
      updateListing("currentPage", currentPage - 1);
    }
  }, [currentPage, roles.length, updateListing]);

  return (
    <div className="flex min-h-full flex-col gap-4 px-4 py-5 sm:px-6">
      <RolesHeader onAddRole={() => openModal("form")} />
      <RolesToolbar
        search={search}
        status={status}
        onSearchChange={handleSearchChange}
        onStatusChange={handleStatusChange}
      />
      <RolesTable
        roles={roles}
        loading={isLoading}
        total={total}
        page={currentPage}
        pageSize={pageSize}
        onPageChange={(page) => updateListing("currentPage", page)}
        onPageSizeChange={(size) => updateListing("pageSize", size)}
        sorting={sorting}
        onSortingChange={handleSortingChange}
        hasActiveFilters={hasActiveFilters}
        onResetFilters={handleResetFilters}
        onEditRole={(role) => openModal("form", role)}
        onDeleteRole={(role) => openModal("delete", role)}
        onAddRole={() => openModal("form")}
      />
      {isOpen("form") ? <RoleSheet setOpen={setOpen} role={modal.data} /> : null}
      {isOpen("delete") && modal.data ? (
        <ConfirmDeleteRoleDialog
          role={modal.data}
          setOpen={setOpen}
          onDeleted={handleRoleDeleted}
        />
      ) : null}
    </div>
  );
}
