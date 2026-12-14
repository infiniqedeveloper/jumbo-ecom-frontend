import { formatUnitLabel } from "@/modules/products/helpers/unit-label";
import type { Category } from "@/types/categories";
import type { Unit } from "@/types/units";

export function toCategoryNameMap(categories: Category[]) {
  return new Map(categories.map((category) => [category.id, category.name]));
}

export function toUnitLabelMap(units: Unit[]) {
  return new Map(
    units.map((unit) => [unit.id, formatUnitLabel(unit.name, unit.shortCode)]),
  );
}

export function formatProductUnitPair(
  customerBuyUnitId: string | null,
  adSellUnitId: string | null,
  unitLabels: Map<string, string>,
) {
  const buyUnit = customerBuyUnitId
    ? unitLabels.get(customerBuyUnitId)
    : undefined;
  const sellUnit = adSellUnitId ? unitLabels.get(adSellUnitId) : undefined;

  if (!buyUnit && !sellUnit) return "—";

  return `${buyUnit ?? "—"} / ${sellUnit ?? "—"}`;
}
