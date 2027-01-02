"use client";

import { useEffect, useMemo, useRef } from "react";
import { yupResolver } from "@hookform/resolvers/yup";
import { Controller, useForm, type Resolver } from "react-hook-form";

import CustomSelect from "@/components/common/custom-select";
import FormSheet from "@/components/common/form-sheet";
import InputWrapper from "@/components/common/input-wrapper";
import { Input } from "@/components/ui/input";
import { getErrorMessage } from "@/lib/error";
import { isDuplicateAppVersionError } from "@/modules/app-versions/helpers/app-version-payload";
import {
  createAppVersionSchema,
  type AppVersionFormValues,
} from "@/modules/app-versions/helpers/validation-schemas";
import {
  bumpAppVersion,
  sanitizeAppVersionInput,
  type AppVersionBump,
} from "@/modules/app-versions/helpers/version";
import { useLatestAppVersion } from "@/modules/app-versions/hooks/use-latest-app-version";
import { useSaveAppVersion } from "@/modules/app-versions/hooks/use-save-app-version";
import type { AppVersion, AppVersionPlatform } from "@/types/app-versions";

const UPDATE_TYPE_OPTIONS = [
  { label: "Normal", value: "normal" },
  { label: "Force", value: "force" },
];

interface IProps {
  setOpen: (open: boolean) => void;
  platform: AppVersionPlatform;
  appVersion?: AppVersion | null;
  bump?: AppVersionBump | null;
}

export default function AppVersionSheet({
  setOpen,
  platform,
  appVersion,
  bump,
}: IProps) {
  const isEditing = Boolean(appVersion?.id);
  const title = isEditing ? "Edit Release" : "Add Release";
  const schema = useMemo(() => createAppVersionSchema(platform), [platform]);
  const { isLoading, saveAppVersion } = useSaveAppVersion(() => setOpen(false));
  const { latestAppVersion, isLoading: isLatestLoading } = useLatestAppVersion(
    platform,
    !isEditing,
  );
  const hasPrefilledStoreUrl = useRef(false);
  const selectedBump = bump ?? "patch";
  const {
    register,
    control,
    handleSubmit,
    setError,
    setValue,
    clearErrors,
    formState: { errors },
  } = useForm<AppVersionFormValues>({
    resolver: yupResolver(schema) as unknown as Resolver<AppVersionFormValues>,
    defaultValues: {
      version: appVersion?.version ?? "",
      buildNumber:
        typeof appVersion?.buildNumber === "number"
          ? String(appVersion.buildNumber)
          : "",
      updateType: appVersion?.updateType ?? "normal",
      storeUrl: appVersion?.storeUrl ?? "",
    },
  });

  useEffect(() => {
    if (isEditing || isLatestLoading || hasPrefilledStoreUrl.current) return;

    hasPrefilledStoreUrl.current = true;
    setValue("storeUrl", latestAppVersion?.storeUrl?.trim() ?? "");
  }, [isEditing, isLatestLoading, latestAppVersion?.storeUrl, setValue]);

  useEffect(() => {
    if (isEditing || isLatestLoading) return;

    setValue("version", bumpAppVersion(latestAppVersion?.version, selectedBump));
    clearErrors("version");
  }, [
    clearErrors,
    isEditing,
    isLatestLoading,
    latestAppVersion?.version,
    selectedBump,
    setValue,
  ]);

  const onSubmit = async (values: AppVersionFormValues) => {
    try {
      await saveAppVersion({
        appVersionId: appVersion?.id,
        platform,
        values,
      });
    } catch (error) {
      if (isDuplicateAppVersionError(error)) {
        setError("version", {
          type: "server",
          message: getErrorMessage(
            error,
            "This app version already exists for the platform.",
          ),
        });
      }
    }
  };

  const storePlaceholder =
    platform === "android"
      ? "e.g., https://play.google.com/store/apps/details?id=com.jumbo.ecom"
      : "e.g., https://apps.apple.com/in/app/jumbo-ecom/id1234567890";

  return (
    <FormSheet
      open
      setOpen={setOpen}
      title={title}
      submitLabel="Save Release"
      isLoading={isLoading}
      className="data-[side=right]:w-full data-[side=right]:max-w-none data-[side=right]:sm:max-w-[420px]"
      onSubmit={handleSubmit(onSubmit)}
      header={
        <div className="min-w-0">
          <p className="truncate text-lg font-semibold text-foreground">
            {title}
          </p>
          <p className="mt-0.5 truncate text-sm text-muted-foreground">
            {platform === "android" ? "Android" : "iOS"}
            {appVersion ? ` · ${appVersion.version}` : ""}
          </p>
        </div>
      }
    >
      <div className="flex flex-col gap-5">
        <InputWrapper label="Version *" error={errors.version?.message}>
          <Input
            size="sm"
            inputMode="decimal"
            placeholder="e.g., 1.0.1"
            className="h-7 min-h-7 px-2 text-xs sm:h-8 sm:min-h-8 sm:px-3 sm:text-sm"
            {...register("version", {
              onChange: (event) => {
                const next = sanitizeAppVersionInput(event.target.value);
                event.target.value = next;
                setValue("version", next);
                clearErrors("version");
              },
            })}
          />
        </InputWrapper>

        <InputWrapper
          label="Build Number"
          helperText="Optional. Informational only."
          error={errors.buildNumber?.message}
        >
          <Input
            size="sm"
            type="number"
            min={1}
            max={2147483647}
            step={1}
            inputMode="numeric"
            placeholder="e.g., 12"
            className="h-7 min-h-7 px-2 text-xs sm:h-8 sm:min-h-8 sm:px-3 sm:text-sm"
            {...register("buildNumber")}
          />
        </InputWrapper>

        <InputWrapper label="Update Type *" error={errors.updateType?.message}>
          <Controller
            name="updateType"
            control={control}
            render={({ field }) => (
              <CustomSelect
                size="sm"
                overlayLayer="dialog"
                isSearchable={false}
                options={UPDATE_TYPE_OPTIONS}
                value={field.value || null}
                onValueChange={(value) =>
                  field.onChange(value === "force" ? "force" : "normal")
                }
                placeholder="e.g., Normal"
              />
            )}
          />
        </InputWrapper>

        <InputWrapper label="Store URL *" error={errors.storeUrl?.message}>
          <Input
            size="sm"
            placeholder={storePlaceholder}
            className="h-7 min-h-7 px-2 text-xs sm:h-8 sm:min-h-8 sm:px-3 sm:text-sm"
            {...register("storeUrl")}
          />
        </InputWrapper>
      </div>
    </FormSheet>
  );
}
