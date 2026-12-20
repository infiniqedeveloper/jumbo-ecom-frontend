"use client";

import { useEffect, useState } from "react";
import { useWatch } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm, type Resolver } from "react-hook-form";
import { toast } from "sonner";

import { getErrorMessage } from "@/lib/error";
import { PRODUCT_STEP_FORM_ID } from "@/modules/products/components/product-form-tabs";
import ProductVariationsFields from "@/modules/products/components/product-variations-fields";
import { saveProductVariations } from "@/modules/products/helpers/save-product-variations";
import {
  hasProductAttributesChanged,
  toSavedProductAttributes,
  type SavedProductAttributes,
} from "@/modules/products/helpers/product-step-changes";
import {
  buildLocalProductVariants,
  getActiveVariantImages,
} from "@/modules/products/helpers/variation-attributes";
import {
  productVariationsSchema,
  type ProductAttributeFormValues,
  type ProductVariationsFormValues,
} from "@/modules/products/helpers/validation-schemas";
import type { ProductVariant, ProductVariantImage } from "@/types/products";

interface IProps {
  productId?: string;
  values: ProductAttributeFormValues[];
  variants: ProductVariant[];
  variantImages: ProductVariantImage[];
  savedAttributes: SavedProductAttributes[] | null;
  onSavingChange: (isSaving: boolean) => void;
  onVariantsGenerated: (
    attributes: ProductAttributeFormValues[],
    variants: ProductVariant[],
  ) => void;
  onSaved: (
    attributes: ProductAttributeFormValues[],
    variants: ProductVariant[],
  ) => void;
}

export default function ProductVariationsForm({
  productId,
  values,
  variants,
  variantImages,
  savedAttributes,
  onSavingChange,
  onVariantsGenerated,
  onSaved,
}: IProps) {
  const [isSaving, setIsSaving] = useState(false);
  const [liveVariants, setLiveVariants] = useState<ProductVariant[]>(variants);
  const [generatedAttributes, setGeneratedAttributes] = useState<
    SavedProductAttributes[] | null
  >(variants.length ? toSavedProductAttributes(values) : null);
  const [filesByVariantId, setFilesByVariantId] = useState<
    Record<string, File[]>
  >({});
  const [savedImages, setSavedImages] =
    useState<ProductVariantImage[]>(variantImages);
  const [removedImageIds, setRemovedImageIds] = useState<string[]>([]);
  const {
    register,
    control,
    setValue,
    handleSubmit,
    formState: { errors },
  } = useForm<ProductVariationsFormValues>({
    resolver: yupResolver(
      productVariationsSchema,
    ) as unknown as Resolver<ProductVariationsFormValues>,
    defaultValues: { attributes: values },
  });
  const attributes = useWatch({ control, name: "attributes" });

  useEffect(() => {
    onSavingChange(isSaving);

    return () => onSavingChange(false);
  }, [isSaving, onSavingChange]);

  const generateLocalVariants = (nextValues: ProductVariationsFormValues) => {
    if (!productId) return;

    const nextVariants = buildLocalProductVariants({
      productId,
      attributes: nextValues.attributes,
      existingVariants: variants,
    });
    const liveIds = new Set(nextVariants.map((variant) => variant.id));
    const nextImages = getActiveVariantImages(nextVariants);

    setLiveVariants(nextVariants);
    setSavedImages(nextImages);
    setGeneratedAttributes(toSavedProductAttributes(nextValues.attributes));
    setFilesByVariantId((current) =>
      Object.fromEntries(
        Object.entries(current).filter(([variantId]) => liveIds.has(variantId)),
      ),
    );
    onVariantsGenerated(nextValues.attributes, nextVariants);
  };

  const onSubmit = async (nextValues: ProductVariationsFormValues) => {
    if (!productId) return;

    const saved = nextValues.attributes.map((attribute) => ({
      ...attribute,
      values: attribute.values.map((item) => ({ ...item, isNew: false })),
    }));

    if (
      liveVariants.length === 0 ||
      hasProductAttributesChanged(saved, generatedAttributes)
    ) {
      toast.error("Save variation attributes", {
        description: "Generate the variants before saving this step.",
      });
      return;
    }

    const shouldSaveAttributes =
      hasProductAttributesChanged(saved, savedAttributes) ||
      variants.length === 0;
    const hasImageChanges =
      removedImageIds.length > 0 ||
      Object.values(filesByVariantId).some((files) => files.length > 0);

    if (!shouldSaveAttributes && !hasImageChanges) {
      setValue("attributes", saved);
      onSaved(saved, liveVariants);
      return;
    }

    setIsSaving(true);

    try {
      const result = await saveProductVariations({
        productId,
        attributes: saved,
        localVariants: liveVariants,
        filesByVariantId,
        removedImageIds,
        shouldSaveAttributes,
      });

      setValue("attributes", saved);
      setLiveVariants(result.variants);
      setFilesByVariantId({});
      setRemovedImageIds([]);
      onSaved(saved, result.variants);
    } catch (error) {
      toast.error("Could not save variations", {
        description: getErrorMessage(
          error,
          "Something went wrong. Please try again.",
        ),
      });
    } finally {
      setIsSaving(false);
    }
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
      <ProductVariationsFields
        attributes={attributes ?? []}
        variants={liveVariants}
        filesByVariantId={filesByVariantId}
        savedImages={savedImages}
        control={control}
        register={register}
        errors={errors}
        disabled={isSaving}
        onSaveAttributes={() => {
          void handleSubmit(generateLocalVariants)();
        }}
        onFilesChange={(variantId, files) => {
          setFilesByVariantId((current) => ({
            ...current,
            [variantId]: files,
          }));
        }}
        onRemoveSaved={(imageId) => {
          setSavedImages((current) =>
            current.filter((image) => image.id !== imageId),
          );
          setRemovedImageIds((current) =>
            current.includes(imageId) ? current : [...current, imageId],
          );
        }}
      />
    </form>
  );
}
