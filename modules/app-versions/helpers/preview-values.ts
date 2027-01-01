import type { AppPlatformConfig } from "@/types/app-platform-configs";
import type { AppVersion } from "@/types/app-versions";

import { isoToIstPickerValue } from "./ist-datetime";
import type { PlatformSettingsFormValues } from "./validation-schemas";

export function toPreviewFromConfig(
  config: AppPlatformConfig,
  activeRelease: AppVersion | null,
): PlatformSettingsFormValues {
  return {
    storeUrl: config.storeUrl ?? "",
    minSupportedVersion: config.minSupportedVersion,
    optionalReminderIntervalHours:
      typeof config.optionalReminderIntervalHours === "number"
        ? String(config.optionalReminderIntervalHours)
        : "",
    maintenanceTitle: config.maintenanceTitle ?? "",
    maintenanceMessage: config.maintenanceMessage ?? "",
    maintenanceStartAt: isoToIstPickerValue(config.maintenanceStartAt),
    maintenanceEndAt: isoToIstPickerValue(config.maintenanceEndAt),
    maintenanceNoticeMessage: config.maintenanceNoticeMessage ?? "",
    maintenanceRetryButtonLabel: config.maintenanceRetryButtonLabel ?? "",
    maintenanceCloseButtonLabel: config.maintenanceCloseButtonLabel ?? "",
    maintenanceEndLabel: config.maintenanceEndLabel ?? "",
    profileUpdateTitle: config.profileUpdateTitle ?? "",
    profileUpdateMessage: config.profileUpdateMessage ?? "",
    profileUpdateBadgeLabel: config.profileUpdateBadgeLabel ?? "",
    fallbackForceUpdateTitle:
      activeRelease?.title ?? config.fallbackForceUpdateTitle ?? "",
    fallbackForceUpdateMessage:
      activeRelease?.message ?? config.fallbackForceUpdateMessage ?? "",
    fallbackForceUpdateBadgeLabel:
      activeRelease?.badgeLabel ?? config.fallbackForceUpdateBadgeLabel ?? "",
    fallbackUpdateButtonLabel:
      activeRelease?.primaryButtonLabel ??
      config.fallbackUpdateButtonLabel ??
      "",
    fallbackStoreErrorMessage: config.fallbackStoreErrorMessage ?? "",
  };
}
