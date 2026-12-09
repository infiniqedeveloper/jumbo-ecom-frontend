"use client";

import { useCallback, useMemo } from "react";
import type { OnChangeFn, SortingState } from "@tanstack/react-table";

import { useListingState } from "@/contexts/listing-context";
import { useListingSearch } from "@/hooks/use-listing-search";
import { useModal } from "@/hooks/use-modal";
import { env } from "@/lib/config";
import BrandSheet from "@/modules/brands/components/brand-sheet";
import BrandsHeader from "@/modules/brands/components/brands-header";
import BrandsTable from "@/modules/brands/components/brands-table";
import BrandsToolbar from "@/modules/brands/components/brands-toolbar";
import ConfirmDeleteBrandDialog from "@/modules/brands/components/confirm-delete-brand-dialog";
import { toBrandIsActive } from "@/modules/brands/helpers/brand-list-params";
import { useBrands } from "@/modules/brands/hooks/use-brands";
import { useAuth } from "@/providers/auth-provider";
import type {
  Brand,
  BrandListingState,
  BrandSortBy,
  GetBrandsParams,
} from "@/types/brands";

export default function Brands() {
  const { isAuthenticated } = useAuth();
  const [listingState, , updateListing] = useListingState<BrandListingState>(
    "brands.listing",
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
  const params = useMemo<GetBrandsParams>(() => {
    const isActive = toBrandIsActive(status);

    return {
      page: currentPage,
      limit: pageSize,
      ...(search.trim() ? { search: search.trim() } : {}),
      ...(isActive === undefined ? {} : { isActive }),
      ...(sortBy && sortOrder ? { sortBy, sortOrder } : {}),
    };
  }, [currentPage, pageSize, search, sortBy, sortOrder, status]);
  const { brands, total, isLoading } = useBrands(params, isAuthenticated);
  const hasActiveFilters = Boolean(search.trim()) || status !== "all";
  const { modal, openModal, setOpen, isOpen } = useModal<"form" | "delete", Brand>();

  const handleSortingChange: OnChangeFn<SortingState> = useCallback(
    (updater) => {
      const next = typeof updater === "function" ? updater(sorting) : updater;
      const active = next[0];

      updateListing("sortBy", active ? (active.id as BrandSortBy) : undefined);
      updateListing(
        "sortOrder",
        active ? (active.desc ? "DESC" : "ASC") : undefined,
      );
      updateListing("currentPage", 1);
    },
    [sorting, updateListing],
  );

  const handleStatusChange = useCallback(
    (nextStatus: BrandListingState["status"]) => {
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

  const handleBrandDeleted = useCallback(() => {
    if (brands.length === 1 && currentPage > 1) {
      updateListing("currentPage", currentPage - 1);
    }
  }, [brands.length, currentPage, updateListing]);

  return (
    <div className="flex min-h-full flex-col gap-4 px-4 py-5 sm:px-6">
      <BrandsHeader onAddBrand={() => openModal("form")} />
      <BrandsToolbar
        search={search}
        status={status}
        onSearchChange={handleSearchChange}
        onStatusChange={handleStatusChange}
      />
      <BrandsTable
        brands={brands}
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
        onEditBrand={(brand) => openModal("form", brand)}
        onDeleteBrand={(brand) => openModal("delete", brand)}
        onAddBrand={() => openModal("form")}
      />
      {isOpen("form") ? <BrandSheet setOpen={setOpen} brand={modal.data} /> : null}
      {isOpen("delete") && modal.data ? (
        <ConfirmDeleteBrandDialog
          brand={modal.data}
          setOpen={setOpen}
          onDeleted={handleBrandDeleted}
        />
      ) : null}
    </div>
  );
}
