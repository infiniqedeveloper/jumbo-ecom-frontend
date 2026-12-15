"use client";

import { useCallback, useMemo } from "react";
import { useRouter } from "next/navigation";
import type { OnChangeFn, SortingState } from "@tanstack/react-table";

import { useListingState } from "@/contexts/listing-context";
import { useListingSearch } from "@/hooks/use-listing-search";
import { useModal } from "@/hooks/use-modal";
import { env } from "@/lib/config";
import ConfirmDeleteUserDialog from "@/modules/users/components/confirm-delete-user-dialog";
import UserSheet from "@/modules/users/components/user-sheet";
import UsersHeader from "@/modules/users/components/users-header";
import UsersTable from "@/modules/users/components/users-table";
import UsersToolbar from "@/modules/users/components/users-toolbar";
import { toUserIsActive } from "@/modules/users/helpers/user-list-params";
import { useRoles } from "@/modules/users/hooks/use-roles";
import { useUsers } from "@/modules/users/hooks/use-users";
import { useAuth } from "@/providers/auth-provider";
import type {
  GetUsersParams,
  User,
  UserListingState,
  UserSortBy,
} from "@/types/users";

export default function Users() {
  const router = useRouter();
  const { isAuthenticated } = useAuth();
  const [listingState, , updateListing] = useListingState<UserListingState>(
    "users.listing",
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
  const params = useMemo<GetUsersParams>(() => {
    const isActive = toUserIsActive(status);

    return {
      page: currentPage,
      limit: pageSize,
      ...(search.trim() ? { search: search.trim() } : {}),
      ...(isActive === undefined ? {} : { isActive }),
      ...(sortBy && sortOrder ? { sortBy, sortOrder } : {}),
    };
  }, [currentPage, pageSize, search, sortBy, sortOrder, status]);
  const { users, total, isLoading } = useUsers(params, isAuthenticated);
  const { roles } = useRoles(isAuthenticated);
  const roleNames = useMemo(
    () => Object.fromEntries(roles.map((role) => [role.id, role.name])),
    [roles],
  );
  const hasActiveFilters = Boolean(search.trim()) || status !== "all";
  const { modal, openModal, setOpen, isOpen } = useModal<"form" | "delete", User>();

  const handleSortingChange: OnChangeFn<SortingState> = useCallback(
    (updater) => {
      const next = typeof updater === "function" ? updater(sorting) : updater;
      const active = next[0];

      updateListing("sortBy", active ? (active.id as UserSortBy) : undefined);
      updateListing(
        "sortOrder",
        active ? (active.desc ? "DESC" : "ASC") : undefined,
      );
      updateListing("currentPage", 1);
    },
    [sorting, updateListing],
  );

  const handleStatusChange = useCallback(
    (nextStatus: UserListingState["status"]) => {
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

  const handleUserDeleted = useCallback(() => {
    if (users.length === 1 && currentPage > 1) {
      updateListing("currentPage", currentPage - 1);
    }
  }, [currentPage, updateListing, users.length]);

  return (
    <div className="flex min-h-full flex-col gap-4 px-4 py-5 sm:px-6">
      <UsersHeader onAddUser={() => openModal("form")} />
      <UsersToolbar
        search={search}
        status={status}
        onSearchChange={handleSearchChange}
        onStatusChange={handleStatusChange}
      />
      <UsersTable
        users={users}
        roleNames={roleNames}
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
        onEditUser={(user) => openModal("form", user)}
        onManageAddresses={(user) =>
          router.push(`/users/${user.id}/addresses`)
        }
        onDeleteUser={(user) => openModal("delete", user)}
        onAddUser={() => openModal("form")}
      />
      {isOpen("form") ? <UserSheet setOpen={setOpen} user={modal.data} /> : null}
      {isOpen("delete") && modal.data ? (
        <ConfirmDeleteUserDialog
          user={modal.data}
          setOpen={setOpen}
          onDeleted={handleUserDeleted}
        />
      ) : null}
    </div>
  );
}
