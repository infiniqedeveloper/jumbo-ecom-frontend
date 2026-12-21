import * as yup from "yup";

import { getProductImageFileError } from "@/modules/products/helpers/product-image-file";
import { needsProductConversionRate } from "@/modules/products/helpers/product-units";

const attributeValueSchema = yup.object({
  id: yup.string().optional(),
  value: yup
    .string()
    .trim()
    .required("Value is required.")
    .max(100, "Value must be 100 characters or fewer."),
  hintText: yup
    .string()
    .trim()
    .max(255, "Hint text must be 255 characters or fewer.")
    .defined(),
  adjustmentAmount: yup
    .number()
    .typeError("Enter a price.")
    .min(0, "Price cannot be negative.")
    .required("Price is required."),
  isNew: yup.boolean().defined(),
  adjustmentType: yup
    .mixed<"extra" | "lower">()
    .oneOf(["extra", "lower"], "Choose increase or decrease.")
    .required("Choose increase or decrease."),
  imageId: yup.string().nullable().defined(),
  imageUrl: yup.string().defined(),
  imageFile: yup
    .mixed<File>()
    .nullable()
    .defined()
    .test("attribute-value-image", (file, context) => {
      if (!(file instanceof File)) return true;

      const message = getProductImageFileError(file);

      if (!message) return true;

      return context.createError({ message });
    }),
  removeImage: yup.boolean().defined(),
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
  brandId: yup.string().trim().defined(),
  customerBuyUnitId: yup
    .string()
    .trim()
    .required("Customer buy unit is required."),
  adSellUnitId: yup.string().trim().required("AD sell unit is required."),
  conversionRate: yup
    .number()
    .transform((value, originalValue) =>
      originalValue === "" || originalValue === null || Number.isNaN(value)
        ? null
        : value,
    )
    .nullable()
    .defined()
    .when(["customerBuyUnitId", "adSellUnitId"], {
      is: (customerBuyUnitId: string, adSellUnitId: string) =>
        needsProductConversionRate(customerBuyUnitId, adSellUnitId),
      then: (schema) =>
        schema
          .required("Conversion rate is required.")
          .moreThan(0, "Conversion rate must be greater than 0."),
      otherwise: (schema) => schema.nullable(),
    }),
  rate: yup
    .number()
    .transform((value, originalValue) =>
      originalValue === "" || originalValue === null || Number.isNaN(value)
        ? null
        : value,
    )
    .nullable()
    .required("Rate is required.")
    .min(0, "Rate cannot be negative."),
  mrp: yup
    .number()
    .transform((value, originalValue) =>
      originalValue === "" || originalValue === null || Number.isNaN(value)
        ? null
        : value,
    )
    .nullable()
    .defined()
    .min(0, "MRP cannot be negative."),
  shortDescription: yup
    .string()
    .trim()
    .max(500, "Short description must be 500 characters or fewer.")
    .defined(),
  description: yup.string().defined(),
  returnRefundPolicy: yup.string().defined(),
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
  featureHighlights: yup
    .array()
    .of(
      yup
        .object({
          id: yup.string().optional(),
          shortTitle: yup
            .string()
            .trim()
            .required("Short title is required.")
            .max(100, "Short title must be 100 characters or fewer."),
          shortDescription: yup
            .string()
            .trim()
            .required("Short description is required.")
            .max(255, "Short description must be 255 characters or fewer."),
          icon: yup
            .mixed<File>()
            .nullable()
            .defined()
            .test("feature-icon-file", (file, context) => {
              if (!(file instanceof File)) return true;

              const message = getProductImageFileError(file);

              if (!message) return true;

              return context.createError({ message });
            }),
          iconUrl: yup.string().defined(),
        })
        .test("feature-icon-required", function (item) {
          if (item?.icon instanceof File) return true;
          if (item?.id && item.iconUrl?.trim()) return true;

          return this.createError({
            path: `${this.path}.icon`,
            message: "Icon is required.",
          });
        }),
    )
    .defined(),
  removedFeatureHighlightIds: yup.array().of(yup.string().required()).defined(),
});

export const productVariationsSchema = yup.object({
  attributes: yup.array().of(attributeSchema).defined(),
});

export const productConversionSchema = yup.object({});

export interface ProductSpecHighlightFormValues {
  id?: string;
  label: string;
  value: string;
}

export interface ProductFeatureHighlightFormValues {
  id?: string;
  shortTitle: string;
  shortDescription: string;
  icon: File | null;
  iconUrl: string;
}

export interface ProductAttributeValueFormValues {
  id?: string;
  value: string;
  hintText: string;
  adjustmentAmount: number;
  isNew: boolean;
  adjustmentType: "extra" | "lower";
  imageId: string | null;
  imageUrl: string;
  imageFile: File | null;
  removeImage: boolean;
}

export interface ProductAttributeFormValues {
  name: string;
  values: ProductAttributeValueFormValues[];
}

export interface ProductDetailsFormValues {
  name: string;
  categoryId: string;
  brandId: string;
  customerBuyUnitId: string;
  adSellUnitId: string;
  conversionRate: number | null;
  rate: number | null;
  mrp: number | null;
  shortDescription: string;
  description: string;
  returnRefundPolicy: string;
  productImages: File[];
  specHighlights: ProductSpecHighlightFormValues[];
  featureHighlights: ProductFeatureHighlightFormValues[];
  removedFeatureHighlightIds: string[];
}

export interface ProductVariationsFormValues {
  attributes: ProductAttributeFormValues[];
}

export interface ProductConversionFormValues {
  [key: string]: never;
}
