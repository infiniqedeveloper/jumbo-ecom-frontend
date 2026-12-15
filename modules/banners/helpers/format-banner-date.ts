import { format, isValid, parseISO } from "date-fns";

export function formatBannerUpdatedAt(value: string) {
  const date = parseISO(value);

  if (!isValid(date)) return "";

  return format(date, "d MMM yyyy");
}
