"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { getErrorMessage } from "@/lib/error";
import { toRolePayload } from "@/modules/roles/helpers/role-payload";
import type { RoleFormValues } from "@/modules/roles/helpers/validation-schemas";
import { createRole, updateRole } from "@/services/roles";

interface SaveRoleInput {
  roleId?: string;
  values: RoleFormValues;
}

async function saveRole({ roleId, values }: SaveRoleInput) {
  const payload = toRolePayload(values);
  const saved = roleId
    ? await updateRole(roleId, payload)
    : await createRole(payload);

  if (!saved.status) {
    throw new Error(saved.message || "Failed to save the role.");
  }

  return saved;
}

export function useSaveRole(onSuccess?: () => void) {
  const queryClient = useQueryClient();
  const { mutateAsync, isPending } = useMutation({
    mutationFn: saveRole,
    onSuccess: () => {
      toast.success("Role saved", {
        description: "Role details have been saved.",
      });
      onSuccess?.();
      void queryClient.invalidateQueries({ queryKey: ["roles"] });
    },
    onError: (error) => {
      toast.error("Could not save role", {
        description: getErrorMessage(
          error,
          "Something went wrong. Please try again.",
        ),
      });
    },
  });

  return {
    isLoading: isPending,
    saveRole: mutateAsync,
  };
}
