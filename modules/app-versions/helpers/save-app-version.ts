import {
  toCreateAppVersionPayload,
  toUpdateAppVersionPayload,
} from "@/modules/app-versions/helpers/app-version-payload";
import type { AppVersionFormValues } from "@/modules/app-versions/helpers/validation-schemas";
import { createAppVersion, updateAppVersion } from "@/services/app-versions";
import type { AppVersionPlatform } from "@/types/app-versions";

export interface SaveAppVersionInput {
  appVersionId?: string;
  platform: AppVersionPlatform;
  values: AppVersionFormValues;
}

function assertSuccess(status: boolean, message: string, fallback: string) {
  if (!status) {
    throw new Error(message || fallback);
  }
}

export async function saveAppVersion({
  appVersionId,
  platform,
  values,
}: SaveAppVersionInput) {
  if (!appVersionId) {
    const created = await createAppVersion(
      toCreateAppVersionPayload(platform, values),
    );

    assertSuccess(
      created.status,
      created.message,
      "Failed to create the app version.",
    );

    return created;
  }

  const updated = await updateAppVersion({
    id: appVersionId,
    payload: toUpdateAppVersionPayload(values),
  });

  assertSuccess(
    updated.status,
    updated.message,
    "Failed to update the app version.",
  );

  return updated;
}
