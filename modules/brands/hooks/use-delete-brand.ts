"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { getErrorMessage } from "@/lib/error";
import { queryKeys } from "@/lib/query-keys";
import { deleteBrand } from "@/services/brands";

export function useDeleteBrand(onSuccess?: () => void) {
  const queryClient = useQueryClient();
  const { mutateAsync, isPending } = useMutation({
    mutationFn: deleteBrand,
    onSuccess: async (response) => {
      if (response?.status) {
        toast.success("Brand deleted", {
          description: "Brand has been removed.",
        });
        onSuccess?.();
        await Promise.all(
          queryKeys.brands.all.map((queryKey) =>
            queryClient.invalidateQueries({ queryKey }),
          ),
        );
      } else {
        toast.error("Failed to delete brand", {
          description: response?.message || "Please try again.",
        });
      }
    },
    onError: (error) => {
      toast.error("Failed to delete brand", {
        description: getErrorMessage(
          error,
          "Something went wrong. Please try again.",
        ),
      });
    },
  });

  return {
    isLoading: isPending,
    deleteBrand: mutateAsync,
  };
}
