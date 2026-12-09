"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { getErrorMessage } from "@/lib/error";
import { queryKeys } from "@/lib/query-keys";
import { deleteCategory } from "@/services/categories";

export function useDeleteCategory(onSuccess?: () => void) {
  const queryClient = useQueryClient();
  const { mutateAsync, isPending } = useMutation({
    mutationFn: deleteCategory,
    onSuccess: async (response) => {
      if (response?.status) {
        toast.success("Category deleted", {
          description: "Category has been removed.",
        });
        onSuccess?.();
        await Promise.all(
          queryKeys.categories.all.map((queryKey) =>
            queryClient.invalidateQueries({ queryKey }),
          ),
        );
      } else {
        toast.error("Failed to delete category", {
          description: response?.message || "Please try again.",
        });
      }
    },
    onError: (error) => {
      toast.error("Failed to delete category", {
        description: getErrorMessage(
          error,
          "Something went wrong. Please try again.",
        ),
      });
    },
  });

  return {
    isLoading: isPending,
    deleteCategory: mutateAsync,
  };
}
