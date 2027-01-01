export function toNullableText(value?: string | null) {
  const trimmed = value?.trim() ?? "";

  return trimmed ? trimmed : null;
}

export function toOptionalNumber(value?: string | null) {
  const trimmed = value?.trim() ?? "";

  if (!trimmed) return null;

  return Number(trimmed);
}
