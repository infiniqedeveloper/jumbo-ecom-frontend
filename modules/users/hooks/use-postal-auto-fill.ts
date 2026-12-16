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

const PINCODE_PATTERN = /^\d{6}$/;

export function usePostalAutoFill({ pincode, setValue, getValues }: IProps) {
  const { areas, isLoading } = usePostalAreas(pincode);
  const initialPincode = useRef(pincode);
  const lastPincode = useRef(pincode);

  useEffect(() => {
    if (lastPincode.current === pincode) return;

    lastPincode.current = pincode;
    setValue("city", "");
    setValue("state", "");
    setValue("country", "India");
  }, [pincode, setValue]);

  useEffect(() => {
    if (pincode === initialPincode.current) return;
    if (!PINCODE_PATTERN.test(pincode) || isLoading || areas.length === 0) {
      return;
    }

    applyPostalLocation(getValues, setValue, areas[0]);
  }, [areas, getValues, isLoading, pincode, setValue]);

  return { isLoading };
}
