"use client";

import { Controller, type Control, type FieldErrors } from "react-hook-form";
import { ImageIcon } from "lucide-react";

import InputWrapper from "@/components/common/input-wrapper";
import SectionWrapper from "@/components/common/section-wrapper";
import ProductImageField from "@/modules/products/components/product-image-field";
import type { ProductDetailsFormValues } from "@/modules/products/helpers/validation-schemas";
import type { ProductImage } from "@/types/products";

interface IProps {
  control: Control<ProductDetailsFormValues>;
  errors: FieldErrors<ProductDetailsFormValues>;
  existingImages?: ProductImage[];
  onRemoveExisting?: (imageId: string) => void;
  disabled?: boolean;
}

export default function ProductImagesSection({
  control,
  errors,
  existingImages = [],
  onRemoveExisting,
  disabled = false,
}: IProps) {
  const imageError =
    typeof errors.productImages?.message === "string"
      ? errors.productImages.message
      : errors.productImages?.[0]?.message;

  return (
    <SectionWrapper title="Images" icon={ImageIcon}>
      <div className="p-4">
        <InputWrapper label="Product images" error={imageError}>
          <Controller
            name="productImages"
            control={control}
            render={({ field }) => (
              <ProductImageField
                files={field.value}
                onFilesChange={field.onChange}
                existingImages={existingImages}
                onRemoveExisting={onRemoveExisting}
                disabled={disabled}
              />
            )}
          />
        </InputWrapper>
      </div>
    </SectionWrapper>
  );
}
