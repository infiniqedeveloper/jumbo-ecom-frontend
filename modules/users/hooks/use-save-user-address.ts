"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { getErrorMessage } from "@/lib/error";
import { toUserAddressPayload } from "@/modules/users/helpers/address-payload";
import type { UserAddressFormValues } from "@/modules/users/helpers/validation-schemas";
import {
  createUserAddress,
  setDefaultUserAddress,
  updateUserAddress,
} from "@/services/user-addresses";

interface SaveUserAddressInput {
  userId: string;
  addressId?: string;
  values: UserAddressFormValues;
}

async function saveUserAddress({
  userId,
  addressId,
  values,
}: SaveUserAddressInput) {
  const payload = toUserAddressPayload(values);
  const saved = addressId
    ? await updateUserAddress(userId, addressId, payload)
    : await createUserAddress(userId, payload);

  if (!saved.status) {
    throw new Error(saved.message || "Failed to save the address.");
  }

  if (values.isDefault && !saved.data.isDefault) {
    const nextDefault = await setDefaultUserAddress(userId, saved.data.id);

    if (!nextDefault.status) {
      throw new Error(nextDefault.message || "Failed to set the default address.");
    }
  }

  return saved;
}

export function useSaveUserAddress(onSuccess?: () => void) {
  const queryClient = useQueryClient();
  const { mutateAsync, isPending } = useMutation({
    mutationFn: saveUserAddress,
    onSuccess: () => {
      toast.success("Address saved", {
        description: "Address details have been saved.",
      });
      onSuccess?.();
      void queryClient.invalidateQueries({ queryKey: ["user-addresses"] });
    },
    onError: (error) => {
      toast.error("Could not save address", {
        description: getErrorMessage(
          error,
          "Something went wrong. Please try again.",
        ),
      });
    },
  });

  return {
    isLoading: isPending,
    saveUserAddress: mutateAsync,
  };
}
