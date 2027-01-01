import type { AppPlatform } from "@/types/app-platform-configs";
import type { SortOrder } from "@/types/base";

export type AppVersionUpdateType = "NONE" | "OPTIONAL" | "FORCE";

export type AppVersionStatus = "ACTIVE" | "INACTIVE";

export type AppVersionSortBy =
  | "platform"
  | "version"
  | "buildNumber"
  | "updateType"
  | "status"
  | "releasedAt"
  | "isActive"
  | "createdAt"
  | "updatedAt";

export type AppVersionStatusFilter = "all" | "ACTIVE" | "INACTIVE";

export interface AppVersion {
  id: string;
  platform: AppPlatform;
  version: string;
  buildNumber: number | null;
  updateType: AppVersionUpdateType;
  title: string;
  message: string;
  badgeLabel: string | null;
  primaryButtonLabel: string | null;
  secondaryButtonLabel: string | null;
  releaseNotes: string | null;
  status: AppVersionStatus;
  releasedAt: string | null;
  isActive: boolean;
  createdBy: string | null;
  updatedBy: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface GetAppVersionsParams {
  page?: number;
  limit?: number;
  search?: string;
  isActive?: boolean;
  sortBy?: AppVersionSortBy;
  sortOrder?: SortOrder;
  platform?: AppPlatform;
  status?: AppVersionStatus;
}

export interface CreateAppVersionRequest {
  platform: AppPlatform;
  version: string;
  updateType: AppVersionUpdateType;
  title: string;
  message: string;
  buildNumber?: number | null;
  badgeLabel?: string | null;
  primaryButtonLabel?: string | null;
  secondaryButtonLabel?: string | null;
  releaseNotes?: string | null;
  releasedAt?: string | null;
  activateOnSave?: boolean;
}

export interface UpdateAppVersionRequest {
  version?: string;
  updateType?: AppVersionUpdateType;
  title?: string;
  message?: string;
  buildNumber?: number | null;
  badgeLabel?: string | null;
  primaryButtonLabel?: string | null;
  secondaryButtonLabel?: string | null;
  releaseNotes?: string | null;
  releasedAt?: string | null;
  activateOnSave?: boolean;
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

export interface AppVersionListingState {
  [key: string]: unknown;
  currentPage: number;
  pageSize: number;
  search: string;
  status: AppVersionStatusFilter;
  sortBy?: AppVersionSortBy;
  sortOrder?: SortOrder;
}
