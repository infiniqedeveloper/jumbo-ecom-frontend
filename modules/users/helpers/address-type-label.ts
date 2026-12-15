import type { UserAddressType } from "@/types/user-addresses";

const ADDRESS_TYPE_LABELS: Record<UserAddressType, string> = {
  HOME: "Home",
  WORK: "Work",
  SITE: "Site",
  OTHER: "Other",
};

export function getAddressTypeLabel(addressType: UserAddressType) {
  return ADDRESS_TYPE_LABELS[addressType];
}
