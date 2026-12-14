"use client";

import { Trash2 } from "lucide-react";
import {
  Controller,
  type Control,
  type FieldErrors,
  type UseFormRegister,
} from "react-hook-form";

import ActionButton from "@/components/common/action-button";
import InputWrapper from "@/components/common/input-wrapper";
import { Input } from "@/components/ui/input";
import ProductFeatureIconField from "@/modules/products/components/product-feature-icon-field";
import type { ProductDetailsFormValues } from "@/modules/products/helpers/validation-schemas";

const FIELD_CLASS_NAME =
  "h-7 min-h-7 px-2 text-xs sm:h-8 sm:min-h-8 sm:px-3 sm:text-sm";

interface IProps {
  index: number;
  control: Control<ProductDetailsFormValues>;
  register: UseFormRegister<ProductDetailsFormValues>;
  errors: FieldErrors<ProductDetailsFormValues>;
  onRemove: () => void;
  disabled?: boolean;
}

export default function ProductFeatureRow({
  index,
  control,
  register,
  errors,
  onRemove,
  disabled = false,
}: IProps) {
  const rowErrors = errors.featureHighlights?.[index];

  return (
    <div className="flex items-start gap-2 rounded-xl border border-border p-3">
      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <Controller
          name={`featureHighlights.${index}.iconUrl`}
          control={control}
          render={({ field: iconUrlField }) => (
            <Controller
              name={`featureHighlights.${index}.icon`}
              control={control}
              render={({ field }) => (
                <Controller
                  name={`featureHighlights.${index}.shortTitle`}
                  control={control}
                  render={({ field: titleField }) => (
                    <InputWrapper
                      label="Icon *"
                      error={rowErrors?.icon?.message}
                    >
                      <ProductFeatureIconField
                        file={field.value}
                        iconUrl={iconUrlField.value}
                        title={titleField.value}
                        disabled={disabled}
                        onFileChange={field.onChange}
                        onRemoveExisting={() => iconUrlField.onChange("")}
                      />
                    </InputWrapper>
                  )}
                />
              )}
            />
          )}
        />
        <div className="grid min-w-0 gap-3 sm:grid-cols-2">
          <InputWrapper
            label="Short Title *"
            error={rowErrors?.shortTitle?.message}
          >
            <Input
              size="sm"
              maxLength={100}
              placeholder="e.g., Strong"
              disabled={disabled}
              className={FIELD_CLASS_NAME}
              {...register(`featureHighlights.${index}.shortTitle`)}
            />
          </InputWrapper>
          <InputWrapper
            label="Short Description *"
            error={rowErrors?.shortDescription?.message}
          >
            <Input
              size="sm"
              maxLength={255}
              placeholder="e.g., Build"
              disabled={disabled}
              className={FIELD_CLASS_NAME}
              {...register(`featureHighlights.${index}.shortDescription`)}
            />
          </InputWrapper>
        </div>
      </div>
      <ActionButton
        icon={Trash2}
        shape="rounded"
        variant="ghost"
        size="sm"
        tooltip="Remove Feature Highlight"
        aria-label="Remove Feature Highlight"
        disabled={disabled}
        onClick={onRemove}
        className="mt-7 size-7 bg-transparent text-foreground hover:bg-transparent hover:text-destructive"
        iconClassName="size-3.5"
      />
    </div>
  );
}
