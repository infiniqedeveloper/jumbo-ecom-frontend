"use client";

import { useCallback, useMemo } from "react";
import { useRouter } from "next/navigation";
import type { OnChangeFn, SortingState } from "@tanstack/react-table";

import { useListingState } from "@/contexts/listing-context";
import { useListingSearch } from "@/hooks/use-listing-search";
import { useModal } from "@/hooks/use-modal";
import { env } from "@/lib/config";
import { setLocalStorageItem } from "@/lib/local-storage";
import ConfirmDeleteProductDialog from "@/modules/products/components/confirm-delete-product-dialog";
import ProductsHeader from "@/modules/products/components/products-header";
import ProductsTable from "@/modules/products/components/products-table";
import ProductsToolbar from "@/modules/products/components/products-toolbar";
import {
  clearNewProductFlowStorage,
  NEW_PRODUCT_ID_STORAGE_KEY,
} from "@/modules/products/helpers/product-flow-storage";
import { toProductIsActive } from "@/modules/products/helpers/product-list-params";
import { useProductListingLookups } from "@/modules/products/hooks/use-product-listing-lookups";
import { useProducts } from "@/modules/products/hooks/use-products";
import { useAuth } from "@/providers/auth-provider";
import type {
  GetProductsParams,
  Product,
  ProductListingState,
  ProductSortBy,
} from "@/types/products";

export default function Products() {
  const router = useRouter();
  const { isAuthenticated } = useAuth();
  const [listingState, , updateListing] = useListingState<ProductListingState>(
    "products.listing",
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
  const params = useMemo<GetProductsParams>(() => {
    const isActive = toProductIsActive(status);

    return {
      page: currentPage,
      limit: pageSize,
      ...(search.trim() ? { search: search.trim() } : {}),
      ...(isActive === undefined ? {} : { isActive }),
      ...(sortBy && sortOrder ? { sortBy, sortOrder } : {}),
    };
  }, [currentPage, pageSize, search, sortBy, sortOrder, status]);
  const { products, total, isLoading } = useProducts(params, isAuthenticated);
  const { categoryNames, unitLabels } =
    useProductListingLookups(isAuthenticated);
  const hasActiveFilters = Boolean(search.trim()) || status !== "all";
  const { modal, openModal, setOpen, isOpen } = useModal<"delete", Product>();

  const openProductForm = useCallback(
    (productId?: string) => {
      clearNewProductFlowStorage();

      if (productId) {
        setLocalStorageItem(NEW_PRODUCT_ID_STORAGE_KEY, productId);
      }

      router.push("/catalog/products/new");
    },
    [router],
  );

  const handleSortingChange: OnChangeFn<SortingState> = useCallback(
    (updater) => {
      const next = typeof updater === "function" ? updater(sorting) : updater;
      const active = next[0];

      updateListing("sortBy", active ? (active.id as ProductSortBy) : undefined);
      updateListing(
        "sortOrder",
        active ? (active.desc ? "DESC" : "ASC") : undefined,
      );
      updateListing("currentPage", 1);
    },
    [sorting, updateListing],
  );

  const handleStatusChange = useCallback(
    (nextStatus: ProductListingState["status"]) => {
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

  const handleProductDeleted = useCallback(() => {
    if (products.length === 1 && currentPage > 1) {
      updateListing("currentPage", currentPage - 1);
    }
  }, [products.length, currentPage, updateListing]);

  return (
    <div className="flex min-h-full flex-col gap-4 px-4 py-5 sm:px-6">
      <ProductsHeader onAddProduct={() => openProductForm()} />
      <ProductsToolbar
        search={search}
        status={status}
        onSearchChange={handleSearchChange}
        onStatusChange={handleStatusChange}
      />
      <ProductsTable
        products={products}
        categoryNames={categoryNames}
        unitLabels={unitLabels}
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
        onOpenProduct={(product) =>
          router.push(`/catalog/products/${product.id}`)
        }
        onEditProduct={(product) => openProductForm(product.id)}
        onDeleteProduct={(product) => openModal("delete", product)}
        onAddProduct={() => openProductForm()}
      />
      {isOpen("delete") && modal.data ? (
        <ConfirmDeleteProductDialog
          product={modal.data}
          setOpen={setOpen}
          onDeleted={handleProductDeleted}
        />
      ) : null}
    </div>
  );
}
