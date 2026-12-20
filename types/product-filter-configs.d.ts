import type { SortOrder } from "@/types/base";

export type ProductFilterScopeType = "category" | "brand";

export interface ProductFilterConfigItem {
  id: string;
  attributeName: string;
  sortOrder: number;
  isActive: boolean;
}

export interface ProductFilterConfigRelated {
  id: string;
  name: string;
}

export interface ProductFilterConfig {
  id: string;
  scopeType: ProductFilterScopeType;
  categoryId: string | null;
  category: ProductFilterConfigRelated | null;
  brandId: string | null;
  brand: ProductFilterConfigRelated | null;
  scopeName: string;
  items: ProductFilterConfigItem[];
  isActive: boolean;
  createdBy: string | null;
  updatedBy: string | null;
  createdAt: string;
  updatedAt: string;
}

export type ProductFilterConfigSortBy =
  | "scopeName"
  | "scopeType"
  | "isActive"
  | "createdAt"
  | "updatedAt";

export type ProductFilterConfigStatusFilter = "all" | "active" | "inactive";

export interface GetProductFilterConfigsParams {
  page?: number;
  limit?: number;
  search?: string;
  isActive?: boolean;
  sortBy?: ProductFilterConfigSortBy;
  sortOrder?: SortOrder;
}

export interface ProductFilterConfigListResponse {
  statusCode: number;
  status: boolean;
  message: string;
  data: ProductFilterConfig[];
  meta?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  cached?: boolean;
}

export interface ProductFilterConfigMutationResponse {
  statusCode: number;
  status: boolean;
  message: string;
  data: ProductFilterConfig;
}

export interface ProductFilterConfigItemRequest {
  attributeName: string;
  sortOrder?: number;
  isActive?: boolean;
}

export interface CreateProductFilterConfigRequest {
  scopeType: ProductFilterScopeType;
  categoryId?: string;
  brandId?: string;
  items: ProductFilterConfigItemRequest[];
}

export interface UpdateProductFilterConfigRequest {
  items: ProductFilterConfigItemRequest[];
}

export interface GetProductFilterAttributeNamesParams {
  categoryId?: string;
  brandId?: string;
}

export interface ProductFilterAttributeNamesResponse {
  statusCode: number;
  status: boolean;
  message: string;
  data: {
    attributeNames: string[];
  };
}

export interface ProductFilterListingPreviewAttribute {
  name: string;
  values: string[];
}

export interface ProductFilterListingPreviewResponse {
  statusCode: number;
  status: boolean;
  message: string;
  data: {
    attributes: ProductFilterListingPreviewAttribute[];
  };
}

export interface ProductFilterConfigListingState {
  [key: string]: unknown;
  currentPage: number;
  pageSize: number;
  search: string;
  status: ProductFilterConfigStatusFilter;
  sortBy?: ProductFilterConfigSortBy;
  sortOrder?: SortOrder;
}
