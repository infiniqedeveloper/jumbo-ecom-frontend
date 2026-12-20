"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { getErrorMessage } from "@/lib/error";
import { queryKeys } from "@/lib/query-keys";
import { deleteProductFilterConfig } from "@/services/product-filter-configs";

export function useDeleteProductFilterConfig(onSuccess?: () => void) {
  const queryClient = useQueryClient();
  const { mutateAsync, isPending } = useMutation({
    mutationFn: deleteProductFilterConfig,
    onSuccess: async (response) => {
      if (response?.status) {
        toast.success("Filter configuration deleted", {
          description: "The configuration has been removed.",
        });
        onSuccess?.();
        await Promise.all([
          ...queryKeys.productFilterConfigs.all.map((queryKey) =>
            queryClient.invalidateQueries({ queryKey }),
          ),
          queryClient.invalidateQueries({ queryKey: ["products"] }),
        ]);
      } else {
        toast.error("Failed to delete filter configuration", {
          description: response?.message || "Please try again.",
        });
      }
    },
    onError: (error) => {
      toast.error("Failed to delete filter configuration", {
        description: getErrorMessage(
          error,
          "Something went wrong. Please try again.",
        ),
      });
    },
  });

  return {
    isLoading: isPending,
    deleteProductFilterConfig: mutateAsync,
  };
}
