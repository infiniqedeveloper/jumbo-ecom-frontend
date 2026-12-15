import * as yup from "yup";

import { contactNoSchema, optionalTrimmedString } from "@/lib/yup";

const pincodeSchema = optionalTrimmedString
  .required("Pincode is required.")
  .matches(/^\d{6}$/, "Enter a valid 6-digit pincode.");

export const userSchema = yup.object({
  name: optionalTrimmedString
    .max(100, "Name must be 100 characters or fewer.")
    .required("Name is required."),
  contactNo: contactNoSchema,
  email: optionalTrimmedString
    .max(100, "Email must be 100 characters or fewer.")
    .test("email", "Enter a valid email address.", (value) => {
      if (!value) return true;

      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    })
    .defined(),
  roleId: optionalTrimmedString.required("Role is required."),
});

export interface UserFormValues {
  name: string;
  contactNo: string;
  email: string;
  roleId: string;
}

export const userAddressSchema = yup.object({
  addressName: optionalTrimmedString.when("addressType", {
    is: "OTHER",
    then: (schema) =>
      schema
        .required("Address name is required.")
        .max(100, "Address name must be 100 characters or fewer."),
    otherwise: (schema) =>
      schema.max(100, "Address name must be 100 characters or fewer."),
  }),
  addressType: yup
    .string()
    .oneOf(["HOME", "WORK", "SITE", "OTHER"])
    .required("Address type is required."),
  receiverName: optionalTrimmedString
    .max(255, "Receiver name must be 255 characters or fewer.")
    .required("Receiver name is required."),
  receiverContact: contactNoSchema,
  address: optionalTrimmedString.required("Address is required."),
  pincode: pincodeSchema,
  area: optionalTrimmedString.defined(),
  city: optionalTrimmedString
    .max(100, "City must be 100 characters or fewer.")
    .required("City is required."),
  state: optionalTrimmedString
    .max(100, "State must be 100 characters or fewer.")
    .required("State is required."),
  country: optionalTrimmedString
    .max(100, "Country must be 100 characters or fewer.")
    .required("Country is required."),
  gstNumber: optionalTrimmedString.defined(),
  isDefault: yup.boolean().defined(),
});

export interface UserAddressFormValues {
  addressName: string;
  addressType: "HOME" | "WORK" | "SITE" | "OTHER";
  receiverName: string;
  receiverContact: string;
  address: string;
  pincode: string;
  area: string;
  city: string;
  state: string;
  country: string;
  gstNumber: string;
  isDefault: boolean;
}
