"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { getErrorMessage } from "@/lib/error";
import { saveCategory } from "@/modules/categories/helpers/save-category";

export function useSaveCategory(onSuccess?: () => void) {
  const queryClient = useQueryClient();
  const { mutateAsync, isPending } = useMutation({
    mutationFn: saveCategory,
    onSuccess: () => {
      toast.success("Category saved", {
        description: "Category details have been saved.",
      });
      onSuccess?.();
      void queryClient.invalidateQueries({ queryKey: ["categories"] });
    },
    onError: (error) => {
      toast.error("Could not save category", {
        description: getErrorMessage(
          error,
          "Something went wrong. Please try again.",
        ),
      });
      void queryClient.invalidateQueries({ queryKey: ["categories"] });
    },
  });

  return {
    isLoading: isPending,
    saveCategory: mutateAsync,
  };
}
