export function displayProductValue(
  value: string | number | null | undefined,
) {
  if (value === null || value === undefined) return "";

  if (typeof value === "number") {
    return Number.isFinite(value) ? String(value) : "";
  }

  return value.trim();
}

export function sortActiveByOrder<
  T extends { isActive: boolean; sortOrder: number },
>(items: T[] | undefined) {
  return [...(items ?? [])]
    .filter((item) => item.isActive !== false)
    .sort((left, right) => left.sortOrder - right.sortOrder);
}

export function getProductDiscount(
  mrp: number | null | undefined,
  discountAmount: number | null | undefined,
) {
  if (
    mrp === null ||
    mrp === undefined ||
    discountAmount === null ||
    discountAmount === undefined ||
    !Number.isFinite(mrp) ||
    !Number.isFinite(discountAmount) ||
    mrp <= 0 ||
    discountAmount <= 0
  ) {
    return null;
  }

  return discountAmount;
}

export function formatProductRate(value: number | null | undefined) {
  if (value === null || value === undefined || !Number.isFinite(value)) {
    return "";
  }

  return `₹${value.toLocaleString("en-IN")}`;
}

export function formatProductAmount(value: number | null | undefined) {
  if (value === null || value === undefined || !Number.isFinite(value)) {
    return "";
  }

  return value.toLocaleString("en-IN");
}

export function formatProductConversion(
  conversionRate: number | null | undefined,
  buyUnit: string,
  sellUnit: string,
) {
  if (
    conversionRate === null ||
    conversionRate === undefined ||
    !Number.isFinite(conversionRate)
  ) {
    return "";
  }

  const amount = conversionRate.toLocaleString("en-IN");

  if (!buyUnit.trim() || !sellUnit.trim()) return amount;

  return `1 ${sellUnit} = ${amount} ${buyUnit}`;
}

export function formatProductAdjustment(
  adjustmentType: string,
  adjustmentAmount: number,
) {
  const amount = Number.isFinite(adjustmentAmount)
    ? adjustmentAmount.toLocaleString("en-IN")
    : "0";

  return adjustmentType === "lower" ? `− ₹${amount}` : `+ ₹${amount}`;
}

export function formatProductAdjustmentPrice(value: number | null | undefined) {
  if (value === null || value === undefined || !Number.isFinite(value)) {
    return "";
  }

  const amount = Math.abs(value).toLocaleString("en-IN");

  if (value > 0) return `+ ₹${amount}`;
  if (value < 0) return `− ₹${amount}`;

  return "₹0";
}
