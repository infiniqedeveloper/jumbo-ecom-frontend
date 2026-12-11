import * as yup from "yup";

export const unitSchema = yup.object({
  name: yup
    .string()
    .trim()
    .required("Unit name is required.")
    .max(100, "Unit name must be 100 characters or fewer."),
  shortCode: yup
    .string()
    .trim()
    .lowercase()
    .required("Short code is required.")
    .matches(/^[a-z]{1,6}$/, "Use 1 to 6 lowercase letters."),
});

export interface UnitFormValues {
  name: string;
  shortCode: string;
}
