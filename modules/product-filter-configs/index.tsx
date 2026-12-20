"use client";

import { useCallback, useMemo } from "react";
import type { OnChangeFn, SortingState } from "@tanstack/react-table";

import { useListingState } from "@/contexts/listing-context";
import { useListingSearch } from "@/hooks/use-listing-search";
import { useModal } from "@/hooks/use-modal";
import { env } from "@/lib/config";
import ConfirmDeleteProductFilterConfigDialog from "@/modules/product-filter-configs/components/confirm-delete-product-filter-config-dialog";
import ProductFilterConfigPreviewDialog from "@/modules/product-filter-configs/components/product-filter-config-preview-dialog";
import ProductFilterConfigSheet from "@/modules/product-filter-configs/components/product-filter-config-sheet";
import ProductFilterConfigsHeader from "@/modules/product-filter-configs/components/product-filter-configs-header";
import ProductFilterConfigsTable from "@/modules/product-filter-configs/components/product-filter-configs-table";
import ProductFilterConfigsToolbar from "@/modules/product-filter-configs/components/product-filter-configs-toolbar";
import { toProductFilterConfigIsActive } from "@/modules/product-filter-configs/helpers/product-filter-config-list-params";
import { useProductFilterConfigs } from "@/modules/product-filter-configs/hooks/use-product-filter-configs";
import { useAuth } from "@/providers/auth-provider";
import type {
  GetProductFilterConfigsParams,
  ProductFilterConfig,
  ProductFilterConfigListingState,
  ProductFilterConfigSortBy,
} from "@/types/product-filter-configs";

export default function ProductFilterConfigs() {
  const { isAuthenticated } = useAuth();
  const [listingState, , updateListing] =
    useListingState<ProductFilterConfigListingState>(
      "product-filter-configs.listing",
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
  const params = useMemo<GetProductFilterConfigsParams>(() => {
    const isActive = toProductFilterConfigIsActive(status);

    return {
      page: currentPage,
      limit: pageSize,
      ...(search.trim() ? { search: search.trim() } : {}),
      ...(isActive === undefined ? {} : { isActive }),
      ...(sortBy && sortOrder ? { sortBy, sortOrder } : {}),
    };
  }, [currentPage, pageSize, search, sortBy, sortOrder, status]);
  const { configs, total, isLoading } = useProductFilterConfigs(
    params,
    isAuthenticated,
  );
  const hasActiveFilters = Boolean(search.trim()) || status !== "all";
  const { modal, openModal, setOpen, isOpen } = useModal<
    "form" | "delete" | "preview",
    ProductFilterConfig
  >();

  const handleSortingChange: OnChangeFn<SortingState> = useCallback(
    (updater) => {
      const next = typeof updater === "function" ? updater(sorting) : updater;
      const active = next[0];

      updateListing(
        "sortBy",
        active ? (active.id as ProductFilterConfigSortBy) : undefined,
      );
      updateListing(
        "sortOrder",
        active ? (active.desc ? "DESC" : "ASC") : undefined,
      );
      updateListing("currentPage", 1);
    },
    [sorting, updateListing],
  );

  const handleStatusChange = useCallback(
    (nextStatus: ProductFilterConfigListingState["status"]) => {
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

  const handleDeleted = useCallback(() => {
    if (configs.length === 1 && currentPage > 1) {
      updateListing("currentPage", currentPage - 1);
    }
  }, [configs.length, currentPage, updateListing]);

  return (
    <div className="flex min-h-full flex-col gap-4 px-4 py-5 sm:px-6">
      <ProductFilterConfigsHeader onAddConfig={() => openModal("form")} />
      <ProductFilterConfigsToolbar
        search={search}
        status={status}
        onSearchChange={handleSearchChange}
        onStatusChange={handleStatusChange}
      />
      <ProductFilterConfigsTable
        configs={configs}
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
        onPreviewConfig={(config) => openModal("preview", config)}
        onEditConfig={(config) => openModal("form", config)}
        onDeleteConfig={(config) => openModal("delete", config)}
        onAddConfig={() => openModal("form")}
      />
      {isOpen("form") ? (
        <ProductFilterConfigSheet setOpen={setOpen} config={modal.data} />
      ) : null}
      {isOpen("delete") && modal.data ? (
        <ConfirmDeleteProductFilterConfigDialog
          config={modal.data}
          setOpen={setOpen}
          onDeleted={handleDeleted}
        />
      ) : null}
      {isOpen("preview") && modal.data ? (
        <ProductFilterConfigPreviewDialog
          config={modal.data}
          setOpen={setOpen}
        />
      ) : null}
    </div>
  );
}
