"use client";

import type { Control, FieldErrors, UseFormRegister } from "react-hook-form";

import ProductVariationAttributes from "@/modules/products/components/product-variation-attributes";
import ProductVariationSummary from "@/modules/products/components/product-variation-summary";
import type { ProductVariationsFormValues } from "@/modules/products/helpers/validation-schemas";

interface IProps {
  attributes: ProductVariationsFormValues["attributes"];
  control: Control<ProductVariationsFormValues>;
  register: UseFormRegister<ProductVariationsFormValues>;
  errors: FieldErrors<ProductVariationsFormValues>;
  disabled?: boolean;
}

export default function ProductVariationsFields({
  attributes,
  control,
  register,
  errors,
  disabled = false,
}: IProps) {
  return (
    <div className="grid items-start gap-3 px-3 py-4 sm:gap-4 sm:px-6 sm:py-5 lg:grid-cols-[minmax(0,1fr)_minmax(220px,280px)]">
      <ProductVariationAttributes
        control={control}
        register={register}
        errors={errors}
        disabled={disabled}
      />
      <ProductVariationSummary attributes={attributes} />
    </div>
  );
}
