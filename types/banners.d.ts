import type { SortOrder } from "@/types/base";

export interface Banner {
  id: string;
  name: string;
  image: string;
  sortOrder: number;
  isActive: boolean;
  createdBy: string | null;
  updatedBy: string | null;
  createdAt: string;
  updatedAt: string;
}

export type BannerSortBy =
  | "name"
  | "sortOrder"
  | "isActive"
  | "createdAt"
  | "updatedAt";

export type BannerStatusFilter = "all" | "active" | "inactive";

export interface GetBannersParams {
  page?: number;
  limit?: number;
  search?: string;
  isActive?: boolean;
  sortBy?: BannerSortBy;
  sortOrder?: SortOrder;
}

export interface BannerListMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface SaveBannerPayload {
  name: string;
  image?: File | null;
  sortOrder?: number;
}

export interface ReorderBannerItem {
  id: string;
  sortOrder: number;
}

export interface BannerListResponse {
  statusCode: number;
  status: boolean;
  message: string;
  data: Banner[];
  meta?: BannerListMeta;
  cached?: boolean;
}

export interface BannerMutationResponse {
  statusCode: number;
  status: boolean;
  message: string;
  data: Banner;
}

export interface BannerReorderResponse {
  statusCode: number;
  status: boolean;
  message: string;
  data: Banner[];
}

export interface BannerListingState {
  [key: string]: unknown;
  currentPage: number;
  pageSize: number;
  search: string;
  status: BannerStatusFilter;
  sortBy?: BannerSortBy;
  sortOrder?: SortOrder;
}
