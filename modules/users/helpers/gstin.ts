export const GSTIN_PATTERN =
  /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/;

export function formatGstin(value: string): string {
  return value.trim().toUpperCase();
}

export function sanitizeGstinInput(value: string): string {
  return formatGstin(value).replace(/[^0-9A-Z]/g, "").slice(0, 15);
}

export function isValidGstin(value: string): boolean {
  return GSTIN_PATTERN.test(formatGstin(value));
}

export function getInitialVerifiedGstin(user?: {
  gstNo?: string | null;
  gstBusinessName?: string | null;
  gstRegisteredAddress?: string | null;
} | null): string {
  const gstNo = formatGstin(user?.gstNo ?? "");
  const businessName = user?.gstBusinessName?.trim() ?? "";
  const registeredAddress = user?.gstRegisteredAddress?.trim() ?? "";

  if (gstNo && businessName && registeredAddress) {
    return gstNo;
  }

  return "";
}
