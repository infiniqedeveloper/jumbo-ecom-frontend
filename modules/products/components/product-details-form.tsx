"use client";

import { useEffect } from "react";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm, type Resolver } from "react-hook-form";

import { PRODUCT_STEP_FORM_ID } from "@/modules/products/components/product-form-tabs";
import ProductDetailsFields from "@/modules/products/components/product-details-fields";
import {
  hasProductDetailsChanged,
  toSavedProductDetails,
  type SavedProductDetails,
} from "@/modules/products/helpers/product-step-changes";
import type { ProductSaveProgress } from "@/modules/products/helpers/save-product";
import {
  productDetailsSchema,
  type ProductDetailsFormValues,
} from "@/modules/products/helpers/validation-schemas";
import { useSaveProduct } from "@/modules/products/hooks/use-save-product";
import type { ProductImage } from "@/types/products";

interface IProps {
  productId?: string;
  progress: ProductSaveProgress | null;
  values: ProductDetailsFormValues;
  existingImages: ProductImage[];
  removedImageIds: string[];
  savedDetails: SavedProductDetails | null;
  onSavingChange: (isSaving: boolean) => void;
  onRememberProduct: (progress: ProductSaveProgress) => void;
  onRemoveExisting: (imageId: string) => void;
  onSaved: (next: {
    values: ProductDetailsFormValues;
    images: ProductImage[];
    savedDetails: SavedProductDetails;
  }) => void;
}

export default function ProductDetailsForm({
  productId,
  progress,
  values,
  existingImages,
  removedImageIds,
  savedDetails,
  onSavingChange,
  onRememberProduct,
  onRemoveExisting,
  onSaved,
}: IProps) {
  const { isLoading, saveProduct: saveProductRequest } = useSaveProduct();
  const {
    register,
    control,
    getValues,
    setValue,
    handleSubmit,
    formState: { errors },
  } = useForm<ProductDetailsFormValues>({
    resolver: yupResolver(productDetailsSchema) as unknown as Resolver<ProductDetailsFormValues>,
    defaultValues: values,
  });

  useEffect(() => {
    onSavingChange(isLoading);

    return () => onSavingChange(false);
  }, [isLoading, onSavingChange]);

  const onSubmit = async (nextValues: ProductDetailsFormValues) => {
    const productExists = Boolean(progress?.id || productId);

    if (
      productExists &&
      !hasProductDetailsChanged({
        values: nextValues,
        imageIds: existingImages.map((image) => image.id),
        removedImageIds,
        saved: savedDetails,
      })
    ) {
      onSaved({
        values: getValues(),
        images: existingImages,
        savedDetails:
          savedDetails ??
          toSavedProductDetails(
            nextValues,
            existingImages.map((image) => image.id),
          ),
      });
      return;
    }

    await saveProductRequest({
      values: nextValues,
      progress,
      removedImageIds,
      onProgress: onRememberProduct,
    });

    onSaved({
      values: { ...nextValues, productImages: [] },
      images: existingImages.filter(
        (image) => !removedImageIds.includes(image.id),
      ),
      savedDetails: toSavedProductDetails(
        nextValues,
        existingImages
          .filter((image) => !removedImageIds.includes(image.id))
          .map((image) => image.id),
      ),
    });
  };

  return (
    <form
      id={PRODUCT_STEP_FORM_ID}
      noValidate
      className="min-h-0 flex-1 overflow-y-auto"
      onSubmit={(event) => {
        event.preventDefault();
        void handleSubmit(onSubmit)(event);
      }}
    >
      <ProductDetailsFields
        register={register}
        control={control}
        errors={errors}
        getValues={getValues}
        setValue={setValue}
        existingImages={existingImages}
        onRemoveExisting={onRemoveExisting}
        disabled={isLoading}
      />
    </form>
  );
}
