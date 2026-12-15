"use client";

import { useState } from "react";
import { yupResolver } from "@hookform/resolvers/yup";
import { Controller, useForm, type Resolver } from "react-hook-form";

import CheckboxInput from "@/components/common/checkbox-input";
import CustomSelect from "@/components/common/custom-select";
import FormSheet from "@/components/common/form-sheet";
import InputWrapper from "@/components/common/input-wrapper";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ADDRESS_TYPE_OPTIONS } from "@/modules/users/helpers/address-type-options";
import { applyPostalLocation } from "@/modules/users/helpers/apply-postal-location";
import { usePostalAutoFill } from "@/modules/users/hooks/use-postal-auto-fill";
import { useSaveUserAddress } from "@/modules/users/hooks/use-save-user-address";
import type { UserAddress, UserAddressType } from "@/types/user-addresses";

import {
  userAddressSchema,
  type UserAddressFormValues,
} from "../helpers/validation-schemas";
import UserAddressAreaField from "./user-address-area-field";
import UserAddressTypeOption from "./user-address-type-option";

interface IProps {
  setOpen: (open: boolean) => void;
  address?: UserAddress | null;
  userName: string;
  isFirstAddress: boolean;
}

export default function UserAddressSheet({
  setOpen,
  address,
  userName,
  isFirstAddress,
}: IProps) {
  const isEditing = Boolean(address?.id);
  const title = isEditing ? "Edit Address" : "Add Address";
  const { isLoading, saveUserAddress } = useSaveUserAddress(() => setOpen(false));
  const [pincode, setPincode] = useState(address?.pincode ?? "");
  const [addressType, setAddressType] = useState<UserAddressType>(
    address?.addressType ?? "HOME",
  );
  const {
    register,
    control,
    handleSubmit,
    setValue,
    setError,
    getValues,
    formState: { errors },
  } = useForm<UserAddressFormValues>({
    resolver: yupResolver(
      userAddressSchema,
    ) as unknown as Resolver<UserAddressFormValues>,
    defaultValues: {
      addressName: address?.addressName ?? "",
      addressType: address?.addressType ?? "HOME",
      receiverName: address?.receiverName ?? "",
      receiverContact: address?.receiverContact ?? "",
      address: address?.address ?? "",
      pincode: address?.pincode ?? "",
      area: "",
      city: address?.city ?? "",
      state: address?.state ?? "",
      country: address?.country ?? "India",
      gstNumber: address?.gstNumber ?? "",
      isDefault: address?.isDefault ?? isFirstAddress,
    },
  });
  const { areas, isLoading: isLookingUp } = usePostalAutoFill({
    pincode,
    setValue,
    getValues,
  });

  const handleAreaChange = (nextArea: string, onChange: (value: string) => void) => {
    onChange(nextArea);
    const location = areas.find((item) => item.Name?.trim() === nextArea);

    if (!location) return;

    applyPostalLocation(getValues, setValue, location);
  };

  const onSubmit = (values: UserAddressFormValues) => {
    if (areas.length > 1 && !values.area.trim()) {
      setError("area", { type: "manual", message: "Select an area." });
      return;
    }

    return saveUserAddress({ addressId: address?.id, values });
  };

  return (
    <FormSheet
      open
      setOpen={setOpen}
      title={title}
      submitLabel="Save Address"
      isLoading={isLoading || isLookingUp}
      className="data-[side=right]:w-full data-[side=right]:max-w-none data-[side=right]:sm:max-w-[420px]"
      onSubmit={handleSubmit(onSubmit)}
      header={
        <div className="min-w-0">
          <p className="truncate text-lg font-semibold text-foreground">
            {title}
          </p>
          <p className="mt-0.5 truncate text-sm text-muted-foreground">
            {isEditing ? address?.addressName || userName : userName}
          </p>
        </div>
      }
    >
      <div className="flex flex-col gap-5">
      <InputWrapper label="Address type *" error={errors.addressType?.message}>
        <Controller
          name="addressType"
          control={control}
          render={({ field }) => (
            <CustomSelect
              size="sm"
              overlayLayer="dialog"
              options={ADDRESS_TYPE_OPTIONS}
              renderOption={(option) => <UserAddressTypeOption option={option} />}
              value={field.value}
              onValueChange={(value) => {
                const next = (value ?? "HOME") as UserAddressType;
                field.onChange(next);
                setAddressType(next);
              }}
              placeholder="e.g., Home"
            />
          )}
        />
      </InputWrapper>

      <InputWrapper
        label={addressType === "OTHER" ? "Address name *" : "Address name"}
        error={errors.addressName?.message}
      >
        <Input
          size="sm"
          maxLength={100}
          placeholder="e.g., Warehouse"
          className="h-7 min-h-7 px-2 text-xs sm:h-8 sm:min-h-8 sm:px-3 sm:text-sm"
          {...register("addressName")}
        />
      </InputWrapper>

      <InputWrapper label="Receiver name *" error={errors.receiverName?.message}>
        <Input
          size="sm"
          maxLength={255}
          placeholder="e.g., Rajan Mehta"
          className="h-7 min-h-7 px-2 text-xs sm:h-8 sm:min-h-8 sm:px-3 sm:text-sm"
          {...register("receiverName")}
        />
      </InputWrapper>

      <InputWrapper
        label="Receiver contact *"
        error={errors.receiverContact?.message}
      >
        <Input
          size="sm"
          inputMode="numeric"
          maxLength={10}
          placeholder="e.g., 9876543210"
          className="h-7 min-h-7 px-2 text-xs sm:h-8 sm:min-h-8 sm:px-3 sm:text-sm"
          {...register("receiverContact")}
        />
      </InputWrapper>

      <InputWrapper label="Address *" error={errors.address?.message}>
        <Textarea
          size="sm"
          placeholder="e.g., 12, Shanti Nagar, Near City Mall"
          className="min-h-14 resize-y px-2 py-1 text-xs sm:min-h-16 sm:px-3 sm:py-1.5 sm:text-sm"
          {...register("address")}
        />
      </InputWrapper>

      <InputWrapper label="Pincode *" error={errors.pincode?.message}>
        <Input
          size="sm"
          inputMode="numeric"
          maxLength={6}
          placeholder="e.g., 380009"
          className="h-7 min-h-7 px-2 text-xs sm:h-8 sm:min-h-8 sm:px-3 sm:text-sm"
          {...register("pincode", {
            onChange: (event) => {
              setPincode(event.target.value);
            },
          })}
        />
      </InputWrapper>

      <Controller
        name="area"
        control={control}
        render={({ field }) => (
          <UserAddressAreaField
            areas={areas}
            isLoading={isLookingUp}
            pincode={pincode}
            value={field.value}
            error={errors.area?.message}
            onChange={(nextArea) => handleAreaChange(nextArea, field.onChange)}
          />
        )}
      />

      <InputWrapper label="City *" error={errors.city?.message}>
        <Input
          size="sm"
          maxLength={100}
          placeholder="e.g., Ahmedabad"
          className="h-7 min-h-7 px-2 text-xs sm:h-8 sm:min-h-8 sm:px-3 sm:text-sm"
          {...register("city")}
        />
      </InputWrapper>

      <InputWrapper label="State *" error={errors.state?.message}>
        <Input
          size="sm"
          maxLength={100}
          placeholder="e.g., Gujarat"
          className="h-7 min-h-7 px-2 text-xs sm:h-8 sm:min-h-8 sm:px-3 sm:text-sm"
          {...register("state")}
        />
      </InputWrapper>

      <InputWrapper label="Country *" error={errors.country?.message}>
        <Input
          size="sm"
          maxLength={100}
          placeholder="e.g., India"
          className="h-7 min-h-7 px-2 text-xs sm:h-8 sm:min-h-8 sm:px-3 sm:text-sm"
          {...register("country")}
        />
      </InputWrapper>

      <InputWrapper label="GST number" error={errors.gstNumber?.message}>
        <Input
          size="sm"
          placeholder="e.g., 24AAAAA0000A1Z5"
          className="h-7 min-h-7 px-2 text-xs sm:h-8 sm:min-h-8 sm:px-3 sm:text-sm"
          {...register("gstNumber")}
        />
      </InputWrapper>

      <Controller
        name="isDefault"
        control={control}
        render={({ field }) => (
          <CheckboxInput
            label="Set as default address"
            checked={field.value}
            onCheckedChange={field.onChange}
          />
        )}
      />
      </div>
    </FormSheet>
  );
}
