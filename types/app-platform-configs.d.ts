export type AppPlatform = "android" | "ios";

export type MaintenanceState = "OFF" | "SCHEDULED" | "ACTIVE";

export interface AppPlatformConfig {
  id: string;
  platform: AppPlatform;
  storeUrl: string | null;
  minSupportedVersion: string;
  optionalReminderIntervalHours: number | null;
  isMaintenanceMode: boolean;
  maintenanceState: MaintenanceState;
  maintenanceTitle: string | null;
  maintenanceMessage: string | null;
  maintenanceStartAt: string | null;
  maintenanceEndAt: string | null;
  maintenanceNoticeMessage: string | null;
  maintenanceRetryButtonLabel: string | null;
  maintenanceCloseButtonLabel: string | null;
  maintenanceEndLabel: string | null;
  profileUpdateTitle: string | null;
  profileUpdateMessage: string | null;
  profileUpdateBadgeLabel: string | null;
  fallbackForceUpdateTitle: string | null;
  fallbackForceUpdateMessage: string | null;
  fallbackForceUpdateBadgeLabel: string | null;
  fallbackUpdateButtonLabel: string | null;
  fallbackStoreErrorMessage: string | null;
  isActive: boolean;
  createdBy: string | null;
  updatedBy: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface UpdateAppPlatformConfigRequest {
  storeUrl?: string;
  minSupportedVersion?: string;
  optionalReminderIntervalHours?: number | null;
  maintenanceTitle?: string | null;
  maintenanceMessage?: string | null;
  maintenanceStartAt?: string | null;
  maintenanceEndAt?: string | null;
  maintenanceNoticeMessage?: string | null;
  maintenanceRetryButtonLabel?: string | null;
  maintenanceCloseButtonLabel?: string | null;
  maintenanceEndLabel?: string | null;
  profileUpdateTitle?: string | null;
  profileUpdateMessage?: string | null;
  profileUpdateBadgeLabel?: string | null;
  fallbackForceUpdateTitle?: string | null;
  fallbackForceUpdateMessage?: string | null;
  fallbackForceUpdateBadgeLabel?: string | null;
  fallbackUpdateButtonLabel?: string | null;
  fallbackStoreErrorMessage?: string | null;
}

export interface AppPlatformConfigResponse {
  statusCode: number;
  status: boolean;
  message: string;
  data: AppPlatformConfig;
}
