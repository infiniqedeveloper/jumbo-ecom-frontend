"use client";

import { useEffect } from "react";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm, type Resolver } from "react-hook-form";

import { PRODUCT_STEP_FORM_ID } from "@/modules/products/components/product-form-tabs";
import ProductDetailsFields from "@/modules/products/components/product-details-fields";
import {
  getActiveProductImages,
  toFeatureHighlightFormValues,
  toProductDetailsFormValues,
  toSpecHighlightFormValues,
} from "@/modules/products/helpers/product-form-values";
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
import { getProduct } from "@/services/products";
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
  }, [isLoading, onSavingChange]);

  const refreshSavedDetails = async (
    id: string,
    nextValues: ProductDetailsFormValues,
  ) => {
    const product = await getProduct(id);

    if (!product.status) {
      const saved = toSavedProductDetails(
        nextValues,
        existingImages.map((image) => image.id),
      );

      onSaved({
        values: { ...nextValues, productImages: [] },
        images: existingImages,
        savedDetails: saved,
      });
      return;
    }

    const specs = toSpecHighlightFormValues(product.data.specHighlights ?? []);
    const features = toFeatureHighlightFormValues(
      product.data.featureHighlights ?? [],
    );
    const images = getActiveProductImages(product.data.images);
    const loaded = toProductDetailsFormValues(product.data);
    const nextFormValues = {
      ...loaded,
      specHighlights: specs,
      featureHighlights: features,
      removedFeatureHighlightIds: [],
      productImages: [] as ProductDetailsFormValues["productImages"],
    };

    setValue("brandId", nextFormValues.brandId);
    setValue("conversionRate", nextFormValues.conversionRate);
    setValue("rate", nextFormValues.rate);
    setValue("mrp", nextFormValues.mrp);
    setValue("shortDescription", nextFormValues.shortDescription);
    setValue("description", nextFormValues.description);
    setValue("returnRefundPolicy", nextFormValues.returnRefundPolicy);
    setValue("specHighlights", specs);
    setValue("featureHighlights", features);
    setValue("removedFeatureHighlightIds", []);
    setValue("productImages", []);
    onSaved({
      values: nextFormValues,
      images,
      savedDetails: toSavedProductDetails(
        nextFormValues,
        images.map((image) => image.id),
      ),
    });
  };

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

    const id = await saveProductRequest({
      values: nextValues,
      progress,
      removedImageIds,
      onProgress: onRememberProduct,
    });

    await refreshSavedDetails(id, nextValues);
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
