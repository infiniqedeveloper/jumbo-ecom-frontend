import * as yup from "yup";

import { contactNoSchema, optionalTrimmedString } from "@/lib/yup";

import { GSTIN_PATTERN, formatGstin } from "./gstin";
import { getProfileImageFileError } from "./profile-image-file";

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
  gstNo: optionalTrimmedString
    .transform((value) =>
      typeof value === "string" ? formatGstin(value) : value,
    )
    .test("gstin", "Enter a valid 15-character GST number.", (value) => {
      if (!value) return true;

      return GSTIN_PATTERN.test(value);
    })
    .defined(),
  gstBusinessName: optionalTrimmedString.defined(),
  gstRegisteredAddress: optionalTrimmedString.defined(),
  profileImage: yup
    .mixed<File>()
    .nullable()
    .defined()
    .test("profile-image", function validateProfileImage(file) {
      if (!(file instanceof File)) return true;

      const message = getProfileImageFileError(file);

      if (!message) return true;

      return this.createError({ message });
    }),
  profileImageUrl: optionalTrimmedString.defined(),
  profileImageRemoved: yup.boolean().defined(),
});

export interface UserFormValues {
  name: string;
  contactNo: string;
  email: string;
  roleId: string;
  gstNo: string;
  gstBusinessName: string;
  gstRegisteredAddress: string;
  profileImage: File | null;
  profileImageUrl: string;
  profileImageRemoved: boolean;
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
  city: string;
  state: string;
  country: string;
  gstNumber: string;
  isDefault: boolean;
}
