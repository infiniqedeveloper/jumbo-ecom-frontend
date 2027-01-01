"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { getErrorMessage } from "@/lib/error";
import { queryKeys } from "@/lib/query-keys";
import { toggleAppPlatformMaintenance } from "@/services/app-platform-configs";
import type { AppPlatform } from "@/types/app-platform-configs";

export function useToggleAppPlatformMaintenance(onSuccess?: () => void) {
  const queryClient = useQueryClient();
  const { mutateAsync, isPending } = useMutation({
    mutationFn: (platform: AppPlatform) => toggleAppPlatformMaintenance(platform),
    onSuccess: async (response) => {
      if (response?.status) {
        toast.success("Maintenance mode updated", {
          description: response.data?.isMaintenanceMode
            ? "Maintenance mode is now on."
            : "Maintenance mode is now off.",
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
        toast.error("Could not update maintenance mode", {
          description: response?.message || "Please try again.",
        });
      }
    },
    onError: (error) => {
      toast.error("Could not update maintenance mode", {
        description: getErrorMessage(
          error,
          "Something went wrong. Please try again.",
        ),
      });
    },
  });

  return {
    isLoading: isPending,
    toggleAppPlatformMaintenance: mutateAsync,
  };
}
