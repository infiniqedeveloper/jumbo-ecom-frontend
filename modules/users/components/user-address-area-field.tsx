"use client";

import CustomSelect from "@/components/common/custom-select";
import InputWrapper from "@/components/common/input-wrapper";
import { Input } from "@/components/ui/input";
import type { PostalLocation } from "@/types/postal";

interface IProps {
  areas: PostalLocation[];
  isLoading: boolean;
  pincode: string;
  value: string;
  error?: string;
  onChange: (area: string) => void;
}

const inputClassName =
  "h-7 min-h-7 px-2 text-xs sm:h-8 sm:min-h-8 sm:px-3 sm:text-sm";

export default function UserAddressAreaField({
  areas,
  isLoading,
  pincode,
  value,
  error,
  onChange,
}: IProps) {
  const canLookup = /^\d{6}$/.test(pincode);
  const options = areas
    .map((area) => area.Name?.trim() ?? "")
    .filter(Boolean)
    .filter((name, index, names) => names.indexOf(name) === index)
    .map((name) => ({ label: name, value: name }));

  if (canLookup && options.length > 1) {
    return (
      <InputWrapper label="Area *" error={error}>
        <CustomSelect
          size="sm"
          overlayLayer="dialog"
          options={options}
          value={value || null}
          onValueChange={(next) => onChange(next ?? "")}
          placeholder="e.g., Navrangpura"
        />
      </InputWrapper>
    );
  }

  const singleArea = options.length === 1 ? options[0].value : "";
  const shownValue = value || singleArea;

  return (
    <InputWrapper
      label="Area"
      error={error}
      helperText={
        canLookup && !isLoading && options.length === 0
          ? "No areas found for this pincode. Enter the city and state below."
          : undefined
      }
    >
      <Input
        size="sm"
        maxLength={100}
        readOnly={canLookup && (isLoading || Boolean(singleArea))}
        value={isLoading ? "" : shownValue}
        placeholder="e.g., Navrangpura"
        className={
          canLookup && (isLoading || singleArea)
            ? `${inputClassName} cursor-default`
            : inputClassName
        }
        onChange={(event) => onChange(event.target.value)}
      />
    </InputWrapper>
  );
}
