import type { CreateUserRequest, UpdateUserRequest } from "@/types/users";

import { formatGstin } from "./gstin";
import type { UserFormValues } from "./validation-schemas";

export function toCreateUserPayload(values: UserFormValues): CreateUserRequest {
  const email = values.email.trim();
  const roleId = values.roleId.trim();
  const gstNo = formatGstin(values.gstNo);
  const gstBusinessName = values.gstBusinessName.trim();
  const gstRegisteredAddress = values.gstRegisteredAddress.trim();

  return {
    name: values.name.trim(),
    contactNo: values.contactNo.trim(),
    email: email || null,
    roleId,
    gstNo: gstNo || null,
    gstBusinessName: gstNo ? gstBusinessName || null : null,
    gstRegisteredAddress: gstNo ? gstRegisteredAddress || null : null,
  };
}

export function toUpdateUserPayload(values: UserFormValues): UpdateUserRequest {
  return toCreateUserPayload(values);
}
