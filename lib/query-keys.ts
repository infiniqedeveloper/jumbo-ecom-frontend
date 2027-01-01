import type { QueryKey } from "@tanstack/react-query";

import type { AppPlatform } from "@/types/app-platform-configs";
import type { GetAppVersionsParams } from "@/types/app-versions";
import type { GetAuditLogsParams } from "@/types/audit-logs";
import type { GetBannersParams } from "@/types/banners";
import type { GetBrandsParams } from "@/types/brands";
import type { GetCategoriesParams } from "@/types/categories";
import type {
  GetProductFilterAttributeNamesParams,
  GetProductFilterConfigsParams,
} from "@/types/product-filter-configs";
import type { GetProductsParams } from "@/types/products";
import type { GetRolesParams } from "@/types/roles";
import type { GetUnitsParams } from "@/types/units";
import type { GetUserAddressesParams } from "@/types/user-addresses";
import type { GetUsersParams } from "@/types/users";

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
  banners: {
    all: [["banners"]] as QueryKey[],
    list: (params: GetBannersParams) => ["banners", "list", params] as const,
    detail: (bannerId: string) => ["banners", "detail", bannerId] as const,
  },
  productFilterConfigs: {
    all: [["product-filter-configs"]] as QueryKey[],
    list: (params: GetProductFilterConfigsParams) =>
      ["product-filter-configs", "list", params] as const,
    attributeNames: (params: GetProductFilterAttributeNamesParams) =>
      ["product-filter-configs", "attribute-names", params] as const,
    listingPreview: (params: GetProductFilterAttributeNamesParams) =>
      ["product-filter-configs", "listing-preview", params] as const,
  },
  products: {
    all: [["products"]] as QueryKey[],
    list: (params: GetProductsParams) => ["products", "list", params] as const,
    detail: (productId: string) => ["products", "detail", productId] as const,
    form: (productId: string) => ["products", "form", productId] as const,
    formVariations: (productId: string) =>
      ["products", "form-variations", productId] as const,
    attributes: (productId: string) =>
      ["products", "attributes", productId] as const,
    variants: (productId: string) =>
      ["products", "variants", productId] as const,
    variantImages: (productId: string) =>
      ["products", "variant-images", productId] as const,
  },
  users: {
    all: [["users"]] as QueryKey[],
    list: (params: GetUsersParams) => ["users", "list", params] as const,
    detail: (userId: string) => ["users", "detail", userId] as const,
  },
  userAddresses: {
    all: [["user-addresses"]] as QueryKey[],
    list: (userId: string, params: GetUserAddressesParams) =>
      ["user-addresses", "list", userId, params] as const,
  },
  roles: {
    all: [["roles"]] as QueryKey[],
    list: (params?: GetRolesParams) => ["roles", "list", params] as const,
  },
  units: {
    all: [["units"]] as QueryKey[],
    list: (params: GetUnitsParams) => ["units", "list", params] as const,
    statistics: () => ["units", "statistics"] as const,
  },
  appPlatformConfigs: {
    all: [["app-platform-configs"]] as QueryKey[],
    detail: (platform: AppPlatform) =>
      ["app-platform-configs", "detail", platform] as const,
  },
  appVersions: {
    all: [["app-versions"]] as QueryKey[],
    list: (params: GetAppVersionsParams) =>
      ["app-versions", "list", params] as const,
    detail: (appVersionId: string) =>
      ["app-versions", "detail", appVersionId] as const,
  },
  auditLogs: {
    all: [["audit-logs"]] as QueryKey[],
    list: (params: GetAuditLogsParams) =>
      ["audit-logs", "list", params] as const,
    detail: (auditLogId: string) =>
      ["audit-logs", "detail", auditLogId] as const,
  },
});
