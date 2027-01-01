const IST_OFFSET_MS = (5 * 60 + 30) * 60 * 1000;
const PICKER_PATTERN = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})$/;

function pad(value: number) {
  return String(value).padStart(2, "0");
}

function toIstParts(iso: string) {
  const date = new Date(iso);

  if (Number.isNaN(date.getTime())) return null;

  const ist = new Date(date.getTime() + IST_OFFSET_MS);

  return {
    year: ist.getUTCFullYear(),
    month: ist.getUTCMonth() + 1,
    day: ist.getUTCDate(),
    hour: ist.getUTCHours(),
    minute: ist.getUTCMinutes(),
  };
}

export function isoToIstPickerValue(iso?: string | null) {
  if (!iso) return "";

  const parts = toIstParts(iso);

  if (!parts) return "";

  return `${parts.year}-${pad(parts.month)}-${pad(parts.day)}T${pad(parts.hour)}:${pad(parts.minute)}`;
}

export function istPickerValueToIso(value?: string | null) {
  const trimmed = value?.trim() ?? "";

  if (!trimmed) return null;

  const match = trimmed.match(PICKER_PATTERN);

  if (!match) return null;

  return `${match[1]}-${match[2]}-${match[3]}T${match[4]}:${match[5]}:00+05:30`;
}

export function formatIstDateTime(iso?: string | null) {
  if (!iso) return "";

  const parts = toIstParts(iso);

  if (!parts) return "";

  const hour12 = parts.hour % 12 || 12;
  const period = parts.hour >= 12 ? "PM" : "AM";

  return `${pad(parts.day)}/${pad(parts.month)}/${parts.year} ${pad(hour12)}:${pad(parts.minute)} ${period} IST`;
}

export function isIstPickerValue(value?: string | null) {
  return Boolean(value?.trim() && PICKER_PATTERN.test(value.trim()));
}
