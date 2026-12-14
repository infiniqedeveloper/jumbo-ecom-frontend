import type { QueryKey } from "@tanstack/react-query";

import type { GetBrandsParams } from "@/types/brands";
import type { GetCategoriesParams } from "@/types/categories";
import type { GetProductsParams } from "@/types/products";
import type { GetUnitsParams } from "@/types/units";

export const queryKeys = Object.freeze({
  me: {
    all: [["me"]] as QueryKey[],
    profile: () => ["me", "profile"] as const,
  },
  categories: {
    all: [["categories"]] as QueryKey[],
    list: (params: GetCategoriesParams) =>
      ["categories", "list", params] as const,
    statistics: () => ["categories", "statistics"] as const,
  },
  brands: {
    all: [["brands"]] as QueryKey[],
    list: (params: GetBrandsParams) => ["brands", "list", params] as const,
    statistics: () => ["brands", "statistics"] as const,
  },
  products: {
    all: [["products"]] as QueryKey[],
    list: (params: GetProductsParams) => ["products", "list", params] as const,
    detail: (productId: string) => ["products", "detail", productId] as const,
    attributes: (productId: string) =>
      ["products", "attributes", productId] as const,
    variants: (productId: string) =>
      ["products", "variants", productId] as const,
  },
  units: {
    all: [["units"]] as QueryKey[],
    list: (params: GetUnitsParams) => ["units", "list", params] as const,
    statistics: () => ["units", "statistics"] as const,
  },
});
