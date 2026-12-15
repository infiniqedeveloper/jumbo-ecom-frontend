"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { getErrorMessage } from "@/lib/error";
import { saveBanner } from "@/modules/banners/helpers/save-banner";

export function useSaveBanner(onSuccess?: () => void) {
  const queryClient = useQueryClient();
  const { mutateAsync, isPending } = useMutation({
    mutationFn: saveBanner,
    onSuccess: () => {
      toast.success("Banner saved", {
        description: "Banner details have been saved.",
      });
      onSuccess?.();
      void queryClient.invalidateQueries({ queryKey: ["banners"] });
    },
    onError: (error) => {
      toast.error("Could not save banner", {
        description: getErrorMessage(
          error,
          "Something went wrong. Please try again.",
        ),
      });
      void queryClient.invalidateQueries({ queryKey: ["banners"] });
    },
  });

  return {
    isLoading: isPending,
    saveBanner: mutateAsync,
  };
}
