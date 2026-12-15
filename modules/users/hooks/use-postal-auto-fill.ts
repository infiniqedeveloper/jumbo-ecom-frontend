"use client";

import { useEffect, useRef } from "react";
import type { UseFormGetValues, UseFormSetValue } from "react-hook-form";

import { applyPostalLocation } from "../helpers/apply-postal-location";
import type { UserAddressFormValues } from "../helpers/validation-schemas";
import { usePostalAreas } from "./use-postal-areas";

interface IProps {
  pincode: string;
  setValue: UseFormSetValue<UserAddressFormValues>;
  getValues: UseFormGetValues<UserAddressFormValues>;
}

export function usePostalAutoFill({ pincode, setValue, getValues }: IProps) {
  const { areas, isLoading } = usePostalAreas(pincode);
  const lastPincode = useRef(pincode);

  useEffect(() => {
    if (lastPincode.current === pincode) return;

    lastPincode.current = pincode;
    setValue("area", "");
    setValue("city", "");
    setValue("state", "");
    setValue("country", "India");
  }, [pincode, setValue]);

  useEffect(() => {
    if (!/^\d{6}$/.test(pincode) || isLoading || areas.length === 0) return;

    const { area, city, state } = getValues();

    if (areas.length === 1) {
      applyPostalLocation(getValues, setValue, areas[0]);
      return;
    }

    const selected = areas.find((item) => item.Name?.trim() === area);

    if (selected) {
      applyPostalLocation(getValues, setValue, selected);
      return;
    }

    const matches = areas.filter(
      (item) => item.District?.trim() === city && item.State?.trim() === state,
    );

    if (matches.length === 1) {
      applyPostalLocation(getValues, setValue, matches[0]);
    }
  }, [areas, getValues, isLoading, pincode, setValue]);

  return { areas, isLoading };
}
