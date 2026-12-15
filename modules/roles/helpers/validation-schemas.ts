import * as yup from "yup";

import { optionalTrimmedString } from "@/lib/yup";

export const roleSchema = yup.object({
  name: optionalTrimmedString
    .max(100, "Name must be 100 characters or fewer.")
    .required("Name is required."),
  slug: optionalTrimmedString
    .max(100, "Slug must be 100 characters or fewer.")
    .matches(
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
      "Use a lowercase kebab-case slug.",
    )
    .required("Slug is required."),
});

export interface RoleFormValues {
  name: string;
  slug: string;
}
