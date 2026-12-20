"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { getErrorMessage } from "@/lib/error";
import { queryKeys } from "@/lib/query-keys";
import { updateProductFilterConfigStatus } from "@/services/product-filter-configs";

export function useToggleProductFilterConfigStatus() {
  const queryClient = useQueryClient();
  const { mutateAsync, isPending } = useMutation({
    mutationFn: updateProductFilterConfigStatus,
    onSuccess: async (response) => {
      if (response?.status) {
        await Promise.all([
          ...queryKeys.productFilterConfigs.all.map((queryKey) =>
            queryClient.invalidateQueries({ queryKey }),
          ),
          queryClient.invalidateQueries({ queryKey: ["products"] }),
        ]);
      } else {
        toast.error("Failed to update status", {
          description: response?.message || "Please try again.",
        });
      }
    },
    onError: (error) => {
      toast.error("Failed to update status", {
        description: getErrorMessage(
          error,
          "Something went wrong. Please try again.",
        ),
      });
    },
  });

  return {
    isLoading: isPending,
    toggleProductFilterConfigStatus: mutateAsync,
  };
}
