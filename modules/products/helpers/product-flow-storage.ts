import { removeLocalStorageItem } from "@/lib/local-storage";

export const NEW_PRODUCT_ID_STORAGE_KEY = "new-product-id";

const LEGACY_PRODUCT_FLOW_KEYS = [
  "new-product-step",
  "new-product-attributes",
  "new-product-details",
  "new-product-unlocked",
];

export function clearLegacyProductFlowStorage() {
  LEGACY_PRODUCT_FLOW_KEYS.forEach((key) => removeLocalStorageItem(key));
}

export function clearNewProductFlowStorage() {
  removeLocalStorageItem(NEW_PRODUCT_ID_STORAGE_KEY);
  LEGACY_PRODUCT_FLOW_KEYS.forEach((key) => removeLocalStorageItem(key));
}
