export function hasSavedMaintenanceCopy(
  title?: string | null,
  message?: string | null,
) {
  return Boolean(title?.trim() && message?.trim());
}
