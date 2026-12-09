"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { getErrorMessage } from "@/lib/error";
import { saveBrand } from "@/modules/brands/helpers/save-brand";

export function useSaveBrand(onSuccess?: () => void) {
  const queryClient = useQueryClient();
  const { mutateAsync, isPending } = useMutation({
    mutationFn: saveBrand,
    onSuccess: () => {
      toast.success("Brand saved", {
        description: "Brand details have been saved.",
      });
      onSuccess?.();
      void queryClient.invalidateQueries({ queryKey: ["brands"] });
    },
    onError: (error) => {
      toast.error("Could not save brand", {
        description: getErrorMessage(
          error,
          "Something went wrong. Please try again.",
        ),
      });
      void queryClient.invalidateQueries({ queryKey: ["brands"] });
    },
  });

  return {
    isLoading: isPending,
    saveBrand: mutateAsync,
  };
}
