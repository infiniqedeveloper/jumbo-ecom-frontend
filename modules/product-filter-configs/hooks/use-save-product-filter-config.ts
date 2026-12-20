"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { getErrorMessage } from "@/lib/error";
import { queryKeys } from "@/lib/query-keys";
import { saveProductFilterConfig } from "@/modules/product-filter-configs/helpers/save-product-filter-config";

export function useSaveProductFilterConfig(onSuccess?: () => void) {
  const queryClient = useQueryClient();
  const { mutateAsync, isPending } = useMutation({
    mutationFn: saveProductFilterConfig,
    onSuccess: () => {
      toast.success("Filter configuration saved", {
        description: "Product listing filters have been updated.",
      });
      onSuccess?.();
      void Promise.all([
        ...queryKeys.productFilterConfigs.all.map((queryKey) =>
          queryClient.invalidateQueries({ queryKey }),
        ),
        queryClient.invalidateQueries({ queryKey: queryKeys.products.all[0] }),
      ]);
    },
    onError: (error) => {
      toast.error("Could not save filter configuration", {
        description: getErrorMessage(
          error,
          "Something went wrong. Please try again.",
        ),
      });
    },
  });

  return {
    isLoading: isPending,
    saveProductFilterConfig: mutateAsync,
  };
}
