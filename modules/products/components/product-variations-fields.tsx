"use client";

import type {
  Control,
  FieldErrors,
  UseFormRegister,
  UseFormSetValue,
} from "react-hook-form";

import ProductVariationAttributes from "@/modules/products/components/product-variation-attributes";
import ProductVariationSummary from "@/modules/products/components/product-variation-summary";
import type { ProductVariationsFormValues } from "@/modules/products/helpers/validation-schemas";

interface IProps {
  attributes: ProductVariationsFormValues["attributes"];
  control: Control<ProductVariationsFormValues>;
  register: UseFormRegister<ProductVariationsFormValues>;
  setValue: UseFormSetValue<ProductVariationsFormValues>;
  errors: FieldErrors<ProductVariationsFormValues>;
  disabled?: boolean;
}

export default function ProductVariationsFields({
  attributes,
  control,
  register,
  setValue,
  errors,
  disabled = false,
}: IProps) {
  return (
    <div className="grid min-w-0 items-start gap-3 px-3 py-4 sm:gap-4 sm:px-6 sm:py-5 xl:grid-cols-[minmax(0,1fr)_minmax(220px,280px)]">
      <div className="flex min-w-0 flex-col gap-3 sm:gap-4">
        <ProductVariationAttributes
          control={control}
          register={register}
          setValue={setValue}
          errors={errors}
          disabled={disabled}
        />
      </div>
      <div className="min-w-0">
        <ProductVariationSummary attributes={attributes} />
      </div>
    </div>
  );
}
