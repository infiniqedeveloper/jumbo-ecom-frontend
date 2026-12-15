import type { SelectOption } from "@/components/common/custom-select";
import { ADDRESS_TYPE_ICONS } from "@/modules/users/helpers/address-type-options";
import type { UserAddressType } from "@/types/user-addresses";

interface IProps {
  option: SelectOption;
}

export default function UserAddressTypeOption({ option }: IProps) {
  const Icon = ADDRESS_TYPE_ICONS[option.value as UserAddressType];

  return (
    <span className="flex min-w-0 items-center gap-2">
      {Icon ? (
        <Icon className="size-3.5 shrink-0 text-muted-foreground" aria-hidden />
      ) : null}
      <span className="truncate">{option.label}</span>
    </span>
  );
}
