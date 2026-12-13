"use client";

import type { Control, FieldErrors, UseFormRegister } from "react-hook-form";

import ProductBasicInfoSection from "@/modules/products/components/product-basic-info-section";
import ProductImagesSection from "@/modules/products/components/product-images-section";
import ProductSpecificationSection from "@/modules/products/components/product-specification-section";
import ProductUnitsSection from "@/modules/products/components/product-units-section";
import type { ProductDetailsFormValues } from "@/modules/products/helpers/validation-schemas";
import type { ProductImage } from "@/types/products";

interface IProps {
  register: UseFormRegister<ProductDetailsFormValues>;
  control: Control<ProductDetailsFormValues>;
  errors: FieldErrors<ProductDetailsFormValues>;
  existingImages?: ProductImage[];
  onRemoveExisting?: (imageId: string) => void;
  disabled?: boolean;
}

export default function ProductDetailsFields({
  register,
  control,
  errors,
  existingImages = [],
  onRemoveExisting,
  disabled = false,
}: IProps) {
  return (
    <div className="grid items-start gap-4 px-4 py-5 lg:grid-cols-[minmax(0,1fr)_420px] sm:px-6">
      <div className="flex min-w-0 flex-col gap-4">
        <ProductBasicInfoSection
          register={register}
          control={control}
          errors={errors}
          disabled={disabled}
        />
        <ProductImagesSection
          control={control}
          errors={errors}
          existingImages={existingImages}
          onRemoveExisting={onRemoveExisting}
          disabled={disabled}
        />
        <ProductSpecificationSection
          register={register}
          control={control}
          errors={errors}
          disabled={disabled}
        />
      </div>
      <ProductUnitsSection
        control={control}
        errors={errors}
        disabled={disabled}
      />
    </div>
  );
}
