"use client";

import { Button } from "@/components/ui/button";

import UserAddressDefaultBadge from "./user-address-default-badge";

interface IProps {
  isDefault: boolean;
  isSettingDefault: boolean;
  onSetDefault: () => void;
}

export default function UserAddressDefaultCell({
  isDefault,
  isSettingDefault,
  onSetDefault,
}: IProps) {
  if (isDefault) {
    return <UserAddressDefaultBadge />;
  }

  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      className="h-7 cursor-pointer px-2.5"
      disabled={isSettingDefault}
      onClick={onSetDefault}
    >
      Set default
    </Button>
  );
}
