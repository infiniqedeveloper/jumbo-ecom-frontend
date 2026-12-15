import type { SortOrder } from "@/types/base";

export type UserAddressType = "HOME" | "WORK" | "SITE" | "OTHER";

export interface UserAddress {
  id: string;
  userId: string;
  address: string;
  pincode: string;
  city: string;
  state: string;
  country: string;
  receiverName: string;
  receiverContact: string;
  addressType: UserAddressType;
  addressName: string;
  gstNumber: string | null;
  isDefault: boolean;
  isActive: boolean;
  createdBy: string | null;
  updatedBy: string | null;
  createdAt: string;
  updatedAt: string;
}

export type UserAddressSortBy =
  | "addressName"
  | "addressType"
  | "city"
  | "pincode"
  | "isDefault"
  | "isActive"
  | "createdAt"
  | "updatedAt";

export interface GetUserAddressesParams {
  page?: number;
  limit?: number;
  search?: string;
  isActive?: boolean;
  sortBy?: UserAddressSortBy;
  sortOrder?: SortOrder;
}

export interface UserAddressListMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface SaveUserAddressRequest {
  address: string;
  pincode: string;
  city: string;
  state: string;
  country: string;
  receiverName: string;
  receiverContact: string;
  addressType: UserAddressType;
  addressName?: string;
  gstNumber?: string | null;
  isDefault?: boolean;
}

export interface UserAddressListResponse {
  statusCode: number;
  status: boolean;
  message: string;
  data: UserAddress[];
  meta?: UserAddressListMeta;
  cached?: boolean;
}

export interface UserAddressMutationResponse {
  statusCode: number;
  status: boolean;
  message: string;
  data: UserAddress;
}
