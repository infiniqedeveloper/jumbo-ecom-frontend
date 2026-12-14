export function toOptionalText(value: string) {
  const trimmed = value.trim();

  return trimmed ? trimmed : null;
}

export function toOptionalRichText(value: string) {
  const text = value
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .trim();

  return text ? value : null;
}

export function toOptionalNumber(value: number | null | undefined) {
  if (value === null || value === undefined || Number.isNaN(value)) return null;

  return value;
}
