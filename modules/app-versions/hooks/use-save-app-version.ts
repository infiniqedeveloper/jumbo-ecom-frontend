"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { getErrorMessage } from "@/lib/error";
import { queryKeys } from "@/lib/query-keys";
import {
  toCreateAppVersionPayload,
  toUpdateAppVersionPayload,
} from "@/modules/app-versions/helpers/app-version-payload";
import type { AppVersionFormValues } from "@/modules/app-versions/helpers/validation-schemas";
import { createAppVersion, updateAppVersion } from "@/services/app-versions";
import type { AppPlatform } from "@/types/app-platform-configs";

interface SaveAppVersionInput {
  platform: AppPlatform;
  appVersionId?: string;
  values: AppVersionFormValues;
}

async function saveAppVersion({
  platform,
  appVersionId,
  values,
}: SaveAppVersionInput) {
  if (!appVersionId) {
    const created = await createAppVersion(
      toCreateAppVersionPayload(platform, values),
    );

    if (!created.status) {
      throw new Error(created.message || "Failed to create the release.");
    }

    return created;
  }

  const updated = await updateAppVersion(
    appVersionId,
    toUpdateAppVersionPayload(values),
  );

  if (!updated.status) {
    throw new Error(updated.message || "Failed to update the release.");
  }

  return updated;
}

export function useSaveAppVersion(onSuccess?: () => void) {
  const queryClient = useQueryClient();
  const { mutateAsync, isPending } = useMutation({
    mutationFn: saveAppVersion,
    onSuccess: async () => {
      toast.success("Release saved", {
        description: "App release details have been saved.",
      });
      onSuccess?.();
      await Promise.all([
        ...queryKeys.appVersions.all.map((queryKey) =>
          queryClient.invalidateQueries({ queryKey }),
        ),
        ...queryKeys.appPlatformConfigs.all.map((queryKey) =>
          queryClient.invalidateQueries({ queryKey }),
        ),
        ...queryKeys.auditLogs.all.map((queryKey) =>
          queryClient.invalidateQueries({ queryKey }),
        ),
      ]);
    },
    onError: (error) => {
      toast.error("Could not save release", {
        description: getErrorMessage(
          error,
          "Something went wrong. Please try again.",
        ),
      });
    },
  });

  return {
    isLoading: isPending,
    saveAppVersion: mutateAsync,
  };
}
