import * as yup from "yup";

export const productFilterConfigSchema = yup.object({
  scopeType: yup
    .mixed<"category" | "brand">()
    .oneOf(["category", "brand"])
    .required("Choose category or brand."),
  categoryId: yup.string().when("scopeType", {
    is: "category",
    then: (schema) => schema.required("Category is required."),
    otherwise: (schema) => schema.optional(),
  }),
  brandId: yup.string().when("scopeType", {
    is: "brand",
    then: (schema) => schema.required("Brand is required."),
    otherwise: (schema) => schema.optional(),
  }),
  items: yup
    .array()
    .of(
      yup.object({
        attributeName: yup.string().trim().required(),
        isActive: yup.boolean().required(),
      }),
    )
    .min(1, "Select at least one variation attribute.")
    .required("Select at least one variation attribute."),
});

export interface ProductFilterConfigFormValues {
  scopeType: "category" | "brand";
  categoryId: string;
  brandId: string;
  items: {
    attributeName: string;
    isActive: boolean;
  }[];
}
