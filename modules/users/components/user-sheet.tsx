"use client";

import { useState } from "react";
import { yupResolver } from "@hookform/resolvers/yup";
import { Controller, useForm, useWatch, type Resolver } from "react-hook-form";
import { toast } from "sonner";

import CustomSelect from "@/components/common/custom-select";
import FileUpload from "@/components/common/file-upload";
import FormSheet from "@/components/common/form-sheet";
import InputWrapper from "@/components/common/input-wrapper";
import { Input } from "@/components/ui/input";
import { getErrorMessage } from "@/lib/error";
import { useRoles } from "@/modules/users/hooks/use-roles";
import { useSaveUser } from "@/modules/users/hooks/use-save-user";
import { useVerifyGstin } from "@/modules/users/hooks/use-verify-gstin";
import type { User } from "@/types/users";

import {
  formatGstin,
  getGstBusinessName,
  getGstinFailureMessage,
  getInitialVerifiedGstin,
  isValidGstin,
} from "../helpers/gstin";
import {
  PROFILE_IMAGE_ACCEPT,
  PROFILE_IMAGE_MAX_BYTES,
} from "../helpers/profile-image-file";
import {
  userSchema,
  type UserFormValues,
} from "../helpers/validation-schemas";
import UserGstFields from "./user-gst-fields";

interface IProps {
  setOpen: (open: boolean) => void;
  user?: User | null;
}

export default function UserSheet({ setOpen, user }: IProps) {
  const isEditing = Boolean(user?.id);
  const title = isEditing ? "Edit User" : "Add User";
  const { roles, isLoading: isRolesLoading } = useRoles(true);
  const { isLoading, saveUser } = useSaveUser(() => setOpen(false));
  const { isLoading: isVerifying, verifyGstin } = useVerifyGstin();
  const [verifiedGstin, setVerifiedGstin] = useState(() =>
    getInitialVerifiedGstin(user),
  );
  const {
    register,
    control,
    handleSubmit,
    getValues,
    setValue,
    setError,
    clearErrors,
    formState: { errors },
  } = useForm<UserFormValues>({
    resolver: yupResolver(userSchema) as unknown as Resolver<UserFormValues>,
    defaultValues: {
      name: user?.name ?? "",
      contactNo: user?.contactNo ?? "",
      email: user?.email ?? "",
      roleId: user?.roleId ?? "",
      gstNo: formatGstin(user?.gstNo ?? ""),
      gstBusinessName: user?.gstBusinessName ?? "",
      gstRegisteredAddress: user?.gstRegisteredAddress ?? "",
      profileImage: null,
      profileImageUrl: user?.profileImage ?? "",
      profileImageRemoved: false,
    },
  });
  const profileImage = useWatch({ control, name: "profileImage" });
  const profileImageUrl = useWatch({ control, name: "profileImageUrl" });
  const profileImageRemoved = useWatch({
    control,
    name: "profileImageRemoved",
  });
  const profileImageValue =
    profileImage instanceof File
      ? profileImage
      : profileImageRemoved
        ? null
        : profileImageUrl || null;
  const roleOptions = roles
    .filter((role) => role.isActive || role.id === user?.roleId)
    .map((role) => ({
      label: role.name,
      value: role.id,
    }));

  const resetGstDetails = () => {
    setVerifiedGstin("");
    setValue("gstBusinessName", "");
    setValue("gstRegisteredAddress", "");
  };

  const handleGstNoChange = (gstNo: string) => {
    if (gstNo === verifiedGstin) return;

    resetGstDetails();
    clearErrors("gstNo");
  };

  const handleVerifyGstin = async () => {
    const gstFormatted = formatGstin(getValues("gstNo"));
    setValue("gstNo", gstFormatted);

    if (!gstFormatted) {
      setError("gstNo", {
        type: "manual",
        message: "Enter a GST number to verify.",
      });
      return;
    }

    if (!isValidGstin(gstFormatted)) {
      setError("gstNo", {
        type: "manual",
        message: "Enter a valid 15-character GST number.",
      });
      return;
    }

    clearErrors("gstNo");

    try {
      const response = await verifyGstin(gstFormatted);

      if (formatGstin(getValues("gstNo")) !== gstFormatted) {
        return;
      }

      if (!response.flag) {
        if (gstFormatted !== verifiedGstin) {
          resetGstDetails();
        }
        setError("gstNo", {
          type: "manual",
          message: getGstinFailureMessage(response),
        });
        return;
      }

      const gstBusinessName = getGstBusinessName(response.data);
      const gstRegisteredAddress = response.data?.pradr?.adr?.trim() ?? "";

      if (!gstBusinessName || !gstRegisteredAddress) {
        if (gstFormatted !== verifiedGstin) {
          resetGstDetails();
        }
        setError("gstNo", {
          type: "manual",
          message:
            "GST details were incomplete. Business name and registered address are required.",
        });
        return;
      }

      setValue("gstBusinessName", gstBusinessName);
      setValue("gstRegisteredAddress", gstRegisteredAddress);
      setVerifiedGstin(gstFormatted);
    } catch (error) {
      if (gstFormatted !== verifiedGstin) {
        resetGstDetails();
      }
      setError("gstNo", {
        type: "manual",
        message: getErrorMessage(
          error,
          "Could not verify the GST number. Please try again.",
        ),
      });
    }
  };

  const onSubmit = (values: UserFormValues) => {
    const gstNo = formatGstin(values.gstNo);

    if (gstNo && gstNo !== verifiedGstin) {
      setError("gstNo", {
        type: "manual",
        message: "Verify the GST number before saving.",
      });
      toast.error("Could not save user", {
        description: "Verify the GST number before saving.",
      });
      return;
    }

    return saveUser({
      userId: user?.id,
      existingProfileImage: user?.profileImage ?? null,
      values,
    });
  };

  return (
    <FormSheet
      open
      setOpen={setOpen}
      title={title}
      submitLabel="Save User"
      isLoading={isLoading || isVerifying}
      className="data-[side=right]:w-full data-[side=right]:max-w-none data-[side=right]:sm:max-w-[420px]"
      onSubmit={handleSubmit(onSubmit)}
      header={
        <div className="min-w-0">
          <p className="truncate text-lg font-semibold text-foreground">
            {title}
          </p>
          {user ? (
            <p className="mt-0.5 truncate text-sm text-muted-foreground">
              {user.name}
            </p>
          ) : null}
        </div>
      }
    >
      <div className="flex flex-col gap-5">
        <InputWrapper
          error={
            typeof errors.profileImage?.message === "string"
              ? errors.profileImage.message
              : undefined
          }
        >
          <Controller
            name="profileImage"
            control={control}
            render={({ field }) => (
              <FileUpload
                variant="avatar"
                value={profileImageValue}
                accept={PROFILE_IMAGE_ACCEPT}
                formatLabel="PNG, JPG"
                maxSize={PROFILE_IMAGE_MAX_BYTES}
                disabled={isLoading}
                alt={user?.name || "User"}
                onChange={(next) => {
                  if (next instanceof File) {
                    field.onChange(next);
                    setValue("profileImageRemoved", false);
                    clearErrors("profileImage");
                    return;
                  }

                  field.onChange(null);
                  setValue(
                    "profileImageRemoved",
                    Boolean(user?.profileImage?.trim()),
                  );
                  clearErrors("profileImage");
                }}
                onError={(message) => {
                  if (!message) {
                    clearErrors("profileImage");
                    return;
                  }

                  setError("profileImage", {
                    type: "manual",
                    message,
                  });
                }}
                onBlur={field.onBlur}
              />
            )}
          />
        </InputWrapper>

        <InputWrapper label="Name *" error={errors.name?.message}>
          <Input
            size="sm"
            maxLength={100}
            placeholder="e.g., Rajan Mehta"
            className="h-7 min-h-7 px-2 text-xs sm:h-8 sm:min-h-8 sm:px-3 sm:text-sm"
            {...register("name")}
          />
        </InputWrapper>

        <InputWrapper label="Contact *" error={errors.contactNo?.message}>
          <Input
            size="sm"
            inputMode="numeric"
            maxLength={10}
            placeholder="e.g., 9876543210"
            className="h-7 min-h-7 px-2 text-xs sm:h-8 sm:min-h-8 sm:px-3 sm:text-sm"
            {...register("contactNo")}
          />
        </InputWrapper>

        <InputWrapper label="Email" error={errors.email?.message}>
          <Input
            size="sm"
            type="email"
            maxLength={100}
            placeholder="e.g., rajan.mehta@jumbo.com"
            className="h-7 min-h-7 px-2 text-xs sm:h-8 sm:min-h-8 sm:px-3 sm:text-sm"
            {...register("email")}
          />
        </InputWrapper>

        <InputWrapper label="Role *" error={errors.roleId?.message}>
          <Controller
            name="roleId"
            control={control}
            render={({ field }) => (
              <CustomSelect
                size="sm"
                overlayLayer="dialog"
                isSearchable
                disabled={isRolesLoading}
                options={roleOptions}
                value={field.value || null}
                onValueChange={(value) => field.onChange(value ?? "")}
                placeholder="e.g., Store Manager"
              />
            )}
          />
        </InputWrapper>

        <UserGstFields
          register={register}
          setValue={setValue}
          errors={errors}
          isVerifying={isVerifying}
          isVerified={Boolean(verifiedGstin)}
          onGstNoChange={handleGstNoChange}
          onVerify={() => {
            void handleVerifyGstin();
          }}
        />
      </div>
    </FormSheet>
  );
}
