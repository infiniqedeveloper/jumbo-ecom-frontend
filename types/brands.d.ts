import type { SortOrder } from "@/types/base";

export interface BrandImage {
  id: string;
  brandId: string;
  originalFileName: string;
  fileName: string;
  filePath: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Brand {
  id: string;
  name: string;
  description: string | null;
  images: BrandImage[];
  productsCount: number;
  isActive: boolean;
  createdBy: string | null;
  updatedBy: string | null;
  createdAt: string;
  updatedAt: string;
}

export type BrandSortBy = "name" | "isActive" | "createdAt" | "updatedAt";

export type BrandStatusFilter = "all" | "active" | "inactive";

export interface GetBrandsParams {
  page?: number;
  limit?: number;
  search?: string;
  isActive?: boolean;
  sortBy?: BrandSortBy;
  sortOrder?: SortOrder;
}

export interface BrandListMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface CreateBrandRequest {
  name: string;
  description?: string | null;
}

export interface BrandStatistics {
  total: number;
  active: number;
  inactive: number;
}

export interface BrandStatisticsResponse {
  statusCode: number;
  status: boolean;
  message: string;
  data: BrandStatistics;
}

export interface BrandMutationResponse {
  statusCode: number;
  status: boolean;
  message: string;
  data: Brand;
}

export interface BrandImagesResponse {
  statusCode: number;
  status: boolean;
  message: string;
  data: BrandImage[];
}

export interface BulkDeleteBrandImagesRequest {
  imageIds: string[];
}

export interface BulkDeleteBrandImagesResponse {
  statusCode: number;
  status: boolean;
  message: string;
  data: {
    imageIds: string[];
  };
}

export interface BrandListResponse {
  statusCode: number;
  status: boolean;
  message: string;
  data: Brand[];
  meta?: BrandListMeta;
  cached?: boolean;
}

export interface BrandListingState {
  [key: string]: unknown;
  currentPage: number;
  pageSize: number;
  search: string;
  status: BrandStatusFilter;
  sortBy?: BrandSortBy;
  sortOrder?: SortOrder;
}
