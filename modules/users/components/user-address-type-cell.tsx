import { ADDRESS_TYPE_ICONS } from "@/modules/users/helpers/address-type-options";
import { getAddressTypeLabel } from "@/modules/users/helpers/address-type-label";
import type { UserAddressType } from "@/types/user-addresses";

interface IProps {
  addressType: UserAddressType;
}

export default function UserAddressTypeCell({ addressType }: IProps) {
  const Icon = ADDRESS_TYPE_ICONS[addressType];

  return (
    <span className="inline-flex min-w-0 items-center gap-1.5 text-sm text-foreground">
      <Icon className="size-3.5 shrink-0 text-muted-foreground" aria-hidden />
      <span className="truncate">{getAddressTypeLabel(addressType)}</span>
    </span>
  );
}
