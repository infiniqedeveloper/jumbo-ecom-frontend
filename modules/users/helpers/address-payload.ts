import type { SaveUserAddressRequest } from "@/types/user-addresses";

import type { UserAddressFormValues } from "./validation-schemas";

export function toUserAddressPayload(
  values: UserAddressFormValues,
): SaveUserAddressRequest {
  const addressName = values.addressName.trim();
  const gstNumber = values.gstNumber.trim();

  return {
    address: values.address.trim(),
    pincode: values.pincode.trim(),
    city: values.city.trim(),
    state: values.state.trim(),
    country: values.country.trim(),
    receiverName: values.receiverName.trim(),
    receiverContact: values.receiverContact.trim(),
    addressType: values.addressType,
    ...(addressName ? { addressName } : {}),
    gstNumber: gstNumber || null,
    isDefault: values.isDefault,
  };
}
