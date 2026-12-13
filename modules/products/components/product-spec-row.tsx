"use client";

import { Trash2 } from "lucide-react";
import type { FieldErrors, UseFormRegister } from "react-hook-form";

import ActionButton from "@/components/common/action-button";
import InputWrapper from "@/components/common/input-wrapper";
import { Input } from "@/components/ui/input";
import type { ProductDetailsFormValues } from "@/modules/products/helpers/validation-schemas";

const FIELD_CLASS_NAME =
  "h-7 min-h-7 px-2 text-xs sm:h-8 sm:min-h-8 sm:px-3 sm:text-sm";

interface IProps {
  index: number;
  register: UseFormRegister<ProductDetailsFormValues>;
  errors: FieldErrors<ProductDetailsFormValues>;
  onRemove: () => void;
  disabled?: boolean;
}

export default function ProductSpecRow({
  index,
  register,
  errors,
  onRemove,
  disabled = false,
}: IProps) {
  const rowErrors = errors.specHighlights?.[index];

  return (
    <div className="flex items-start gap-2">
      <div className="grid min-w-0 flex-1 gap-3 sm:grid-cols-2">
        <InputWrapper label="Label *" error={rowErrors?.label?.message}>
          <Input
            size="sm"
            maxLength={100}
            placeholder="e.g., Diameter"
            disabled={disabled}
            className={FIELD_CLASS_NAME}
            {...register(`specHighlights.${index}.label`)}
          />
        </InputWrapper>
        <InputWrapper label="Value *" error={rowErrors?.value?.message}>
          <Input
            size="sm"
            maxLength={255}
            placeholder="e.g., 12mm"
            disabled={disabled}
            className={FIELD_CLASS_NAME}
            {...register(`specHighlights.${index}.value`)}
          />
        </InputWrapper>
      </div>
      <ActionButton
        icon={Trash2}
        shape="rounded"
        variant="ghost"
        size="sm"
        tooltip="Remove Specification"
        aria-label="Remove Specification"
        disabled={disabled}
        onClick={onRemove}
        className="mt-7 size-7 bg-transparent text-foreground hover:bg-transparent hover:text-destructive"
        iconClassName="size-3.5"
      />
    </div>
  );
}
