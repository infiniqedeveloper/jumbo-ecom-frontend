import type { SortOrder } from "@/types/base";

export interface Unit {
  id: string;
  name: string;
  shortCode: string;
  isActive: boolean;
  createdBy: string | null;
  updatedBy: string | null;
  createdAt: string;
  updatedAt: string;
}

export type UnitSortBy =
  | "name"
  | "shortCode"
  | "isActive"
  | "createdAt"
  | "updatedAt";

export type UnitStatusFilter = "all" | "active" | "inactive";

export interface GetUnitsParams {
  page?: number;
  limit?: number;
  search?: string;
  isActive?: boolean;
  sortBy?: UnitSortBy;
  sortOrder?: SortOrder;
}

export interface UnitListMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface CreateUnitRequest {
  name: string;
  shortCode: string;
}

export interface UnitStatistics {
  total: number;
  active: number;
  inactive: number;
}

export interface UnitStatisticsResponse {
  statusCode: number;
  status: boolean;
  message: string;
  data: UnitStatistics;
}

export interface UnitMutationResponse {
  statusCode: number;
  status: boolean;
  message: string;
  data: Unit;
}

export interface UnitListResponse {
  statusCode: number;
  status: boolean;
  message: string;
  data: Unit[];
  meta?: UnitListMeta;
  cached?: boolean;
}

export interface UnitListingState {
  [key: string]: unknown;
  currentPage: number;
  pageSize: number;
  search: string;
  status: UnitStatusFilter;
  sortBy?: UnitSortBy;
  sortOrder?: SortOrder;
}
