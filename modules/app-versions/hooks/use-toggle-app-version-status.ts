"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { getErrorMessage } from "@/lib/error";
import { invalidateAppVersionQueries } from "@/modules/app-versions/helpers/invalidate-app-versions";
import { updateAppVersionStatus } from "@/services/app-versions";

export const APP_VERSION_STATUS_MUTATION_KEY = [
  "app-versions",
  "toggle-status",
] as const;

export function useToggleAppVersionStatus() {
  const queryClient = useQueryClient();
  const { mutateAsync, isPending } = useMutation({
    mutationKey: APP_VERSION_STATUS_MUTATION_KEY,
    mutationFn: updateAppVersionStatus,
    onSuccess: async (response) => {
      if (response?.status) {
        await invalidateAppVersionQueries(queryClient);
      } else {
        toast.error("Failed to update app version status", {
          description: response?.message || "Please try again.",
        });
      }
    },
    onError: (error) => {
      toast.error("Error while updating app version status", {
        description: getErrorMessage(
          error,
          "Something went wrong. Please try again.",
        ),
      });
    },
  });

  return {
    isLoading: isPending,
    toggleAppVersionStatus: mutateAsync,
  };
}
