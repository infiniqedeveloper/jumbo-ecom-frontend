"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { getErrorMessage } from "@/lib/error";
import { queryKeys } from "@/lib/query-keys";
import { updateBrandStatus } from "@/services/brands";

export const BRAND_STATUS_MUTATION_KEY = ["brands", "toggle-status"] as const;

export function useToggleBrandStatus() {
  const queryClient = useQueryClient();
  const { mutateAsync, isPending } = useMutation({
    mutationKey: BRAND_STATUS_MUTATION_KEY,
    mutationFn: updateBrandStatus,
    onSuccess: async (response) => {
      if (response?.status) {
        await Promise.all(
          queryKeys.brands.all.map((queryKey) =>
            queryClient.invalidateQueries({ queryKey }),
          ),
        );
      } else {
        toast.error("Failed to update brand status", {
          description: response?.message || "Please try again.",
        });
      }
    },
    onError: (error) => {
      toast.error("Error while updating brand status", {
        description: getErrorMessage(
          error,
          "Something went wrong. Please try again.",
        ),
      });
    },
  });

  return {
    isLoading: isPending,
    toggleBrandStatus: mutateAsync,
  };
}
