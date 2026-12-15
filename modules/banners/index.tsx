"use client";

import { useCallback, useMemo } from "react";
import type { OnChangeFn, SortingState } from "@tanstack/react-table";

import { useListingState } from "@/contexts/listing-context";
import { useListingSearch } from "@/hooks/use-listing-search";
import { useModal } from "@/hooks/use-modal";
import { env } from "@/lib/config";
import BannerSheet from "@/modules/banners/components/banner-sheet";
import BannersHeader from "@/modules/banners/components/banners-header";
import BannersTable from "@/modules/banners/components/banners-table";
import BannersToolbar from "@/modules/banners/components/banners-toolbar";
import ConfirmDeleteBannerDialog from "@/modules/banners/components/confirm-delete-banner-dialog";
import { toBannerIsActive } from "@/modules/banners/helpers/banner-list-params";
import { useBanners } from "@/modules/banners/hooks/use-banners";
import { useAuth } from "@/providers/auth-provider";
import type {
  Banner,
  BannerListingState,
  BannerSortBy,
  GetBannersParams,
} from "@/types/banners";

export default function Banners() {
  const { isAuthenticated } = useAuth();
  const [listingState, , updateListing] = useListingState<BannerListingState>(
    "banners.listing",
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
  const params = useMemo<GetBannersParams>(() => {
    const isActive = toBannerIsActive(status);

    return {
      page: currentPage,
      limit: pageSize,
      ...(search.trim() ? { search: search.trim() } : {}),
      ...(isActive === undefined ? {} : { isActive }),
      ...(sortBy && sortOrder ? { sortBy, sortOrder } : {}),
    };
  }, [currentPage, pageSize, search, sortBy, sortOrder, status]);
  const { banners, total, isLoading } = useBanners(params, isAuthenticated);
  const hasActiveFilters = Boolean(search.trim()) || status !== "all";
  const { modal, openModal, setOpen, isOpen } = useModal<
    "form" | "delete",
    Banner
  >();

  const handleSortingChange: OnChangeFn<SortingState> = useCallback(
    (updater) => {
      const next = typeof updater === "function" ? updater(sorting) : updater;
      const active = next[0];

      updateListing("sortBy", active ? (active.id as BannerSortBy) : undefined);
      updateListing(
        "sortOrder",
        active ? (active.desc ? "DESC" : "ASC") : undefined,
      );
      updateListing("currentPage", 1);
    },
    [sorting, updateListing],
  );

  const handleStatusChange = useCallback(
    (nextStatus: BannerListingState["status"]) => {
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

  const handleBannerDeleted = useCallback(() => {
    if (banners.length === 1 && currentPage > 1) {
      updateListing("currentPage", currentPage - 1);
    }
  }, [banners.length, currentPage, updateListing]);

  return (
    <div className="flex min-h-full flex-col gap-4 px-4 py-5 sm:px-6">
      <BannersHeader onAddBanner={() => openModal("form")} />
      <BannersToolbar
        search={search}
        status={status}
        onSearchChange={handleSearchChange}
        onStatusChange={handleStatusChange}
      />
      <BannersTable
        banners={banners}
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
        onEditBanner={(banner) => openModal("form", banner)}
        onDeleteBanner={(banner) => openModal("delete", banner)}
        onAddBanner={() => openModal("form")}
      />
      {isOpen("form") ? (
        <BannerSheet setOpen={setOpen} banner={modal.data} />
      ) : null}
      {isOpen("delete") && modal.data ? (
        <ConfirmDeleteBannerDialog
          banner={modal.data}
          setOpen={setOpen}
          onDeleted={handleBannerDeleted}
        />
      ) : null}
    </div>
  );
}
