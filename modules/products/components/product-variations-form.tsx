"use client";

import { useEffect, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useWatch } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm, type Resolver } from "react-hook-form";
import { toast } from "sonner";

import { getErrorMessage } from "@/lib/error";
import { queryKeys } from "@/lib/query-keys";
import { PRODUCT_STEP_FORM_ID } from "@/modules/products/components/product-form-tabs";
import ProductVariationsFields from "@/modules/products/components/product-variations-fields";
import { saveProductVariations } from "@/modules/products/helpers/save-product-variations";
import {
  hasProductAttributesChanged,
  type SavedProductAttributes,
} from "@/modules/products/helpers/product-step-changes";
import {
  productVariationsSchema,
  type ProductAttributeFormValues,
  type ProductVariationsFormValues,
} from "@/modules/products/helpers/validation-schemas";
import type { ProductVariant } from "@/types/products";

interface IProps {
  productId?: string;
  values: ProductAttributeFormValues[];
  variants: ProductVariant[];
  savedAttributes: SavedProductAttributes[] | null;
  onSavingChange: (isSaving: boolean) => void;
  onSaved: (
    attributes: ProductAttributeFormValues[],
    variants: ProductVariant[],
  ) => void;
}

export default function ProductVariationsForm({
  productId,
  values,
  variants,
  savedAttributes,
  onSavingChange,
  onSaved,
}: IProps) {
  const queryClient = useQueryClient();
  const [isSaving, setIsSaving] = useState(false);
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

  const refreshVariantQueries = async () => {
    if (!productId) return;

    await Promise.all([
      queryClient.invalidateQueries({
        queryKey: queryKeys.products.form(productId),
      }),
      queryClient.invalidateQueries({
        queryKey: queryKeys.products.detail(productId),
      }),
    ]);
  };

  const onSubmit = async (nextValues: ProductVariationsFormValues) => {
    if (!productId) return;

    const saved = nextValues.attributes.map((attribute) => ({
      ...attribute,
      values: attribute.values.map((item) => ({ ...item, isNew: false })),
    }));

    const shouldPersist =
      hasProductAttributesChanged(saved, savedAttributes) ||
      variants.length === 0;

    if (!shouldPersist) {
      setValue("attributes", saved);
      onSaved(saved, variants);
      return;
    }

    setIsSaving(true);

    try {
      const result = await saveProductVariations({
        productId,
        attributes: saved,
      });

      setValue("attributes", saved);
      await refreshVariantQueries();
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
        control={control}
        register={register}
        setValue={setValue}
        errors={errors}
        disabled={isSaving}
      />
    </form>
  );
}
