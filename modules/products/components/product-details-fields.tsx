"use client";

import type {
  Control,
  FieldErrors,
  UseFormGetValues,
  UseFormRegister,
  UseFormSetValue,
} from "react-hook-form";

import ProductBasicInfoSection from "@/modules/products/components/product-basic-info-section";
import ProductDescriptionSection from "@/modules/products/components/product-description-section";
import ProductFeatureHighlightsSection from "@/modules/products/components/product-feature-highlights-section";
import ProductImagesSection from "@/modules/products/components/product-images-section";
import ProductSpecificationSection from "@/modules/products/components/product-specification-section";
import ProductUnitsSection from "@/modules/products/components/product-units-section";
import type { ProductDetailsFormValues } from "@/modules/products/helpers/validation-schemas";
import type { ProductImage } from "@/types/products";

interface IProps {
  register: UseFormRegister<ProductDetailsFormValues>;
  control: Control<ProductDetailsFormValues>;
  errors: FieldErrors<ProductDetailsFormValues>;
  getValues: UseFormGetValues<ProductDetailsFormValues>;
  setValue: UseFormSetValue<ProductDetailsFormValues>;
  existingImages?: ProductImage[];
  onRemoveExisting?: (imageId: string) => void;
  disabled?: boolean;
}

export default function ProductDetailsFields({
  register,
  control,
  errors,
  getValues,
  setValue,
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
        <ProductFeatureHighlightsSection
          register={register}
          control={control}
          errors={errors}
          getValues={getValues}
          setValue={setValue}
          disabled={disabled}
        />
        <ProductDescriptionSection
          control={control}
          errors={errors}
          disabled={disabled}
        />
      </div>
      <ProductUnitsSection
        register={register}
        control={control}
        errors={errors}
        disabled={disabled}
      />
    </div>
  );
}
