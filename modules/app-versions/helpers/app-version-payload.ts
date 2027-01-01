import type { AppPlatform } from "@/types/app-platform-configs";
import type {
  AppVersion,
  CreateAppVersionRequest,
  UpdateAppVersionRequest,
} from "@/types/app-versions";

import { isoToIstPickerValue, istPickerValueToIso } from "./ist-datetime";
import { toNullableText, toOptionalNumber } from "./nullable-text";
import type { AppVersionFormValues } from "./validation-schemas";

export function toAppVersionFormValues(
  release?: AppVersion | null,
): AppVersionFormValues {
  return {
    version: release?.version ?? "",
    buildNumber:
      typeof release?.buildNumber === "number" ? String(release.buildNumber) : "",
    updateType: release?.updateType ?? "OPTIONAL",
    title: release?.title ?? "",
    message: release?.message ?? "",
    badgeLabel: release?.badgeLabel ?? "",
    primaryButtonLabel: release?.primaryButtonLabel ?? "",
    secondaryButtonLabel: release?.secondaryButtonLabel ?? "",
    releaseNotes: release?.releaseNotes ?? "",
    releasedAt: isoToIstPickerValue(release?.releasedAt),
    activateOnSave: false,
  };
}

export function toCreateAppVersionPayload(
  platform: AppPlatform,
  values: AppVersionFormValues,
): CreateAppVersionRequest {
  return {
    platform,
    version: values.version.trim(),
    updateType: values.updateType,
    title: values.title.trim(),
    message: values.message.trim(),
    buildNumber: toOptionalNumber(values.buildNumber),
    badgeLabel: toNullableText(values.badgeLabel),
    primaryButtonLabel: toNullableText(values.primaryButtonLabel),
    secondaryButtonLabel: toNullableText(values.secondaryButtonLabel),
    releaseNotes: toNullableText(values.releaseNotes),
    releasedAt: istPickerValueToIso(values.releasedAt),
    activateOnSave: Boolean(values.activateOnSave),
  };
}

export function toUpdateAppVersionPayload(
  values: AppVersionFormValues,
): UpdateAppVersionRequest {
  return {
    version: values.version.trim(),
    updateType: values.updateType,
    title: values.title.trim(),
    message: values.message.trim(),
    buildNumber: toOptionalNumber(values.buildNumber),
    badgeLabel: toNullableText(values.badgeLabel),
    primaryButtonLabel: toNullableText(values.primaryButtonLabel),
    secondaryButtonLabel: toNullableText(values.secondaryButtonLabel),
    releaseNotes: toNullableText(values.releaseNotes),
    releasedAt: istPickerValueToIso(values.releasedAt),
    activateOnSave: Boolean(values.activateOnSave),
  };
}
