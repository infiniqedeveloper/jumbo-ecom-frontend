"use client";

import { useCallback, useMemo } from "react";
import type { OnChangeFn, SortingState } from "@tanstack/react-table";

import { useListingState } from "@/contexts/listing-context";
import { useListingSearch } from "@/hooks/use-listing-search";
import { useModal } from "@/hooks/use-modal";
import { env } from "@/lib/config";
import CategoriesHeader from "@/modules/categories/components/categories-header";
import CategoriesTable from "@/modules/categories/components/categories-table";
import CategoriesToolbar from "@/modules/categories/components/categories-toolbar";
import CategorySheet from "@/modules/categories/components/category-sheet";
import ConfirmDeleteCategoryDialog from "@/modules/categories/components/confirm-delete-category-dialog";
import { toCategoryIsActive } from "@/modules/categories/helpers/category-list-params";
import { useCategories } from "@/modules/categories/hooks/use-categories";
import { useAuth } from "@/providers/auth-provider";
import type {
  Category,
  CategoryListingState,
  CategorySortBy,
  GetCategoriesParams,
} from "@/types/categories";

export default function Categories() {
  const { isAuthenticated } = useAuth();
  const [listingState, , updateListing] = useListingState<CategoryListingState>(
    "categories.listing",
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
  const params = useMemo<GetCategoriesParams>(() => {
    const isActive = toCategoryIsActive(status);

    return {
      page: currentPage,
      limit: pageSize,
      ...(search.trim() ? { search: search.trim() } : {}),
      ...(isActive === undefined ? {} : { isActive }),
      ...(sortBy && sortOrder ? { sortBy, sortOrder } : {}),
    };
  }, [currentPage, pageSize, search, sortBy, sortOrder, status]);
  const { categories, total, isLoading } = useCategories(
    params,
    isAuthenticated,
  );
  const hasActiveFilters = Boolean(search.trim()) || status !== "all";
  const { modal, openModal, setOpen, isOpen } = useModal<
    "form" | "delete",
    Category
  >();

  const handleSortingChange: OnChangeFn<SortingState> = useCallback(
    (updater) => {
      const next = typeof updater === "function" ? updater(sorting) : updater;
      const active = next[0];

      updateListing("sortBy", active ? (active.id as CategorySortBy) : undefined);
      updateListing(
        "sortOrder",
        active ? (active.desc ? "DESC" : "ASC") : undefined,
      );
      updateListing("currentPage", 1);
    },
    [sorting, updateListing],
  );

  const handleStatusChange = useCallback(
    (nextStatus: CategoryListingState["status"]) => {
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

  const handleCategoryDeleted = useCallback(() => {
    if (categories.length === 1 && currentPage > 1) {
      updateListing("currentPage", currentPage - 1);
    }
  }, [categories.length, currentPage, updateListing]);

  return (
    <div className="flex min-h-full flex-col gap-4 px-4 py-5 sm:px-6">
      <CategoriesHeader onAddCategory={() => openModal("form")} />
      <CategoriesToolbar
        search={search}
        status={status}
        onSearchChange={handleSearchChange}
        onStatusChange={handleStatusChange}
      />
      <CategoriesTable
        categories={categories}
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
        onEditCategory={(category) => openModal("form", category)}
        onDeleteCategory={(category) => openModal("delete", category)}
        onAddCategory={() => openModal("form")}
      />
      {isOpen("form") ? (
        <CategorySheet setOpen={setOpen} category={modal.data} />
      ) : null}
      {isOpen("delete") && modal.data ? (
        <ConfirmDeleteCategoryDialog
          category={modal.data}
          setOpen={setOpen}
          onDeleted={handleCategoryDeleted}
        />
      ) : null}
    </div>
  );
}
