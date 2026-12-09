"use client";

import { forwardRef, type ChangeEvent, type ComponentProps } from "react";

import { Input } from "@/components/ui/input";
import { formatIndianVehicleNumber } from "@/lib/vehicle-number";

interface IProps extends Omit<ComponentProps<typeof Input>, "type"> {
  placeholder?: string;
}

const VehicleNumberInput = forwardRef<HTMLInputElement, IProps>(
  (
    {
      value,
      onChange,
      placeholder = "e.g., GJ-05-AB-0099",
      autoCapitalize = "characters",
      spellCheck = false,
      readOnly,
      ...props
    },
    ref,
  ) => {
    const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
      const input = event.currentTarget;
      const caret = input.selectionStart ?? input.value.length;
      const formattedCaret = formatIndianVehicleNumber(
        input.value.slice(0, caret),
      ).length;
      const formatted = formatIndianVehicleNumber(input.value);

      input.value = formatted;
      onChange?.(event);

      requestAnimationFrame(() => {
        input.setSelectionRange(formattedCaret, formattedCaret);
      });
    };

    return (
      <Input
        {...props}
        ref={ref}
        value={
          value === undefined
            ? undefined
            : formatIndianVehicleNumber(value == null ? "" : String(value))
        }
        placeholder={placeholder}
        autoCapitalize={autoCapitalize}
        spellCheck={spellCheck}
        readOnly={readOnly}
        onChange={readOnly ? onChange : handleChange}
      />
    );
  },
);

VehicleNumberInput.displayName = "VehicleNumberInput";

export default VehicleNumberInput;
