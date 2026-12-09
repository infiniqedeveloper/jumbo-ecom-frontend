import * as yup from "yup";

export const optionalTrimmedString = yup.string().trim();

export const contactNoSchema = optionalTrimmedString
  .required("Contact number is required.")
  .matches(
    /^[6-9][0-9]{9}$/,
    "Enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9.",
  );
