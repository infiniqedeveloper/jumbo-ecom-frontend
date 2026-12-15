import type { BannerFormValues } from "@/modules/banners/helpers/validation-schemas";
import { createBanner, updateBanner } from "@/services/banners";

export interface SaveBannerInput {
  bannerId?: string;
  currentSortOrder?: number;
  values: BannerFormValues;
}

function assertSuccess(status: boolean, message: string, fallback: string) {
  if (!status) {
    throw new Error(message || fallback);
  }
}

function toSortOrder(value: string) {
  const trimmed = value.trim();

  if (!trimmed) return undefined;

  return Number(trimmed);
}

export async function saveBanner({
  bannerId,
  currentSortOrder,
  values,
}: SaveBannerInput) {
  const name = values.name.trim();
  const image = values.image instanceof File ? values.image : null;
  const sortOrder = toSortOrder(values.sortOrder);

  if (!bannerId) {
    const created = await createBanner({ name, image, sortOrder });

    assertSuccess(
      created.status,
      created.message,
      "Failed to create the banner.",
    );

    return;
  }

  const updated = await updateBanner(bannerId, {
    name,
    image,
    sortOrder: sortOrder ?? currentSortOrder,
  });

  assertSuccess(
    updated.status,
    updated.message,
    "Failed to update the banner.",
  );
}
