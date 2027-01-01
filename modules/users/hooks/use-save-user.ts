"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { getErrorMessage } from "@/lib/error";
import {
  getSelectedProfileImage,
  toCreateUserPayload,
  toUpdateUserPayload,
  toUserFormData,
} from "@/modules/users/helpers/user-payload";
import type { UserFormValues } from "@/modules/users/helpers/validation-schemas";
import { createUser, patchUser, updateUser } from "@/services/users";

interface SaveUserInput {
  userId?: string;
  existingProfileImage?: string | null;
  values: UserFormValues;
}

async function saveUser({
  userId,
  existingProfileImage,
  values,
}: SaveUserInput) {
  const profileImage = getSelectedProfileImage(values);

  if (!userId) {
    const payload = toCreateUserPayload(values);
    const created = await createUser(
      profileImage ? toUserFormData(payload, profileImage) : payload,
    );

    if (!created.status) {
      throw new Error(created.message || "Failed to create the user.");
    }

    return created;
  }

  const payload = toUpdateUserPayload(values);
  const updated = await updateUser(
    userId,
    profileImage ? toUserFormData(payload, profileImage) : payload,
  );

  if (!updated.status) {
    throw new Error(updated.message || "Failed to update the user.");
  }

  const shouldRemoveImage =
    Boolean(existingProfileImage) &&
    values.profileImageRemoved &&
    !profileImage;

  if (!shouldRemoveImage) {
    return updated;
  }

  const patched = await patchUser(userId, { profileImage: null });

  if (!patched.status) {
    throw new Error(patched.message || "Failed to remove the profile image.");
  }

  return patched;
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
