"use client";

import CommonSheet from "@/components/common/common-sheet";
import { formatUserUpdatedAt } from "@/modules/users/helpers/format-user-date";
import { getUserAddressTitle } from "@/modules/users/helpers/address-title";
import type { UserAddress } from "@/types/user-addresses";

import UserAddressAreaDetail from "./user-address-area-detail";
import UserAddressDefaultCell from "./user-address-default-cell";
import UserAddressDetailField from "./user-address-detail-field";
import UserAddressTypeCell from "./user-address-type-cell";

interface IProps {
  address: UserAddress;
  isSettingDefault: boolean;
  onSetDefault: () => void;
  setOpen: (open: boolean) => void;
}

export default function UserAddressDetailSheet({
  address,
  isSettingDefault,
  onSetDefault,
  setOpen,
}: IProps) {
  const title = getUserAddressTitle(address);

  return (
    <CommonSheet
      open
      setOpen={setOpen}
      title={title}
      className="data-[side=right]:w-full data-[side=right]:max-w-none data-[side=right]:sm:max-w-[420px]"
      header={
        <div className="min-w-0">
          <div className="flex min-w-0 flex-wrap items-center gap-2">
            <p className="min-w-0 truncate text-lg font-semibold text-foreground">
              {title}
            </p>
            <UserAddressDefaultCell
              isDefault={address.isDefault}
              isSettingDefault={isSettingDefault}
              onSetDefault={onSetDefault}
            />
          </div>
          <p className="mt-0.5 text-sm text-muted-foreground">Address details</p>
        </div>
      }
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <UserAddressDetailField
          label="Name"
          value={address.addressName}
          emptyLabel="No name"
        />
        <div className="min-w-0">
          <p className="text-[11px] font-medium tracking-wide text-muted-foreground uppercase">
            Type
          </p>
          <div className="mt-1">
            <UserAddressTypeCell addressType={address.addressType} />
          </div>
        </div>
        <div className="sm:col-span-2">
          <UserAddressDetailField
            label="Address"
            value={address.address}
            emptyLabel="No address"
          />
        </div>
        <UserAddressDetailField
          label="Pincode"
          value={address.pincode}
          emptyLabel="No pincode"
        />
        <UserAddressAreaDetail pincode={address.pincode} />
        <UserAddressDetailField
          label="City"
          value={address.city}
          emptyLabel="No city"
        />
        <UserAddressDetailField
          label="State"
          value={address.state}
          emptyLabel="No state"
        />
        <UserAddressDetailField
          label="Country"
          value={address.country}
          emptyLabel="No country"
        />
        <UserAddressDetailField
          label="Receiver"
          value={address.receiverName}
          emptyLabel="No receiver"
        />
        <UserAddressDetailField
          label="Contact"
          value={address.receiverContact}
          emptyLabel="No contact"
        />
        <div className="sm:col-span-2">
          <UserAddressDetailField
            label="GST number"
            value={address.gstNumber}
            emptyLabel="No GST number"
          />
        </div>
        <UserAddressDetailField
          label="Updated"
          value={formatUserUpdatedAt(address.updatedAt)}
          emptyLabel="No date"
        />
      </div>
    </CommonSheet>
  );
}
