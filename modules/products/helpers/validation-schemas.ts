import * as yup from "yup";

import { getProductImageFileError } from "@/modules/products/helpers/product-image-file";

const attributeValueSchema = yup.object({
  value: yup
    .string()
    .trim()
    .required("Value is required.")
    .max(100, "Value must be 100 characters or fewer."),
  adjustmentAmount: yup
    .number()
    .typeError("Enter a price.")
    .min(0, "Price cannot be negative.")
    .required("Price is required."),
  isNew: yup.boolean().defined(),
  adjustmentType: yup.string().oneOf(["extra", "lower"]).optional(),
});

const attributeSchema = yup.object({
  name: yup
    .string()
    .trim()
    .required("Attribute name is required.")
    .max(100, "Attribute name must be 100 characters or fewer."),
  values: yup
    .array()
    .of(attributeValueSchema)
    .min(1, "Add at least one value.")
    .required("Add at least one value."),
});

export const productDetailsSchema = yup.object({
  name: yup
    .string()
    .trim()
    .required("Name is required.")
    .max(255, "Name must be 255 characters or fewer."),
  categoryId: yup.string().trim().required("Category is required."),
  customerBuyUnitId: yup
    .string()
    .trim()
    .required("Customer buy unit is required."),
  adSellUnitId: yup.string().trim().required("AD sell unit is required."),
  productImages: yup
    .array()
    .of(
      yup
        .mixed<File>()
        .required()
        .test("product-image", (file, context) => {
          const message = getProductImageFileError(
            file instanceof File ? file : null,
          );

          if (!message) return true;

          return context.createError({ message });
        }),
    )
    .defined(),
  specHighlights: yup
    .array()
    .of(
      yup.object({
        id: yup.string().optional(),
        label: yup
          .string()
          .trim()
          .required("Label is required.")
          .max(100, "Label must be 100 characters or fewer."),
        value: yup
          .string()
          .trim()
          .required("Value is required.")
          .max(255, "Value must be 255 characters or fewer."),
      }),
    )
    .defined(),
});

export const productVariationsSchema = yup.object({
  attributes: yup
    .array()
    .of(attributeSchema)
    .min(1, "Add at least one attribute.")
    .required("Add at least one attribute."),
});

export const productConversionSchema = yup.object({});

export interface ProductSpecHighlightFormValues {
  id?: string;
  label: string;
  value: string;
}

export interface ProductAttributeValueFormValues {
  value: string;
  adjustmentAmount: number;
  isNew: boolean;
  adjustmentType?: "extra" | "lower";
}

export interface ProductAttributeFormValues {
  name: string;
  values: ProductAttributeValueFormValues[];
}

export interface ProductDetailsFormValues {
  name: string;
  categoryId: string;
  customerBuyUnitId: string;
  adSellUnitId: string;
  productImages: File[];
  specHighlights: ProductSpecHighlightFormValues[];
}

export interface ProductVariationsFormValues {
  attributes: ProductAttributeFormValues[];
}

export interface ProductConversionFormValues {
  [key: string]: never;
}
