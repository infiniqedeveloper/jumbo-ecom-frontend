"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { getErrorMessage } from "@/lib/error";
import { queryKeys } from "@/lib/query-keys";
import { updateAppPlatformConfig } from "@/services/app-platform-configs";
import type { AppPlatform } from "@/types/app-platform-configs";
import type { UpdateAppPlatformConfigRequest } from "@/types/app-platform-configs";

export function useUpdateAppPlatformConfig(onSuccess?: () => void) {
  const queryClient = useQueryClient();
  const { mutateAsync, isPending } = useMutation({
    mutationFn: ({
      platform,
      payload,
    }: {
      platform: AppPlatform;
      payload: UpdateAppPlatformConfigRequest;
    }) => updateAppPlatformConfig(platform, payload),
    onSuccess: async (response) => {
      if (response?.status) {
        toast.success("Platform settings saved", {
          description: "App platform settings have been updated.",
        });
        onSuccess?.();
        await Promise.all([
          ...queryKeys.appPlatformConfigs.all.map((queryKey) =>
            queryClient.invalidateQueries({ queryKey }),
          ),
          ...queryKeys.auditLogs.all.map((queryKey) =>
            queryClient.invalidateQueries({ queryKey }),
          ),
        ]);
      } else {
        toast.error("Could not save platform settings", {
          description: response?.message || "Please try again.",
        });
      }
    },
    onError: (error) => {
      toast.error("Could not save platform settings", {
        description: getErrorMessage(
          error,
          "Something went wrong. Please try again.",
        ),
      });
    },
  });

  return {
    isLoading: isPending,
    updateAppPlatformConfig: mutateAsync,
  };
}
