import * as yup from "yup";

import { contactNoSchema, optionalTrimmedString } from "@/lib/yup";

export const sendOtpSchema = yup.object({
  contactNo: contactNoSchema,
});

export const verifyOtpSchema = yup.object({
  otp: optionalTrimmedString
    .required("OTP is required")
    .matches(/^[0-9]{6}$/, "OTP must be 6 digits"),
});
