import * as yup from "yup";

import { getCategoryImageFileError } from "@/modules/categories/helpers/category-image-file";

export const categorySchema = yup.object({
  name: yup
    .string()
    .trim()
    .required("Category name is required.")
    .max(100, "Category name must be 100 characters or fewer."),
  description: yup.string().trim().defined(),
  isComingSoon: yup.boolean().defined(),
  images: yup
    .array()
    .of(
      yup
        .mixed<File>()
        .required()
        .test("category-image", (file, context) => {
          const message = getCategoryImageFileError(
            file instanceof File ? file : null,
          );

          if (!message) return true;

          return context.createError({ message });
        }),
    )
    .defined(),
});

export interface CategoryFormValues {
  name: string;
  description: string;
  isComingSoon: boolean;
  images: File[];
}
