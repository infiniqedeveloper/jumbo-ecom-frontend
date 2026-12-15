"use client";

import { usePostalAreas } from "@/modules/users/hooks/use-postal-areas";

import UserAddressDetailField from "./user-address-detail-field";

interface IProps {
  pincode: string;
}

export default function UserAddressAreaDetail({ pincode }: IProps) {
  const { areas, isLoading } = usePostalAreas(pincode);
  const names = areas
    .map((area) => area.Name?.trim() ?? "")
    .filter(Boolean)
    .filter((name, index, list) => list.indexOf(name) === index);

  return (
    <UserAddressDetailField
      label="Area"
      value={names.length === 1 ? names[0] : ""}
      emptyLabel={isLoading ? "Looking up area" : "No area"}
    />
  );
}
