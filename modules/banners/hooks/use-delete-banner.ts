"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { getErrorMessage } from "@/lib/error";
import { queryKeys } from "@/lib/query-keys";
import { deleteBanner } from "@/services/banners";

export function useDeleteBanner(onSuccess?: () => void) {
  const queryClient = useQueryClient();
  const { mutateAsync, isPending } = useMutation({
    mutationFn: deleteBanner,
    onSuccess: async (response) => {
      if (response?.status) {
        toast.success("Banner deleted", {
          description: "Banner has been removed.",
        });
        onSuccess?.();
        await Promise.all(
          queryKeys.banners.all.map((queryKey) =>
            queryClient.invalidateQueries({ queryKey }),
          ),
        );
      } else {
        toast.error("Failed to delete banner", {
          description: response?.message || "Please try again.",
        });
      }
    },
    onError: (error) => {
      toast.error("Failed to delete banner", {
        description: getErrorMessage(
          error,
          "Something went wrong. Please try again.",
        ),
      });
    },
  });

  return {
    isLoading: isPending,
    deleteBanner: mutateAsync,
  };
}
