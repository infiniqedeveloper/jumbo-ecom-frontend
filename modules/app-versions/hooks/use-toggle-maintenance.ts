"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { getErrorMessage } from "@/lib/error";
import { invalidateAppVersionQueries } from "@/modules/app-versions/helpers/invalidate-app-versions";
import { updateAppMaintenance } from "@/services/app-versions";

export function useToggleMaintenance(onSuccess?: () => void) {
  const queryClient = useQueryClient();
  const { mutateAsync, isPending } = useMutation({
    mutationFn: updateAppMaintenance,
    onSuccess: async (response) => {
      if (response?.status) {
        const isMaintenanceMode = Boolean(response.data?.isMaintenanceMode);

        toast.success(
          isMaintenanceMode
            ? "Maintenance mode turned on"
            : "Maintenance mode turned off",
          {
            description:
              response.message ||
              (isMaintenanceMode
                ? "The apps will show the maintenance screen."
                : "The apps are available again."),
          },
        );
        onSuccess?.();
        await invalidateAppVersionQueries(queryClient, { maintenance: true });
      } else {
        toast.error("Failed to update maintenance mode", {
          description: response?.message || "Please try again.",
        });
      }
    },
    onError: (error) => {
      toast.error("Error while updating maintenance mode", {
        description: getErrorMessage(
          error,
          "Something went wrong. Please try again.",
        ),
      });
    },
  });

  return {
    isLoading: isPending,
    toggleMaintenance: mutateAsync,
  };
}
