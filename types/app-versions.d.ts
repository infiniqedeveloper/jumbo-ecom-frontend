import type { SortOrder } from "@/types/base";

export type AppVersionPlatform = "android" | "ios";

export type AppVersionUpdateType = "normal" | "force";

export type AppVersionSortBy =
  | "platform"
  | "version"
  | "buildNumber"
  | "updateType"
  | "isActive"
  | "createdAt"
  | "updatedAt";

export type AppVersionHistoryPlatform = "android" | "ios" | "global" | "unknown";

export type AppVersionHistoryAction = "CREATE" | "UPDATE" | "DELETE" | "STATUS";

export type AppVersionHistoryResource = "app-versions" | "app-maintenance";

export type AppVersionHistoryPlatformFilter =
  | "all"
  | "android"
  | "ios"
  | "global";

export type AppVersionHistoryActionFilter =
  | "all"
  | "CREATE"
  | "UPDATE"
  | "DELETE"
  | "STATUS";

export type AppVersionsTab = "android" | "ios" | "history";

export interface AppVersion {
  id: string;
  platform: AppVersionPlatform;
  version: string;
  buildNumber: number | null;
  updateType: AppVersionUpdateType;
  storeUrl: string | null;
  isActive: boolean;
  createdBy: string | null;
  updatedBy: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface AppMaintenance {
  id: string;
  isMaintenanceMode: boolean;
  isActive: boolean;
  createdBy: string | null;
  updatedBy: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface AppVersionHistorySnapshot {
  platform?: string;
  version?: string;
  buildNumber?: number | null;
  updateType?: string;
  storeUrl?: string | null;
  isActive?: boolean;
  isMaintenanceMode?: boolean;
}

export interface AppVersionHistoryItem {
  id: string;
  action: AppVersionHistoryAction | string;
  resource: AppVersionHistoryResource | string;
  resourceId: string | null;
  platform: AppVersionHistoryPlatform | string;
  actorId: string | null;
  actorName: string | null;
  summary: string;
  before: AppVersionHistorySnapshot | null;
  after: AppVersionHistorySnapshot | null;
  createdAt: string;
}

export interface GetAppVersionsParams {
  page?: number;
  limit?: number;
  search?: string;
  isActive?: boolean;
  platform?: AppVersionPlatform;
  sortBy?: AppVersionSortBy;
  sortOrder?: SortOrder;
}

export interface GetAppVersionHistoryParams {
  page?: number;
  limit?: number;
  search?: string;
  isActive?: boolean;
  platform?: Exclude<AppVersionHistoryPlatformFilter, "all">;
  action?: Exclude<AppVersionHistoryActionFilter, "all">;
  sortBy?: "createdAt";
  sortOrder?: SortOrder;
}

export interface CreateAppVersionRequest {
  platform: AppVersionPlatform;
  version: string;
  updateType: AppVersionUpdateType;
  storeUrl: string;
  buildNumber?: number | null;
}

export interface UpdateAppVersionRequest {
  version?: string;
  updateType?: AppVersionUpdateType;
  storeUrl?: string;
  buildNumber?: number | null;
}

export interface UpdateAppMaintenanceRequest {
  isMaintenanceMode: boolean;
}

export interface AppVersionListMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface AppVersionListResponse {
  statusCode: number;
  status: boolean;
  message: string;
  data: AppVersion[];
  meta?: AppVersionListMeta;
  cached?: boolean;
}

export interface AppVersionMutationResponse {
  statusCode: number;
  status: boolean;
  message: string;
  data: AppVersion;
}

export interface AppMaintenanceResponse {
  statusCode: number;
  status: boolean;
  message: string;
  data: AppMaintenance;
}

export interface AppVersionHistoryListResponse {
  statusCode: number;
  status: boolean;
  message: string;
  data: AppVersionHistoryItem[];
  meta?: AppVersionListMeta;
  cached?: boolean;
}

export interface AppVersionListingState {
  [key: string]: unknown;
  currentPage: number;
  pageSize: number;
}

export interface AppVersionHistoryListingState {
  [key: string]: unknown;
  currentPage: number;
  pageSize: number;
  platform: AppVersionHistoryPlatformFilter;
  action: AppVersionHistoryActionFilter;
}
