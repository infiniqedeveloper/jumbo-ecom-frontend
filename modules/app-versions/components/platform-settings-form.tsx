"use client";

import { useEffect, useMemo } from "react";
import { yupResolver } from "@hookform/resolvers/yup";
import { Controller, useForm, useWatch, type Resolver } from "react-hook-form";

import DateTimePickerInput from "@/components/common/date-time-picker-input";
import InputWrapper from "@/components/common/input-wrapper";
import SectionWrapper from "@/components/common/section-wrapper";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { isAppVersionGreaterThan } from "@/modules/app-versions/helpers/compare-app-versions";
import { toPlatformSettingsFormValues } from "@/modules/app-versions/helpers/platform-settings-payload";
import {
  platformSettingsSchema,
  type PlatformSettingsFormValues,
} from "@/modules/app-versions/helpers/validation-schemas";
import type { AppPlatform, AppPlatformConfig } from "@/types/app-platform-configs";

import MaintenanceStateChip from "./maintenance-state-chip";

interface IProps {
  platform: AppPlatform;
  config: AppPlatformConfig;
  activeReleaseVersion?: string | null;
  isSaving: boolean;
  onDirtyChange: (isDirty: boolean) => void;
  onValuesChange?: (values: PlatformSettingsFormValues) => void;
  onPreview: (values: PlatformSettingsFormValues) => void;
  onToggleMaintenance: () => void;
  onSave: (values: PlatformSettingsFormValues) => void;
  onRaiseMinimum: (values: PlatformSettingsFormValues) => void;
}

export default function PlatformSettingsForm({
  platform,
  config,
  activeReleaseVersion,
  isSaving,
  onDirtyChange,
  onValuesChange,
  onPreview,
  onToggleMaintenance,
  onSave,
  onRaiseMinimum,
}: IProps) {
  const defaultValues = useMemo(
    () => toPlatformSettingsFormValues(config),
    [config],
  );
  const {
    register,
    control,
    handleSubmit,
    reset,
    getValues,
    setValue,
    formState: { errors, isDirty },
  } = useForm<PlatformSettingsFormValues>({
    resolver: yupResolver(
      platformSettingsSchema,
    ) as unknown as Resolver<PlatformSettingsFormValues>,
    context: {
      platform,
      isMaintenanceMode: config.isMaintenanceMode,
      activeReleaseVersion,
    },
    defaultValues,
  });

  useEffect(() => {
    reset(defaultValues);
  }, [defaultValues, reset]);

  useEffect(() => {
    onDirtyChange(isDirty);
  }, [isDirty, onDirtyChange]);

  const watchedValues = useWatch({ control });

  useEffect(() => {
    if (!onValuesChange) return;

    onValuesChange(watchedValues as PlatformSettingsFormValues);
  }, [onValuesChange, watchedValues]);

  const submitValues = (values: PlatformSettingsFormValues) => {
    if (
      isAppVersionGreaterThan(
        values.minSupportedVersion,
        config.minSupportedVersion,
      )
    ) {
      onRaiseMinimum(values);
      return;
    }

    onSave(values);
  };

  return (
    <form
      className="flex flex-col gap-4"
      noValidate
      onSubmit={handleSubmit(submitValues)}
    >
      <SectionWrapper
        title="General"
        action={
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="h-8 w-auto rounded-lg px-3 text-xs"
            onClick={() => onPreview(getValues())}
          >
            Preview
          </Button>
        }
      >
        <div className="grid gap-4 p-4 md:grid-cols-2">
          <InputWrapper label="Store URL *" error={errors.storeUrl?.message}>
            <Input
              size="sm"
              placeholder={
                platform === "android"
                  ? "e.g., https://play.google.com/store/apps/details?id=com.jumbo.ecom"
                  : "e.g., https://apps.apple.com/in/app/jumbo-ecom/id1234567890"
              }
              {...register("storeUrl")}
            />
          </InputWrapper>
          <InputWrapper
            label="Minimum supported version *"
            error={errors.minSupportedVersion?.message}
          >
            <Input
              size="sm"
              placeholder="e.g., 1.0.0"
              {...register("minSupportedVersion")}
            />
          </InputWrapper>
          <InputWrapper
            label="Reminder interval (hours)"
            helperText="Leave empty to use 24 hours."
            error={errors.optionalReminderIntervalHours?.message}
          >
            <Input
              size="sm"
              inputMode="numeric"
              placeholder="e.g., 24"
              {...register("optionalReminderIntervalHours")}
            />
          </InputWrapper>
        </div>
      </SectionWrapper>

      <SectionWrapper
        title="Maintenance"
        action={<MaintenanceStateChip state={config.maintenanceState} />}
      >
        <div className="flex flex-col gap-4 p-4">
          <div className="flex items-center justify-between gap-3 rounded-lg border border-border px-3 py-2">
            <div>
              <p className="text-sm font-medium text-foreground">
                Maintenance mode
              </p>
              <p className="text-xs text-muted-foreground">
                Toggle takes effect immediately after confirmation.
              </p>
            </div>
            <Switch
              checked={config.isMaintenanceMode}
              onCheckedChange={() => onToggleMaintenance()}
              aria-label="Toggle maintenance mode"
              className="cursor-pointer"
            />
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <InputWrapper
              label="Maintenance start (IST)"
              error={errors.maintenanceStartAt?.message}
            >
              <Controller
                name="maintenanceStartAt"
                control={control}
                render={({ field }) => (
                  <div className="flex items-center gap-2">
                    <DateTimePickerInput
                      value={field.value}
                      onValueChange={field.onChange}
                      placeholder="e.g., 30/12/2026 02:00 AM"
                    />
                    {field.value ? (
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="h-8 w-auto px-2 text-xs"
                        onClick={() =>
                          setValue("maintenanceStartAt", "", {
                            shouldDirty: true,
                            shouldValidate: true,
                          })
                        }
                      >
                        Clear
                      </Button>
                    ) : null}
                  </div>
                )}
              />
            </InputWrapper>
            <InputWrapper
              label="Maintenance end (IST)"
              error={errors.maintenanceEndAt?.message}
            >
              <Controller
                name="maintenanceEndAt"
                control={control}
                render={({ field }) => (
                  <div className="flex items-center gap-2">
                    <DateTimePickerInput
                      value={field.value}
                      onValueChange={field.onChange}
                      placeholder="e.g., 30/12/2026 04:00 AM"
                    />
                    {field.value ? (
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="h-8 w-auto px-2 text-xs"
                        onClick={() =>
                          setValue("maintenanceEndAt", "", {
                            shouldDirty: true,
                            shouldValidate: true,
                          })
                        }
                      >
                        Clear
                      </Button>
                    ) : null}
                  </div>
                )}
              />
            </InputWrapper>
          </div>
          <InputWrapper
            label="Maintenance title"
            error={errors.maintenanceTitle?.message}
          >
            <Input
              size="sm"
              placeholder="e.g., We'll Be Back Soon"
              {...register("maintenanceTitle")}
            />
          </InputWrapper>
          <InputWrapper
            label="Maintenance message"
            error={errors.maintenanceMessage?.message}
          >
            <Textarea
              size="sm"
              placeholder="e.g., Jumbo Ecom is currently undergoing scheduled maintenance."
              {...register("maintenanceMessage")}
            />
          </InputWrapper>
          <InputWrapper
            label="Maintenance notice"
            error={errors.maintenanceNoticeMessage?.message}
          >
            <Textarea
              size="sm"
              placeholder="e.g., Scheduled maintenance tonight from 2:00 AM to 4:00 AM IST."
              {...register("maintenanceNoticeMessage")}
            />
          </InputWrapper>
          <div className="grid gap-4 md:grid-cols-3">
            <InputWrapper
              label="Retry button label"
              error={errors.maintenanceRetryButtonLabel?.message}
            >
              <Input
                size="sm"
                placeholder="e.g., Try Again"
                {...register("maintenanceRetryButtonLabel")}
              />
            </InputWrapper>
            <InputWrapper
              label="Close button label"
              error={errors.maintenanceCloseButtonLabel?.message}
            >
              <Input
                size="sm"
                placeholder="e.g., Close App"
                {...register("maintenanceCloseButtonLabel")}
              />
            </InputWrapper>
            <InputWrapper
              label="End time label"
              error={errors.maintenanceEndLabel?.message}
            >
              <Input
                size="sm"
                placeholder="e.g., Expected back by"
                {...register("maintenanceEndLabel")}
              />
            </InputWrapper>
          </div>
        </div>
      </SectionWrapper>

      <SectionWrapper title="Profile update card">
        <div className="grid gap-4 p-4 md:grid-cols-2">
          <InputWrapper
            label="Profile title"
            error={errors.profileUpdateTitle?.message}
          >
            <Input
              size="sm"
              placeholder="e.g., Update Available"
              {...register("profileUpdateTitle")}
            />
          </InputWrapper>
          <InputWrapper
            label="Profile badge"
            error={errors.profileUpdateBadgeLabel?.message}
          >
            <Input
              size="sm"
              placeholder="e.g., NEW"
              {...register("profileUpdateBadgeLabel")}
            />
          </InputWrapper>
          <div className="md:col-span-2">
            <InputWrapper
              label="Profile message"
              error={errors.profileUpdateMessage?.message}
            >
              <Textarea
                size="sm"
                placeholder="e.g., Enjoy a more seamless shopping experience"
                {...register("profileUpdateMessage")}
              />
            </InputWrapper>
          </div>
        </div>
      </SectionWrapper>

      <SectionWrapper title="Fallback force update">
        <div className="grid gap-4 p-4 md:grid-cols-2">
          <InputWrapper
            label="Fallback title"
            error={errors.fallbackForceUpdateTitle?.message}
          >
            <Input
              size="sm"
              placeholder="e.g., Update Required"
              {...register("fallbackForceUpdateTitle")}
            />
          </InputWrapper>
          <InputWrapper
            label="Fallback badge"
            error={errors.fallbackForceUpdateBadgeLabel?.message}
          >
            <Input
              size="sm"
              placeholder="e.g., REQUIRED UPDATE"
              {...register("fallbackForceUpdateBadgeLabel")}
            />
          </InputWrapper>
          <div className="md:col-span-2">
            <InputWrapper
              label="Fallback message"
              error={errors.fallbackForceUpdateMessage?.message}
            >
              <Textarea
                size="sm"
                placeholder="e.g., Please update now to continue."
                {...register("fallbackForceUpdateMessage")}
              />
            </InputWrapper>
          </div>
          <InputWrapper
            label="Update button label"
            error={errors.fallbackUpdateButtonLabel?.message}
          >
            <Input
              size="sm"
              placeholder="e.g., Update Now"
              {...register("fallbackUpdateButtonLabel")}
            />
          </InputWrapper>
          <InputWrapper
            label="Store error message"
            error={errors.fallbackStoreErrorMessage?.message}
          >
            <Input
              size="sm"
              placeholder="e.g., Unable to open the store. Please try again later."
              {...register("fallbackStoreErrorMessage")}
            />
          </InputWrapper>
        </div>
      </SectionWrapper>

      <div className="flex justify-end">
        <Button
          type="submit"
          size="sm"
          className="h-8 w-auto rounded-lg px-4 text-sm"
          isLoading={isSaving}
          disabled={isSaving}
        >
          Save settings
        </Button>
      </div>
    </form>
  );
}
