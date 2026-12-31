"use client";

import type {
  FieldErrors,
  UseFormRegister,
  UseFormSetValue,
} from "react-hook-form";

import InputWrapper from "@/components/common/input-wrapper";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

import { sanitizeGstinInput } from "../helpers/gstin";
import type { UserFormValues } from "../helpers/validation-schemas";

interface IProps {
  register: UseFormRegister<UserFormValues>;
  setValue: UseFormSetValue<UserFormValues>;
  errors: FieldErrors<UserFormValues>;
  isVerifying: boolean;
  isVerified: boolean;
  onGstNoChange: (gstNo: string) => void;
  onVerify: () => void;
}

const FIELD_CLASS_NAME =
  "h-7 min-h-7 px-2 text-xs sm:h-8 sm:min-h-8 sm:px-3 sm:text-sm";

export default function UserGstFields({
  register,
  setValue,
  errors,
  isVerifying,
  isVerified,
  onGstNoChange,
  onVerify,
}: IProps) {
  const gstNoError = errors.gstNo?.message;
  const gstHelperText = gstNoError
    ? gstNoError
    : isVerified
      ? "GST number verified"
      : "Verify a GST number to fill the business details.";
  const gstHelperTone = gstNoError
    ? "error"
    : isVerified
      ? "success"
      : "muted";

  return (
    <>
      <InputWrapper
        label="GST Number"
        helperText={gstHelperText}
        helperTone={gstHelperTone}
      >
        <div className="flex items-start gap-2">
          <Input
            size="sm"
            maxLength={15}
            autoCapitalize="characters"
            placeholder="e.g., 24AMWPR2708L1ZF"
            className={FIELD_CLASS_NAME}
            {...register("gstNo", {
              onChange: (event) => {
                const next = sanitizeGstinInput(event.target.value);
                event.target.value = next;
                setValue("gstNo", next);
                onGstNoChange(next);
              },
            })}
          />
          <Button
            type="button"
            size="sm"
            isLoading={isVerifying}
            disabled={isVerifying}
            className="h-7 w-auto shrink-0 cursor-pointer rounded-lg px-2.5 text-xs sm:h-8 sm:px-3 sm:text-sm"
            onClick={onVerify}
          >
            Verify
          </Button>
        </div>
      </InputWrapper>

      <InputWrapper
        label="GST Business Name"
        error={errors.gstBusinessName?.message}
      >
        <Input
          size="sm"
          readOnly
          placeholder="e.g., SHANI DHUPIAN"
          className={cn(FIELD_CLASS_NAME, "bg-muted")}
          {...register("gstBusinessName")}
        />
      </InputWrapper>

      <InputWrapper
        label="GST Registered Address"
        error={errors.gstRegisteredAddress?.message}
      >
        <Textarea
          size="sm"
          readOnly
          placeholder="e.g., 195, Sita Nagar Society, Surat, Gujarat, 395010"
          className="min-h-14 resize-y bg-muted px-2 py-1 text-xs sm:min-h-16 sm:px-3 sm:py-1.5 sm:text-sm"
          {...register("gstRegisteredAddress")}
        />
      </InputWrapper>
    </>
  );
}
