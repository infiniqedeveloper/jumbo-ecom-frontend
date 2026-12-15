import * as yup from "yup";

import { getBannerImageFileError } from "@/modules/banners/helpers/banner-image-file";

export const bannerSchema = yup.object({
  name: yup.string().trim().required("Banner name is required."),
  image: yup
    .mixed<File>()
    .nullable()
    .defined()
    .test("banner-image", function validateBannerImage(file) {
      if (file instanceof File) {
        const message = getBannerImageFileError(file);

        if (!message) return true;

        return this.createError({ message });
      }

      if (this.parent.hasExistingImage) return true;

      return this.createError({ message: "Banner image is required." });
    }),
  hasExistingImage: yup.boolean().defined(),
  sortOrder: yup
    .string()
    .trim()
    .defined()
    .test(
      "banner-order",
      "Order must be a whole number from 0.",
      (value) => !value || /^\d+$/.test(value),
    ),
});

export interface BannerFormValues {
  name: string;
  image: File | null;
  hasExistingImage: boolean;
  sortOrder: string;
}
