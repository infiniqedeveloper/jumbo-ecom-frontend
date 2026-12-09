"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { getErrorMessage } from "@/lib/error";
import { queryKeys } from "@/lib/query-keys";
import { updateCategoryStatus } from "@/services/categories";

export const CATEGORY_STATUS_MUTATION_KEY = [
  "categories",
  "toggle-status",
] as const;

export function useToggleCategoryStatus() {
  const queryClient = useQueryClient();
  const { mutateAsync, isPending } = useMutation({
    mutationKey: CATEGORY_STATUS_MUTATION_KEY,
    mutationFn: updateCategoryStatus,
    onSuccess: async (response) => {
      if (response?.status) {
        await Promise.all(
          queryKeys.categories.all.map((queryKey) =>
            queryClient.invalidateQueries({ queryKey }),
          ),
        );
      } else {
        toast.error("Failed to update category status", {
          description: response?.message || "Please try again.",
        });
      }
    },
    onError: (error) => {
      toast.error("Error while updating category status", {
        description: getErrorMessage(
          error,
          "Something went wrong. Please try again.",
        ),
      });
    },
  });

  return {
    isLoading: isPending,
    toggleCategoryStatus: mutateAsync,
  };
}
