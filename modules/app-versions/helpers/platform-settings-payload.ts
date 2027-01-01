import type { UpdateAppPlatformConfigRequest } from "@/types/app-platform-configs";

import { isoToIstPickerValue, istPickerValueToIso } from "./ist-datetime";
import { toNullableText, toOptionalNumber } from "./nullable-text";
import type { PlatformSettingsFormValues } from "./validation-schemas";

export function toPlatformSettingsFormValues(config: {
  storeUrl: string | null;
  minSupportedVersion: string;
  optionalReminderIntervalHours: number | null;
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
}): PlatformSettingsFormValues {
  return {
    storeUrl: config.storeUrl ?? "",
    minSupportedVersion: config.minSupportedVersion ?? "",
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
    fallbackForceUpdateTitle: config.fallbackForceUpdateTitle ?? "",
    fallbackForceUpdateMessage: config.fallbackForceUpdateMessage ?? "",
    fallbackForceUpdateBadgeLabel: config.fallbackForceUpdateBadgeLabel ?? "",
    fallbackUpdateButtonLabel: config.fallbackUpdateButtonLabel ?? "",
    fallbackStoreErrorMessage: config.fallbackStoreErrorMessage ?? "",
  };
}

export function toUpdateAppPlatformConfigPayload(
  values: PlatformSettingsFormValues,
): UpdateAppPlatformConfigRequest {
  return {
    storeUrl: values.storeUrl.trim(),
    minSupportedVersion: values.minSupportedVersion.trim(),
    optionalReminderIntervalHours: toOptionalNumber(
      values.optionalReminderIntervalHours,
    ),
    maintenanceTitle: toNullableText(values.maintenanceTitle),
    maintenanceMessage: toNullableText(values.maintenanceMessage),
    maintenanceStartAt: istPickerValueToIso(values.maintenanceStartAt),
    maintenanceEndAt: istPickerValueToIso(values.maintenanceEndAt),
    maintenanceNoticeMessage: toNullableText(values.maintenanceNoticeMessage),
    maintenanceRetryButtonLabel: toNullableText(
      values.maintenanceRetryButtonLabel,
    ),
    maintenanceCloseButtonLabel: toNullableText(
      values.maintenanceCloseButtonLabel,
    ),
    maintenanceEndLabel: toNullableText(values.maintenanceEndLabel),
    profileUpdateTitle: toNullableText(values.profileUpdateTitle),
    profileUpdateMessage: toNullableText(values.profileUpdateMessage),
    profileUpdateBadgeLabel: toNullableText(values.profileUpdateBadgeLabel),
    fallbackForceUpdateTitle: toNullableText(values.fallbackForceUpdateTitle),
    fallbackForceUpdateMessage: toNullableText(
      values.fallbackForceUpdateMessage,
    ),
    fallbackForceUpdateBadgeLabel: toNullableText(
      values.fallbackForceUpdateBadgeLabel,
    ),
    fallbackUpdateButtonLabel: toNullableText(values.fallbackUpdateButtonLabel),
    fallbackStoreErrorMessage: toNullableText(values.fallbackStoreErrorMessage),
  };
}
