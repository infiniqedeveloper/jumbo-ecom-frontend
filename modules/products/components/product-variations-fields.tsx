"use client";

import type { Control, FieldErrors, UseFormRegister } from "react-hook-form";

import ProductVariationAttributes from "@/modules/products/components/product-variation-attributes";
import ProductVariationSummary from "@/modules/products/components/product-variation-summary";
import ProductVariationVariants from "@/modules/products/components/product-variation-variants";
import type { ProductVariationsFormValues } from "@/modules/products/helpers/validation-schemas";
import type { ProductVariant, ProductVariantImage } from "@/types/products";

interface IProps {
  attributes: ProductVariationsFormValues["attributes"];
  variants: ProductVariant[];
  filesByVariantId: Record<string, File[]>;
  savedImages: ProductVariantImage[];
  control: Control<ProductVariationsFormValues>;
  register: UseFormRegister<ProductVariationsFormValues>;
  errors: FieldErrors<ProductVariationsFormValues>;
  disabled?: boolean;
  onSaveAttributes: () => void;
  onFilesChange: (variantId: string, files: File[]) => void;
  onRemoveSaved: (imageId: string) => void;
}

export default function ProductVariationsFields({
  attributes,
  variants,
  filesByVariantId,
  savedImages,
  control,
  register,
  errors,
  disabled = false,
  onSaveAttributes,
  onFilesChange,
  onRemoveSaved,
}: IProps) {
  return (
    <div className="flex min-w-0 flex-col">
      <div className="grid items-start gap-3 px-3 py-4 sm:gap-4 sm:px-6 sm:py-5 lg:grid-cols-[minmax(0,1fr)_minmax(220px,280px)]">
        <ProductVariationAttributes
          control={control}
          register={register}
          errors={errors}
          disabled={disabled}
          onSave={onSaveAttributes}
        />
        <ProductVariationSummary attributes={attributes} />
      </div>
      <ProductVariationVariants
        variants={variants}
        filesByVariantId={filesByVariantId}
        savedImages={savedImages}
        disabled={disabled}
        onFilesChange={onFilesChange}
        onRemoveSaved={onRemoveSaved}
      />
    </div>
  );
}
