import * as yup from "yup";

import { getBrandImageFileError } from "@/modules/brands/helpers/brand-image-file";

export const brandSchema = yup.object({
  name: yup
    .string()
    .trim()
    .required("Brand name is required.")
    .max(100, "Brand name must be 100 characters or fewer."),
  description: yup.string().trim().defined(),
  images: yup
    .array()
    .of(
      yup
        .mixed<File>()
        .required()
        .test("brand-image", (file, context) => {
          const message = getBrandImageFileError(
            file instanceof File ? file : null,
          );

          if (!message) return true;

          return context.createError({ message });
        }),
    )
    .defined(),
});

export interface BrandFormValues {
  name: string;
  description: string;
  images: File[];
}
