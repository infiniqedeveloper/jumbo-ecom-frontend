import { isValid, parseISO } from "date-fns";

const IST_DATE_TIME_FORMATTER = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kolkata",
  day: "2-digit",
  month: "short",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  hour12: true,
});

export function formatIstDateTime(value: string | null | undefined) {
  if (typeof value !== "string" || !value) return "";

  const date = parseISO(value);

  if (!isValid(date)) return "";

  const parts = IST_DATE_TIME_FORMATTER.formatToParts(date);
  const lookup = Object.fromEntries(
    parts.map((part) => [part.type, part.value]),
  );
  const dayPeriod = lookup.dayPeriod?.toUpperCase() ?? "";

  return `${lookup.day} ${lookup.month} ${lookup.year}, ${lookup.hour}:${lookup.minute} ${dayPeriod}`.trim();
}
