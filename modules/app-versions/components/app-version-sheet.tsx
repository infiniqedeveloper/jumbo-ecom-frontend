"use client";

import { useMemo } from "react";
import { yupResolver } from "@hookform/resolvers/yup";
import { Controller, useForm, useWatch, type Resolver } from "react-hook-form";

import CheckboxInput from "@/components/common/checkbox-input";
import CustomSelect from "@/components/common/custom-select";
import DateTimePickerInput from "@/components/common/date-time-picker-input";
import FormSheet from "@/components/common/form-sheet";
import InputWrapper from "@/components/common/input-wrapper";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useModal } from "@/hooks/use-modal";
import { toAppVersionFormValues } from "@/modules/app-versions/helpers/app-version-payload";
import { isValidStoreUrl } from "@/modules/app-versions/helpers/store-url";
import {
  appVersionSchema,
  type AppVersionFormValues,
} from "@/modules/app-versions/helpers/validation-schemas";
import { useMatchingAppVersions } from "@/modules/app-versions/hooks/use-matching-app-versions";
import { useSaveAppVersion } from "@/modules/app-versions/hooks/use-save-app-version";
import type { AppPlatform } from "@/types/app-platform-configs";
import type { AppVersion } from "@/types/app-versions";

import ConfirmForceUpdateDialog from "./confirm-force-update-dialog";

interface IProps {
  platform: AppPlatform;
  setOpen: (open: boolean) => void;
  release?: AppVersion | null;
  minSupportedVersion?: string | null;
  storeUrl?: string | null;
  onPreview: (values: AppVersionFormValues) => void;
}

const UPDATE_TYPE_OPTIONS = [
  { label: "None", value: "NONE" },
  { label: "Optional", value: "OPTIONAL" },
  { label: "Force", value: "FORCE" },
];

export default function AppVersionSheet({
  platform,
  setOpen,
  release,
  minSupportedVersion,
  storeUrl,
  onPreview,
}: IProps) {
  const isEditing = Boolean(release?.id);
  const title = isEditing ? "Edit Release" : "Add Release";
  const { isLoading, saveAppVersion } = useSaveAppVersion(() => setOpen(false));
  const defaultValues = useMemo(
    () => toAppVersionFormValues(release),
    [release],
  );
  const {
    register,
    control,
    handleSubmit,
    getValues,
    setError,
    formState: { errors },
  } = useForm<AppVersionFormValues>({
    resolver: yupResolver(appVersionSchema) as unknown as Resolver<AppVersionFormValues>,
    defaultValues,
    context: {
      minSupportedVersion,
      existingVersions: [],
      currentVersion: release?.version,
    },
  });
  const version = useWatch({ control, name: "version" });
  const { versions } = useMatchingAppVersions(platform, version ?? "", true);
  const { modal, openModal, setOpen: setForceOpen, isOpen } = useModal<
    "force",
    AppVersionFormValues
  >();

  const saveValues = (values: AppVersionFormValues) =>
    saveAppVersion({
      platform,
      appVersionId: release?.id,
      values,
    });

  const onSubmit = (values: AppVersionFormValues) => {
    const duplicate =
      versions.includes(values.version.trim()) &&
      values.version.trim() !== release?.version;

    if (duplicate) {
      setError("version", {
        message: "This version already exists for the selected platform.",
      });
      return;
    }

    if (values.activateOnSave && !isValidStoreUrl(platform, storeUrl)) {
      setError("activateOnSave", {
        message:
          "Save a valid HTTPS store URL for this platform before activating a release.",
      });
      return;
    }

    const enablingForce =
      values.updateType === "FORCE" &&
      (values.activateOnSave || release?.status === "ACTIVE") &&
      release?.updateType !== "FORCE";

    if (enablingForce || (values.activateOnSave && values.updateType === "FORCE")) {
      openModal("force", values);
      return;
    }

    return saveValues(values);
  };

  return (
    <>
      <FormSheet
        open
        setOpen={setOpen}
        title={title}
        submitLabel="Save Release"
        isLoading={isLoading}
        className="data-[side=right]:w-full data-[side=right]:max-w-none data-[side=right]:sm:max-w-[480px]"
        onSubmit={handleSubmit(onSubmit)}
      >
        <div className="flex flex-col gap-4">
          <InputWrapper label="Version *" error={errors.version?.message}>
            <Input size="sm" placeholder="e.g., 1.2.0" {...register("version")} />
          </InputWrapper>
          <InputWrapper
            label="Build number"
            error={errors.buildNumber?.message}
          >
            <Input
              size="sm"
              inputMode="numeric"
              placeholder="e.g., 12"
              {...register("buildNumber")}
            />
          </InputWrapper>
          <InputWrapper
            label="Update type *"
            error={errors.updateType?.message}
          >
            <Controller
              name="updateType"
              control={control}
              render={({ field }) => (
                <CustomSelect
                  options={UPDATE_TYPE_OPTIONS}
                  value={field.value}
                  onValueChange={(value) =>
                    field.onChange(value ?? "OPTIONAL")
                  }
                  placeholder="e.g., Optional"
                  isSearchable={false}
                  size="sm"
                />
              )}
            />
          </InputWrapper>
          <InputWrapper label="Title *" error={errors.title?.message}>
            <Input
              size="sm"
              placeholder="e.g., New Update Available"
              {...register("title")}
            />
          </InputWrapper>
          <InputWrapper label="Message *" error={errors.message?.message}>
            <Textarea
              size="sm"
              placeholder="e.g., A new version of Jumbo Ecom is ready."
              {...register("message")}
            />
          </InputWrapper>
          <InputWrapper label="Badge label" error={errors.badgeLabel?.message}>
            <Input
              size="sm"
              placeholder="e.g., NEW VERSION"
              {...register("badgeLabel")}
            />
          </InputWrapper>
          <InputWrapper
            label="Primary button label"
            error={errors.primaryButtonLabel?.message}
          >
            <Input
              size="sm"
              placeholder="e.g., Update Now"
              {...register("primaryButtonLabel")}
            />
          </InputWrapper>
          <InputWrapper
            label="Secondary button label"
            error={errors.secondaryButtonLabel?.message}
          >
            <Input
              size="sm"
              placeholder="e.g., Remind Me Later"
              {...register("secondaryButtonLabel")}
            />
          </InputWrapper>
          <InputWrapper
            label="Release notes"
            error={errors.releaseNotes?.message}
          >
            <Textarea
              size="sm"
              placeholder="e.g., Faster checkout and bug fixes."
              {...register("releaseNotes")}
            />
          </InputWrapper>
          <InputWrapper
            label="Released at (IST)"
            error={errors.releasedAt?.message}
          >
            <Controller
              name="releasedAt"
              control={control}
              render={({ field }) => (
                <DateTimePickerInput
                  value={field.value}
                  onValueChange={field.onChange}
                  placeholder="e.g., 29/12/2026 03:30 PM"
                />
              )}
            />
          </InputWrapper>
          <Controller
            name="activateOnSave"
            control={control}
            render={({ field }) => (
              <CheckboxInput
                label="Activate on save"
                checked={field.value}
                onCheckedChange={field.onChange}
              />
            )}
          />
          <button
            type="button"
            className="cursor-pointer text-left text-sm font-medium text-brand-primary"
            onClick={() => onPreview(getValues())}
          >
            Preview update prompt
          </button>
        </div>
      </FormSheet>
      {isOpen("force") && modal.data ? (
        <ConfirmForceUpdateDialog
          version={modal.data.version}
          setOpen={setForceOpen}
          isLoading={isLoading}
          onConfirm={() => {
            void saveValues(modal.data as AppVersionFormValues).finally(() =>
              setForceOpen(false),
            );
          }}
        />
      ) : null}
    </>
  );
}
