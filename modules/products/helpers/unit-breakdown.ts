import type { Unit, UnitListResponse } from "@/types/units";

export function collectCachedUnits(entries: [unknown, unknown][]) {
  const units: Unit[] = [];

  for (const [, data] of entries) {
    if (!data || typeof data !== "object") continue;

    if ("pages" in data && Array.isArray(data.pages)) {
      for (const page of data.pages as UnitListResponse[]) {
        units.push(...(page.data ?? []));
      }
      continue;
    }

    if ("data" in data && Array.isArray(data.data)) {
      units.push(...(data.data as Unit[]));
    }
  }

  return units;
}

export function getUnitBreakdownName(
  units: Unit[],
  unitId: string,
  fallback: string,
) {
  const unit = units.find((item) => item.id === unitId);
  const name = unit?.name.trim() || unit?.shortCode.trim();

  return name || fallback;
}
