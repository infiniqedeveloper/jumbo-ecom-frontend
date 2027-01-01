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

function appendFormValue(
  formData: FormData,
  key: string,
  value: string | null | undefined,
) {
  if (value === undefined || value === null) return;

  formData.append(key, value);
}

export function toUserFormData(
  payload: CreateUserRequest | UpdateUserRequest,
  profileImage: File,
): FormData {
  const formData = new FormData();

  formData.append("name", payload.name);
  formData.append("contactNo", payload.contactNo);
  appendFormValue(formData, "email", payload.email);
  appendFormValue(formData, "roleId", payload.roleId);
  appendFormValue(formData, "gstNo", payload.gstNo);
  appendFormValue(formData, "gstBusinessName", payload.gstBusinessName);
  appendFormValue(
    formData,
    "gstRegisteredAddress",
    payload.gstRegisteredAddress,
  );
  formData.append("profileImage", profileImage);

  return formData;
}

export function getSelectedProfileImage(values: UserFormValues): File | null {
  return values.profileImage instanceof File ? values.profileImage : null;
}
