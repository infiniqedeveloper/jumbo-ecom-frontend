const STANDARD_VEHICLE_NUMBER = /^[A-Z]{2}\d{1,2}[A-Z]{0,3}\d{4}$/;
const BH_VEHICLE_NUMBER = /^\d{2}BH\d{4}[A-Z]{1,2}$/;

export const VEHICLE_NUMBER_ERROR =
  "Enter a valid vehicle number (e.g. GJ-05-AB-0099)";

export function normalizeVehicleNumber(value?: string | null) {
  return (value ?? "").toUpperCase().replace(/[^A-Z0-9]/g, "");
}

export function isIndianVehicleNumber(value?: string | null) {
  const compact = normalizeVehicleNumber(value);
  if (!compact) return false;

  return (
    STANDARD_VEHICLE_NUMBER.test(compact) || BH_VEHICLE_NUMBER.test(compact)
  );
}

function isLetter(char: string) {
  return char >= "A" && char <= "Z";
}

function isDigit(char: string) {
  return char >= "0" && char <= "9";
}

function takeMatching(
  value: string,
  start: number,
  max: number,
  matches: (char: string) => boolean,
) {
  let chunk = "";

  for (
    let index = start;
    index < value.length && chunk.length < max;
    index += 1
  ) {
    const char = value[index] ?? "";
    if (!matches(char)) break;
    chunk += char;
  }

  return chunk;
}

function joinVehicleParts(parts: string[]) {
  return parts.filter((part) => part.length > 0).join("-");
}

function formatStandardVehicleNumber(compact: string) {
  const state = takeMatching(compact, 0, 2, isLetter);
  const rto = takeMatching(compact, state.length, 2, isDigit);
  const seriesStart = state.length + rto.length;
  const series = takeMatching(compact, seriesStart, 3, isLetter);
  const number = takeMatching(
    compact,
    seriesStart + series.length,
    4,
    isDigit,
  );

  return joinVehicleParts([state, rto, series, number]);
}

function formatBharatVehicleNumber(compact: string) {
  const year = takeMatching(compact, 0, 2, isDigit);
  const series = takeMatching(compact, year.length, 2, isLetter);
  const number = takeMatching(compact, year.length + series.length, 4, isDigit);
  const letters = takeMatching(
    compact,
    year.length + series.length + number.length,
    2,
    isLetter,
  );

  return joinVehicleParts([year, series, number, letters]);
}

export function formatIndianVehicleNumber(value?: string | null) {
  const compact = normalizeVehicleNumber(value);
  if (!compact) return "";

  if (isDigit(compact[0] ?? "")) {
    return formatBharatVehicleNumber(compact.slice(0, 10));
  }

  return formatStandardVehicleNumber(compact.slice(0, 11));
}
