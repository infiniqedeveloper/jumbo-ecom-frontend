import type { UseFormGetValues, UseFormSetValue } from "react-hook-form";

import type { PostalLocation } from "@/types/postal";

import type { UserAddressFormValues } from "./validation-schemas";

export function applyPostalLocation(
  getValues: UseFormGetValues<UserAddressFormValues>,
  setValue: UseFormSetValue<UserAddressFormValues>,
  location: PostalLocation,
) {
  const next = {
    area: location.Name?.trim() ?? "",
    city: location.District?.trim() ?? "",
    state: location.State?.trim() ?? "",
    country: location.Country?.trim() || "India",
  };
  const current = getValues();

  (Object.keys(next) as (keyof typeof next)[]).forEach((key) => {
    if (current[key] === next[key]) return;

    setValue(key, next[key], { shouldValidate: true });
  });
}
