import type { AppVersionFormValues } from "@/modules/app-versions/helpers/validation-schemas";
import type {
  AppVersionPlatform,
  AppVersionUpdateType,
  CreateAppVersionRequest,
  UpdateAppVersionRequest,
} from "@/types/app-versions";

function toBuildNumber(value: string) {
  const trimmed = value.trim();

  if (!trimmed) return null;

  return Number(trimmed);
}

export function toCreateAppVersionPayload(
  platform: AppVersionPlatform,
  values: AppVersionFormValues,
): CreateAppVersionRequest {
  return {
    platform,
    version: values.version.trim(),
    updateType: values.updateType as AppVersionUpdateType,
    storeUrl: values.storeUrl.trim(),
    buildNumber: toBuildNumber(values.buildNumber),
  };
}

export function toUpdateAppVersionPayload(
  values: AppVersionFormValues,
): UpdateAppVersionRequest {
  return {
    version: values.version.trim(),
    updateType: values.updateType as AppVersionUpdateType,
    storeUrl: values.storeUrl.trim(),
    buildNumber: toBuildNumber(values.buildNumber),
  };
}

export function isDuplicateAppVersionError(error: unknown) {
  if (!error || typeof error !== "object") return false;

  const status = (error as { response?: { status?: number } }).response?.status;

  return status === 409;
}
