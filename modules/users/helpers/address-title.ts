import { getAddressTypeLabel } from "@/modules/users/helpers/address-type-label";
import type { UserAddress } from "@/types/user-addresses";

export function getUserAddressTitle(address: UserAddress) {
  const name = address.addressName.trim();

  return name || getAddressTypeLabel(address.addressType);
}
