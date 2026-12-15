"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { getErrorMessage } from "@/lib/error";
import { queryKeys } from "@/lib/query-keys";
import { updateBannerStatus } from "@/services/banners";

export const BANNER_STATUS_MUTATION_KEY = ["banners", "toggle-status"] as const;

export function useToggleBannerStatus() {
  const queryClient = useQueryClient();
  const { mutateAsync, isPending } = useMutation({
    mutationKey: BANNER_STATUS_MUTATION_KEY,
    mutationFn: updateBannerStatus,
    onSuccess: async (response) => {
      if (response?.status) {
        await Promise.all(
          queryKeys.banners.all.map((queryKey) =>
            queryClient.invalidateQueries({ queryKey }),
          ),
        );
      } else {
        toast.error("Failed to update banner status", {
          description: response?.message || "Please try again.",
        });
      }
    },
    onError: (error) => {
      toast.error("Error while updating banner status", {
        description: getErrorMessage(
          error,
          "Something went wrong. Please try again.",
        ),
      });
    },
  });

  return {
    isLoading: isPending,
    toggleBannerStatus: mutateAsync,
  };
}
