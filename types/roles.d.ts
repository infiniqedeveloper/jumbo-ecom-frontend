import type { SortOrder } from "@/types/base";

export interface Role {
  id: string;
  name: string;
  slug: string;
  isActive: boolean;
  createdBy: string | null;
  updatedBy: string | null;
  createdAt: string;
  updatedAt: string;
}

export type RoleSortBy = "name" | "slug" | "isActive" | "createdAt" | "updatedAt";

export type RoleStatusFilter = "all" | "active" | "inactive";

export interface GetRolesParams {
  page?: number;
  limit?: number;
  search?: string;
  isActive?: boolean;
  sortBy?: RoleSortBy;
  sortOrder?: SortOrder;
}

export interface CreateRoleRequest {
  name: string;
  slug: string;
}

export interface RoleListResponse {
  statusCode: number;
  status: boolean;
  message: string;
  data: Role[];
  meta?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  cached?: boolean;
}

export interface RoleMutationResponse {
  statusCode: number;
  status: boolean;
  message: string;
  data: Role;
}

export interface RoleListingState {
  [key: string]: unknown;
  currentPage: number;
  pageSize: number;
  search: string;
  status: RoleStatusFilter;
  sortBy?: RoleSortBy;
  sortOrder?: SortOrder;
}
