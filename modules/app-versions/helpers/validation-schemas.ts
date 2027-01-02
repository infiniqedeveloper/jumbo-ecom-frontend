import * as yup from "yup";

import { getStoreUrlHostError } from "@/modules/app-versions/helpers/store-url";
import { APP_VERSION_PATTERN } from "@/modules/app-versions/helpers/version";
import type { AppVersionPlatform } from "@/types/app-versions";

const BUILD_NUMBER_MAX = 2147483647;

export function createAppVersionSchema(platform: AppVersionPlatform) {
  return yup.object({
    version: yup
      .string()
      .trim()
      .required("Version is required.")
      .matches(
        APP_VERSION_PATTERN,
        "Version must be x.y.z with no leading zeros, for example 1.0.1.",
      ),
    buildNumber: yup
      .string()
      .trim()
      .defined()
      .test(
        "build-number",
        "Build number must be a whole number from 1 to 2147483647.",
        (value) => {
          if (!value) return true;
          if (!/^[1-9]\d*$/.test(value)) return false;

          const parsed = Number(value);
          return parsed >= 1 && parsed <= BUILD_NUMBER_MAX;
        },
      ),
    updateType: yup
      .string()
      .oneOf(["normal", "force"], "Update type is required.")
      .required("Update type is required."),
    storeUrl: yup
      .string()
      .trim()
      .required("Store URL is required.")
      .max(2048, "Store URL must be 2048 characters or fewer.")
      .test("store-url", function validateStoreUrl(value) {
        if (!value) return true;

        const message = getStoreUrlHostError(value, platform);

        if (!message) return true;

        return this.createError({ message });
      }),
  });
}

export interface AppVersionFormValues {
  version: string;
  buildNumber: string;
  updateType: "normal" | "force";
  storeUrl: string;
}
