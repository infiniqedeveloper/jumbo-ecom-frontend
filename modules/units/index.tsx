"use client";

import { useCallback, useMemo } from "react";
import type { OnChangeFn, SortingState } from "@tanstack/react-table";

import { useListingState } from "@/contexts/listing-context";
import { useListingSearch } from "@/hooks/use-listing-search";
import { useModal } from "@/hooks/use-modal";
import { env } from "@/lib/config";
import ConfirmDeleteUnitDialog from "@/modules/units/components/confirm-delete-unit-dialog";
import UnitSheet from "@/modules/units/components/unit-sheet";
import UnitsHeader from "@/modules/units/components/units-header";
import UnitsTable from "@/modules/units/components/units-table";
import UnitsToolbar from "@/modules/units/components/units-toolbar";
import { toUnitIsActive } from "@/modules/units/helpers/unit-list-params";
import { useUnits } from "@/modules/units/hooks/use-units";
import { useAuth } from "@/providers/auth-provider";
import type {
  GetUnitsParams,
  Unit,
  UnitListingState,
  UnitSortBy,
} from "@/types/units";

export default function Units() {
  const { isAuthenticated } = useAuth();
  const [listingState, , updateListing] = useListingState<UnitListingState>(
    "units.listing",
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
  const params = useMemo<GetUnitsParams>(() => {
    const isActive = toUnitIsActive(status);

    return {
      page: currentPage,
      limit: pageSize,
      ...(search.trim() ? { search: search.trim() } : {}),
      ...(isActive === undefined ? {} : { isActive }),
      ...(sortBy && sortOrder ? { sortBy, sortOrder } : {}),
    };
  }, [currentPage, pageSize, search, sortBy, sortOrder, status]);
  const { units, total, isLoading } = useUnits(params, isAuthenticated);
  const hasActiveFilters = Boolean(search.trim()) || status !== "all";
  const { modal, openModal, setOpen, isOpen } = useModal<"form" | "delete", Unit>();

  const handleSortingChange: OnChangeFn<SortingState> = useCallback(
    (updater) => {
      const next = typeof updater === "function" ? updater(sorting) : updater;
      const active = next[0];

      updateListing("sortBy", active ? (active.id as UnitSortBy) : undefined);
      updateListing(
        "sortOrder",
        active ? (active.desc ? "DESC" : "ASC") : undefined,
      );
      updateListing("currentPage", 1);
    },
    [sorting, updateListing],
  );

  const handleStatusChange = useCallback(
    (nextStatus: UnitListingState["status"]) => {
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

  const handleUnitDeleted = useCallback(() => {
    if (units.length === 1 && currentPage > 1) {
      updateListing("currentPage", currentPage - 1);
    }
  }, [currentPage, units.length, updateListing]);

  return (
    <div className="flex min-h-full flex-col gap-4 px-4 py-5 sm:px-6">
      <UnitsHeader onAddUnit={() => openModal("form")} />
      <UnitsToolbar
        search={search}
        status={status}
        onSearchChange={handleSearchChange}
        onStatusChange={handleStatusChange}
      />
      <UnitsTable
        units={units}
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
        onEditUnit={(unit) => openModal("form", unit)}
        onDeleteUnit={(unit) => openModal("delete", unit)}
        onAddUnit={() => openModal("form")}
      />
      {isOpen("form") ? <UnitSheet setOpen={setOpen} unit={modal.data} /> : null}
      {isOpen("delete") && modal.data ? (
        <ConfirmDeleteUnitDialog
          unit={modal.data}
          setOpen={setOpen}
          onDeleted={handleUnitDeleted}
        />
      ) : null}
    </div>
  );
}
