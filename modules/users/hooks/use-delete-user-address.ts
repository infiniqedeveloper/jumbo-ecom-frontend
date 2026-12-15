"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { getErrorMessage } from "@/lib/error";
import { queryKeys } from "@/lib/query-keys";
import { deleteUserAddress } from "@/services/user-addresses";

export function useDeleteUserAddress(onSuccess?: () => void) {
  const queryClient = useQueryClient();
  const { mutateAsync, isPending } = useMutation({
    mutationFn: deleteUserAddress,
    onSuccess: async (response) => {
      if (response?.status) {
        toast.success("Address deleted", {
          description: "Address has been removed.",
        });
        onSuccess?.();
        await Promise.all(
          queryKeys.userAddresses.all.map((queryKey) =>
            queryClient.invalidateQueries({ queryKey }),
          ),
        );
      } else {
        toast.error("Failed to delete address", {
          description: response?.message || "Please try again.",
        });
      }
    },
    onError: (error) => {
      toast.error("Failed to delete address", {
        description: getErrorMessage(
          error,
          "Something went wrong. Please try again.",
        ),
      });
    },
  });

  return {
    isLoading: isPending,
    deleteUserAddress: mutateAsync,
  };
}
