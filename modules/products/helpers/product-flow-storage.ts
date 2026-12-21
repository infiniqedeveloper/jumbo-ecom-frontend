import {
  getLocalStorageItem,
  removeLocalStorageItem,
  setLocalStorageItem,
} from "@/lib/local-storage";
import {
  PRODUCT_FORM_STEPS,
  type ProductFormTab,
} from "@/modules/products/components/product-form-tabs";

export const NEW_PRODUCT_ID_STORAGE_KEY = "new-product-id";
export const NEW_PRODUCT_STEP_STORAGE_KEY = "new-product-step";

const LEGACY_PRODUCT_FLOW_KEYS = [
  "new-product-attributes",
  "new-product-details",
  "new-product-unlocked",
];

export function clearLegacyProductFlowStorage() {
  LEGACY_PRODUCT_FLOW_KEYS.forEach((key) => removeLocalStorageItem(key));
}

export function clearNewProductFlowStorage() {
  removeLocalStorageItem(NEW_PRODUCT_ID_STORAGE_KEY);
  removeLocalStorageItem(NEW_PRODUCT_STEP_STORAGE_KEY);
  LEGACY_PRODUCT_FLOW_KEYS.forEach((key) => removeLocalStorageItem(key));
}

export function readProductFormStep(): ProductFormTab | null {
  const value = getLocalStorageItem(NEW_PRODUCT_STEP_STORAGE_KEY);

  if (value === "details" || value === "variations") {
    return value;
  }

  if (value === "conversion") {
    return "variations";
  }

  return null;
}

export function writeProductFormStep(tab: ProductFormTab) {
  setLocalStorageItem(NEW_PRODUCT_STEP_STORAGE_KEY, tab);
}

export function getRestoredProductFormStep(
  unlockedIndex: number,
): ProductFormTab {
  const savedStep = readProductFormStep();

  if (!savedStep) return "details";

  const savedIndex = PRODUCT_FORM_STEPS.indexOf(savedStep);

  if (savedIndex < 0 || savedIndex > unlockedIndex) return "details";

  return savedStep;
}
