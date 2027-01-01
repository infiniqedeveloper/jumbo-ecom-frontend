import * as yup from "yup";

import { optionalTrimmedString } from "@/lib/yup";
import type { AppPlatform } from "@/types/app-platform-configs";
import type { AppVersionUpdateType } from "@/types/app-versions";

import {
  compareAppVersions,
  isStrictAppVersion,
} from "./compare-app-versions";
import { isIstPickerValue } from "./ist-datetime";
import { getStoreUrlError } from "./store-url";

const VERSION_MESSAGE = "Enter a version as x.y.z, for example 1.2.0.";

export interface PlatformSettingsSchemaContext {
  platform: AppPlatform;
  isMaintenanceMode: boolean;
  activeReleaseVersion?: string | null;
}

export interface AppVersionSchemaContext {
  minSupportedVersion?: string | null;
  existingVersions: string[];
  currentVersion?: string | null;
}

const optionalLabel = optionalTrimmedString.max(
  60,
  "Must be 60 characters or fewer.",
);

const optionalTitle = optionalTrimmedString.max(
  150,
  "Must be 150 characters or fewer.",
);

const optionalMessage = optionalTrimmedString.max(
  2000,
  "Must be 2000 characters or fewer.",
);

export const platformSettingsSchema = yup.object({
  storeUrl: optionalTrimmedString
    .required("Store URL is required.")
    .test("store-url", function validateStoreUrl(value) {
      const platform = (this.options.context as PlatformSettingsSchemaContext)
        ?.platform;
      const message = getStoreUrlError(platform, value);

      if (!message) return true;

      return this.createError({ message });
    }),
  minSupportedVersion: optionalTrimmedString
    .required("Minimum supported version is required.")
    .test("semver", VERSION_MESSAGE, (value) =>
      Boolean(value && isStrictAppVersion(value)),
    )
    .test(
      "min-vs-active",
      "Minimum supported version cannot be higher than the active release.",
      function validateMinAgainstActive(value) {
        const activeReleaseVersion = (
          this.options.context as PlatformSettingsSchemaContext
        )?.activeReleaseVersion;

        if (!value || !activeReleaseVersion) return true;

        const comparison = compareAppVersions(value, activeReleaseVersion);

        return comparison !== null && comparison <= 0;
      },
    ),
  optionalReminderIntervalHours: optionalTrimmedString.test(
    "reminder-hours",
    "Reminder interval must be a whole number from 1 to 8760.",
    (value) => {
      if (!value) return true;

      if (!/^\d+$/.test(value)) return false;

      const hours = Number(value);

      return hours >= 1 && hours <= 8760;
    },
  ),
  maintenanceTitle: optionalTitle.test(
    "maintenance-title-required",
    "Maintenance title is required while maintenance is on or scheduled.",
    function validateMaintenanceTitle(value) {
      const context = this.options.context as PlatformSettingsSchemaContext;
      const start = this.parent.maintenanceStartAt as string;
      const end = this.parent.maintenanceEndAt as string;
      const isScheduled = Boolean(start?.trim() && end?.trim());

      if (!context?.isMaintenanceMode && !isScheduled) return true;

      return Boolean(value?.trim());
    },
  ),
  maintenanceMessage: optionalMessage.test(
    "maintenance-message-required",
    "Maintenance message is required while maintenance is on or scheduled.",
    function validateMaintenanceMessage(value) {
      const context = this.options.context as PlatformSettingsSchemaContext;
      const start = this.parent.maintenanceStartAt as string;
      const end = this.parent.maintenanceEndAt as string;
      const isScheduled = Boolean(start?.trim() && end?.trim());

      if (!context?.isMaintenanceMode && !isScheduled) return true;

      return Boolean(value?.trim());
    },
  ),
  maintenanceStartAt: optionalTrimmedString.test(
    "maintenance-start",
    "Enter the maintenance start in IST.",
    (value) => !value || isIstPickerValue(value),
  ),
  maintenanceEndAt: optionalTrimmedString
    .test(
      "maintenance-end",
      "Enter the maintenance end in IST.",
      (value) => !value || isIstPickerValue(value),
    )
    .test(
      "maintenance-pair",
      "Set both maintenance start and end, or clear both.",
      function validateMaintenancePair(value) {
        const start = (this.parent.maintenanceStartAt as string)?.trim() ?? "";
        const end = value?.trim() ?? "";

        return Boolean(start) === Boolean(end);
      },
    )
    .test(
      "maintenance-order",
      "Maintenance end must be after the start.",
      function validateMaintenanceOrder(value) {
        const start = (this.parent.maintenanceStartAt as string)?.trim() ?? "";
        const end = value?.trim() ?? "";

        if (!start || !end) return true;

        return end > start;
      },
    ),
  maintenanceNoticeMessage: optionalMessage,
  maintenanceRetryButtonLabel: optionalLabel,
  maintenanceCloseButtonLabel: optionalLabel,
  maintenanceEndLabel: optionalLabel,
  profileUpdateTitle: optionalTitle,
  profileUpdateMessage: optionalMessage,
  profileUpdateBadgeLabel: optionalLabel,
  fallbackForceUpdateTitle: optionalTitle,
  fallbackForceUpdateMessage: optionalMessage,
  fallbackForceUpdateBadgeLabel: optionalLabel,
  fallbackUpdateButtonLabel: optionalLabel,
  fallbackStoreErrorMessage: optionalMessage,
});

export const appVersionSchema = yup.object({
  version: optionalTrimmedString
    .required("Version is required.")
    .test("semver", VERSION_MESSAGE, (value) =>
      Boolean(value && isStrictAppVersion(value)),
    )
    .test(
      "unique-version",
      "This version already exists for the selected platform.",
      function validateUniqueVersion(value) {
        const context = this.options.context as AppVersionSchemaContext;

        if (!value) return true;

        const current = context?.currentVersion?.trim();

        if (current && current === value.trim()) return true;

        return !(context?.existingVersions ?? []).includes(value.trim());
      },
    )
    .test(
      "min-supported",
      "Release version must be at least the minimum supported version.",
      function validateAgainstMinimum(value) {
        const minSupportedVersion = (
          this.options.context as AppVersionSchemaContext
        )?.minSupportedVersion;

        if (!value || !minSupportedVersion) return true;

        const comparison = compareAppVersions(value, minSupportedVersion);

        return comparison !== null && comparison >= 0;
      },
    ),
  buildNumber: optionalTrimmedString.test(
    "build-number",
    "Build number must be a whole number from 0 to 2147483647.",
    (value) => {
      if (!value) return true;

      if (!/^\d+$/.test(value)) return false;

      const buildNumber = Number(value);

      return buildNumber >= 0 && buildNumber <= 2147483647;
    },
  ),
  updateType: yup
    .mixed<AppVersionUpdateType>()
    .oneOf(["NONE", "OPTIONAL", "FORCE"], "Select an update type.")
    .required("Update type is required."),
  title: optionalTrimmedString
    .required("Title is required.")
    .max(150, "Title must be 150 characters or fewer."),
  message: optionalTrimmedString
    .required("Message is required.")
    .max(2000, "Message must be 2000 characters or fewer."),
  badgeLabel: optionalLabel,
  primaryButtonLabel: optionalLabel,
  secondaryButtonLabel: optionalLabel,
  releaseNotes: optionalTrimmedString.max(
    5000,
    "Release notes must be 5000 characters or fewer.",
  ),
  releasedAt: optionalTrimmedString.test(
    "released-at",
    "Enter the release time in IST.",
    (value) => !value || isIstPickerValue(value),
  ),
  activateOnSave: yup.boolean().defined(),
});

export interface PlatformSettingsFormValues {
  storeUrl: string;
  minSupportedVersion: string;
  optionalReminderIntervalHours: string;
  maintenanceTitle: string;
  maintenanceMessage: string;
  maintenanceStartAt: string;
  maintenanceEndAt: string;
  maintenanceNoticeMessage: string;
  maintenanceRetryButtonLabel: string;
  maintenanceCloseButtonLabel: string;
  maintenanceEndLabel: string;
  profileUpdateTitle: string;
  profileUpdateMessage: string;
  profileUpdateBadgeLabel: string;
  fallbackForceUpdateTitle: string;
  fallbackForceUpdateMessage: string;
  fallbackForceUpdateBadgeLabel: string;
  fallbackUpdateButtonLabel: string;
  fallbackStoreErrorMessage: string;
}

export interface AppVersionFormValues {
  version: string;
  buildNumber: string;
  updateType: AppVersionUpdateType;
  title: string;
  message: string;
  badgeLabel: string;
  primaryButtonLabel: string;
  secondaryButtonLabel: string;
  releaseNotes: string;
  releasedAt: string;
  activateOnSave: boolean;
}
