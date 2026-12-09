import { format, isValid, parseISO } from "date-fns";

export function formatBrandUpdatedAt(value: string) {
  const date = parseISO(value);

  if (!isValid(date)) return "";

  return format(date, "d MMM yyyy");
}
