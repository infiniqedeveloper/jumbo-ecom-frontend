"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { getErrorMessage } from "@/lib/error";
import { queryKeys } from "@/lib/query-keys";
import { setDefaultUserAddress } from "@/services/user-addresses";

export function useSetDefaultUserAddress() {
  const queryClient = useQueryClient();
  const { mutateAsync, isPending } = useMutation({
    mutationFn: ({
      userId,
      addressId,
    }: {
      userId: string;
      addressId: string;
    }) => setDefaultUserAddress(userId, addressId),
    onSuccess: async (response) => {
      if (response?.status) {
        toast.success("Default address updated", {
          description: "This address is now the default.",
        });
        await Promise.all(
          queryKeys.userAddresses.all.map((queryKey) =>
            queryClient.invalidateQueries({ queryKey }),
          ),
        );
      } else {
        toast.error("Failed to set default address", {
          description: response?.message || "Please try again.",
        });
      }
    },
    onError: (error) => {
      toast.error("Failed to set default address", {
        description: getErrorMessage(
          error,
          "Something went wrong. Please try again.",
        ),
      });
    },
  });

  return {
    isLoading: isPending,
    setDefaultUserAddress: mutateAsync,
  };
}
