export function formatAuditJson(value: Record<string, unknown> | null) {
  if (!value) return "";

  try {
    return JSON.stringify(value, null, 2);
  } catch {
    return "";
  }
}
