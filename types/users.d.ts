import type { SortOrder } from "@/types/base";

export interface User {
  id: string;
  name: string;
  contactNo: string;
  email: string | null;
  roleId: string | null;
  gstNo: string | null;
  gstBusinessName: string | null;
  gstRegisteredAddress: string | null;
  profileImage: string | null;
  isProfileComplete: boolean;
  isActive: boolean;
  createdBy: string | null;
  updatedBy: string | null;
  createdAt: string;
  updatedAt: string;
}

export type UserSortBy =
  | "name"
  | "email"
  | "contactNo"
  | "isActive"
  | "createdAt"
  | "updatedAt";

export type UserStatusFilter = "all" | "active" | "inactive";

export interface GetUsersParams {
  page?: number;
  limit?: number;
  search?: string;
  isActive?: boolean;
  sortBy?: UserSortBy;
  sortOrder?: SortOrder;
}

export interface UserListMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface CreateUserRequest {
  name: string;
  contactNo: string;
  email?: string | null;
  roleId?: string | null;
  gstNo?: string | null;
  gstBusinessName?: string | null;
  gstRegisteredAddress?: string | null;
  password?: string;
  mpin?: string;
  profileImage?: File | null;
}

export interface UpdateUserRequest {
  name: string;
  contactNo: string;
  email?: string | null;
  roleId?: string | null;
  gstNo?: string | null;
  gstBusinessName?: string | null;
  gstRegisteredAddress?: string | null;
  mpin?: string;
  profileImage?: File | null;
}

export interface PatchUserRequest {
  name?: string;
  contactNo?: string;
  email?: string | null;
  roleId?: string | null;
  gstNo?: string | null;
  gstBusinessName?: string | null;
  gstRegisteredAddress?: string | null;
  mpin?: string;
  profileImage?: string | null;
}

export interface UserListResponse {
  statusCode: number;
  status: boolean;
  message: string;
  data: User[];
  meta?: UserListMeta;
  cached?: boolean;
}

export interface UserMutationResponse {
  statusCode: number;
  status: boolean;
  message: string;
  data: User;
}

export interface UserListingState {
  [key: string]: unknown;
  currentPage: number;
  pageSize: number;
  search: string;
  status: UserStatusFilter;
  sortBy?: UserSortBy;
  sortOrder?: SortOrder;
}
