"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { getErrorMessage } from "@/lib/error";
import { saveProduct } from "@/modules/products/helpers/save-product";

export function useSaveProduct(onSuccess?: () => void) {
  const queryClient = useQueryClient();
  const { mutateAsync, isPending } = useMutation({
    mutationFn: saveProduct,
    onSuccess: () => {
      onSuccess?.();
      void queryClient.invalidateQueries({ queryKey: ["products"] });
    },
    onError: (error) => {
      toast.error("Could not save product", {
        description: getErrorMessage(
          error,
          "Something went wrong. Please try again.",
        ),
      });
      void queryClient.invalidateQueries({ queryKey: ["products"] });
    },
  });

  return {
    isLoading: isPending,
    saveProduct: mutateAsync,
  };
}
