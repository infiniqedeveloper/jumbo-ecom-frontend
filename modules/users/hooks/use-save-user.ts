"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { getErrorMessage } from "@/lib/error";
import {
  toCreateUserPayload,
  toUpdateUserPayload,
} from "@/modules/users/helpers/user-payload";
import type { UserFormValues } from "@/modules/users/helpers/validation-schemas";
import { createUser, updateUser } from "@/services/users";

interface SaveUserInput {
  userId?: string;
  values: UserFormValues;
}

async function saveUser({ userId, values }: SaveUserInput) {
  if (!userId) {
    const created = await createUser(toCreateUserPayload(values));

    if (!created.status) {
      throw new Error(created.message || "Failed to create the user.");
    }

    return created;
  }

  const updated = await updateUser(userId, toUpdateUserPayload(values));

  if (!updated.status) {
    throw new Error(updated.message || "Failed to update the user.");
  }

  return updated;
}

export function useSaveUser(onSuccess?: () => void) {
  const queryClient = useQueryClient();
  const { mutateAsync, isPending } = useMutation({
    mutationFn: saveUser,
    onSuccess: () => {
      toast.success("User saved", {
        description: "User details have been saved.",
      });
      onSuccess?.();
      void queryClient.invalidateQueries({ queryKey: ["users"] });
    },
    onError: (error) => {
      toast.error("Could not save user", {
        description: getErrorMessage(
          error,
          "Something went wrong. Please try again.",
        ),
      });
    },
  });

  return {
    isLoading: isPending,
    saveUser: mutateAsync,
  };
}
