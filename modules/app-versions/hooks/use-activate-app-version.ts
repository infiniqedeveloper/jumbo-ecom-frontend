"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { getErrorMessage } from "@/lib/error";
import { queryKeys } from "@/lib/query-keys";
import { activateAppVersion } from "@/services/app-versions";

export function useActivateAppVersion(onSuccess?: () => void) {
  const queryClient = useQueryClient();
  const { mutateAsync, isPending } = useMutation({
    mutationFn: activateAppVersion,
    onSuccess: async (response) => {
      if (response?.status) {
        toast.success("Release activated", {
          description: "The selected release is now active for this platform.",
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
      } else {
        toast.error("Could not activate release", {
          description: response?.message || "Please try again.",
        });
      }
    },
    onError: (error) => {
      toast.error("Could not activate release", {
        description: getErrorMessage(
          error,
          "Something went wrong. Please try again.",
        ),
      });
    },
  });

  return {
    isLoading: isPending,
    activateAppVersion: mutateAsync,
  };
}
