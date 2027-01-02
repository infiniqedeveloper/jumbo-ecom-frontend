import type {
  AppVersionHistoryItem,
  AppVersionHistorySnapshot,
} from "@/types/app-versions";

const CHANGE_FIELDS = [
  { key: "version", label: "Version" },
  { key: "buildNumber", label: "Build" },
  { key: "updateType", label: "Update Type" },
  { key: "storeUrl", label: "Store URL" },
  { key: "isActive", label: "Status" },
  { key: "isMaintenanceMode", label: "Maintenance" },
] as const;

function formatChangeValue(
  key: (typeof CHANGE_FIELDS)[number]["key"],
  value: unknown,
) {
  if (value === null || value === undefined || value === "") {
    if (key === "buildNumber") return "No build";
    if (key === "storeUrl") return "No store URL";
    return "No value";
  }

  if (key === "updateType") {
    if (value === "force") return "Force";
    if (value === "normal") return "Normal";
  }

  if (key === "isActive") {
    return value ? "Active" : "Inactive";
  }

  if (key === "isMaintenanceMode") {
    return value ? "On" : "Off";
  }

  return String(value);
}

function toTrimmedText(value: unknown) {
  if (typeof value === "string") return value.trim();
  if (typeof value === "number" && Number.isFinite(value)) return String(value);

  return "";
}

function readSnapshotValue(
  snapshot: AppVersionHistorySnapshot | null | undefined,
  key: (typeof CHANGE_FIELDS)[number]["key"],
) {
  if (!snapshot || typeof snapshot !== "object") return undefined;

  return snapshot[key];
}

export function toAppVersionHistoryRows(
  data: unknown,
): AppVersionHistoryItem[] {
  return Array.isArray(data) ? data : [];
}

export function formatHistoryPlatform(platform: string) {
  if (platform === "android") return "Android";
  if (platform === "ios") return "iOS";
  if (platform === "global") return "Global";

  return "";
}

export function formatHistoryAction(item: AppVersionHistoryItem) {
  if (item.action === "CREATE") return "Created";
  if (item.action === "UPDATE") return "Edited";
  if (item.action === "DELETE") return "Deleted";

  if (item.action === "STATUS") {
    if (item.resource === "app-maintenance") {
      if (typeof item.after?.isMaintenanceMode === "boolean") {
        return item.after.isMaintenanceMode ? "Maintenance On" : "Maintenance Off";
      }

      if (typeof item.before?.isMaintenanceMode === "boolean") {
        return item.before.isMaintenanceMode
          ? "Maintenance Off"
          : "Maintenance On";
      }

      return "Maintenance";
    }

    if (typeof item.after?.isActive === "boolean") {
      return item.after.isActive ? "Activated" : "Deactivated";
    }

    if (typeof item.before?.isActive === "boolean") {
      return item.before.isActive ? "Deactivated" : "Activated";
    }

    return "Status changed";
  }

  return toTrimmedText(item.action) || "Unknown";
}

export function formatHistoryVersionBuild(item: AppVersionHistoryItem) {
  if (item.resource === "app-maintenance" || item.platform === "global") {
    return "";
  }

  const snapshot = item.after ?? item.before;
  const version = toTrimmedText(snapshot?.version);

  if (!version) return "";

  if (typeof snapshot?.buildNumber === "number") {
    return `${version} / ${snapshot.buildNumber}`;
  }

  return version;
}

export function formatHistoryActor(item: AppVersionHistoryItem) {
  return toTrimmedText(item.actorName) || toTrimmedText(item.actorId);
}

export function formatHistoryChanges(item: AppVersionHistoryItem) {
  const lines: string[] = [];

  for (const field of CHANGE_FIELDS) {
    const beforeValue = readSnapshotValue(item.before, field.key);
    const afterValue = readSnapshotValue(item.after, field.key);
    const hasBefore = beforeValue !== undefined;
    const hasAfter = afterValue !== undefined;

    if (item.action === "CREATE") {
      if (!hasAfter) continue;
      lines.push(
        `${field.label} → ${formatChangeValue(field.key, afterValue)}`,
      );
      continue;
    }

    if (item.action === "DELETE") {
      if (!hasBefore) continue;
      lines.push(`${field.label} ${formatChangeValue(field.key, beforeValue)}`);
      continue;
    }

    if (!hasBefore && !hasAfter) continue;
    if (hasBefore && hasAfter && beforeValue === afterValue) continue;

    const beforeLabel = hasBefore
      ? formatChangeValue(field.key, beforeValue)
      : "No value";
    const afterLabel = hasAfter
      ? formatChangeValue(field.key, afterValue)
      : "No value";

    lines.push(`${field.label} ${beforeLabel} → ${afterLabel}`);
  }

  return lines;
}
