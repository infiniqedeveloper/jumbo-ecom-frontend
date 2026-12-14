import type { SortOrder } from "@/types/base";

export interface CategoryImage {
  id: string;
  categoryId: string;
  originalFileName: string;
  fileName: string;
  filePath: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Category {
  id: string;
  name: string;
  description: string | null;
  isComingSoon: boolean;
  images: CategoryImage[];
  productsCount: number;
  isActive: boolean;
  createdBy: string | null;
  updatedBy: string | null;
  createdAt: string;
  updatedAt: string;
}

export type CategorySortBy = "name" | "isActive" | "createdAt" | "updatedAt";

export type CategoryStatusFilter = "all" | "active" | "inactive";

export interface GetCategoriesParams {
  page?: number;
  limit?: number;
  search?: string;
  isActive?: boolean;
  sortBy?: CategorySortBy;
  sortOrder?: SortOrder;
}

export interface CategoryListMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface CreateCategoryRequest {
  name: string;
  description?: string | null;
  isComingSoon?: boolean;
}

export interface CategoryStatistics {
  total: number;
  active: number;
  inactive: number;
}

export interface CategoryStatisticsResponse {
  statusCode: number;
  status: boolean;
  message: string;
  data: CategoryStatistics;
}

export interface CategoryMutationResponse {
  statusCode: number;
  status: boolean;
  message: string;
  data: Category;
}

export interface CategoryImagesResponse {
  statusCode: number;
  status: boolean;
  message: string;
  data: CategoryImage[];
}

export interface BulkDeleteCategoryImagesRequest {
  imageIds: string[];
}

export interface BulkDeleteCategoryImagesResponse {
  statusCode: number;
  status: boolean;
  message: string;
  data: {
    imageIds: string[];
  };
}

export interface CategoryListResponse {
  statusCode: number;
  status: boolean;
  message: string;
  data: Category[];
  meta?: CategoryListMeta;
  cached?: boolean;
}

export interface CategoryListingState {
  [key: string]: unknown;
  currentPage: number;
  pageSize: number;
  search: string;
  status: CategoryStatusFilter;
  sortBy?: CategorySortBy;
  sortOrder?: SortOrder;
}
