export const PRODUCT_IMAGE_MAX_BYTES = 2 * 1024 * 1024;

export const PRODUCT_IMAGE_ACCEPT = [
  ".png",
  ".jpg",
  ".jpeg",
  "image/png",
  "image/jpeg",
].join(",");

export function getFeatureIconFileName(iconUrl: string, title: string) {
  const fromUrl = iconUrl.split("?")[0]?.split("/").filter(Boolean).pop() ?? "";

  if (/\.(png|jpe?g|webp|gif|avif)$/i.test(fromUrl)) return fromUrl;

  const label = title.trim() || "feature-icon";

  return `${label}.png`;
}

export function getProductImageFileKey(file: File) {
  return `${file.name}:${file.size}:${file.lastModified}`;
}

export function getProductImageFileError(file: File | null) {
  if (!file) return "";

  const type = file.type.toLowerCase();
  const isPng = type === "image/png";
  const isJpeg = type === "image/jpeg" || type === "image/jpg";

  if (!isPng && !isJpeg) return "Use a PNG or JPG image.";

  if (file.size > PRODUCT_IMAGE_MAX_BYTES) {
    return "Image must be 2 MB or smaller.";
  }

  return "";
}
