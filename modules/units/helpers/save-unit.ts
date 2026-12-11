import type { UnitFormValues } from "@/modules/units/helpers/validation-schemas";
import { createUnit, updateUnit } from "@/services/units";

export interface SaveUnitInput {
  unitId?: string;
  values: UnitFormValues;
}

export async function saveUnit({ unitId, values }: SaveUnitInput) {
  const payload = {
    name: values.name.trim(),
    shortCode: values.shortCode.trim().toLowerCase(),
  };
  const response = unitId
    ? await updateUnit(unitId, payload)
    : await createUnit(payload);

  if (!response.status) {
    throw new Error(response.message || "Failed to save the unit.");
  }

  return response;
}
