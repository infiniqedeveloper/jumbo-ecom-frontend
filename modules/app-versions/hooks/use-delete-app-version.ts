"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { getErrorMessage } from "@/lib/error";
import { invalidateAppVersionQueries } from "@/modules/app-versions/helpers/invalidate-app-versions";
import { deleteAppVersion } from "@/services/app-versions";

export function useDeleteAppVersion(onSuccess?: () => void) {
  const queryClient = useQueryClient();
  const { mutateAsync, isPending } = useMutation({
    mutationFn: deleteAppVersion,
    onSuccess: async (response) => {
      if (response?.status) {
        toast.success("App version deleted", {
          description: "The release has been removed.",
        });
        onSuccess?.();
        await invalidateAppVersionQueries(queryClient);
      } else {
        toast.error("Failed to delete app version", {
          description: response?.message || "Please try again.",
        });
      }
    },
    onError: (error) => {
      toast.error("Failed to delete app version", {
        description: getErrorMessage(
          error,
          "Something went wrong. Please try again.",
        ),
      });
    },
  });

  return {
    isLoading: isPending,
    deleteAppVersion: mutateAsync,
  };
}
