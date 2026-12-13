"use client";

import { useEffect } from "react";
import { useWatch } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm, type Resolver } from "react-hook-form";

import { PRODUCT_STEP_FORM_ID } from "@/modules/products/components/product-form-tabs";
import ProductVariationsFields from "@/modules/products/components/product-variations-fields";
import {
  hasProductAttributesChanged,
  type SavedProductAttributes,
} from "@/modules/products/helpers/product-step-changes";
import {
  productVariationsSchema,
  type ProductAttributeFormValues,
  type ProductVariationsFormValues,
} from "@/modules/products/helpers/validation-schemas";
import { useSaveVariationAttributes } from "@/modules/products/hooks/use-save-variation-attributes";

interface IProps {
  productId?: string;
  values: ProductAttributeFormValues[];
  savedAttributes: SavedProductAttributes[] | null;
  onSavingChange: (isSaving: boolean) => void;
  onSaved: (attributes: ProductAttributeFormValues[]) => void;
}

export default function ProductVariationsForm({
  productId,
  values,
  savedAttributes,
  onSavingChange,
  onSaved,
}: IProps) {
  const { isSavingAttributes, saveVariationAttributes } =
    useSaveVariationAttributes();
  const {
    register,
    control,
    setValue,
    handleSubmit,
    formState: { errors },
  } = useForm<ProductVariationsFormValues>({
    resolver: yupResolver(productVariationsSchema) as unknown as Resolver<ProductVariationsFormValues>,
    defaultValues: { attributes: values },
  });
  const attributes = useWatch({ control, name: "attributes" });

  useEffect(() => {
    onSavingChange(isSavingAttributes);
  }, [isSavingAttributes, onSavingChange]);

  const onSubmit = async (nextValues: ProductVariationsFormValues) => {
    if (
      productId &&
      !hasProductAttributesChanged(nextValues.attributes, savedAttributes)
    ) {
      onSaved(nextValues.attributes);
      return;
    }

    if (!productId) return;

    await saveVariationAttributes({
      productId,
      attributes: nextValues.attributes,
    });

    const saved = nextValues.attributes.map((attribute) => ({
      ...attribute,
      values: attribute.values.map((item) => ({ ...item, isNew: false })),
    }));

    setValue("attributes", saved);
    onSaved(saved);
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
        errors={errors}
        disabled={isSavingAttributes}
      />
    </form>
  );
}
