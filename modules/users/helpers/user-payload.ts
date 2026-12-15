import type { CreateUserRequest, UpdateUserRequest } from "@/types/users";

import type { UserFormValues } from "./validation-schemas";

export function toCreateUserPayload(values: UserFormValues): CreateUserRequest {
  const email = values.email.trim();
  const roleId = values.roleId.trim();

  return {
    name: values.name.trim(),
    contactNo: values.contactNo.trim(),
    email: email || null,
    roleId,
  };
}

export function toUpdateUserPayload(values: UserFormValues): UpdateUserRequest {
  return toCreateUserPayload(values);
}
