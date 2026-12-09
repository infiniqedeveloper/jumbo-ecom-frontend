export const CATEGORY_IMAGE_MAX_BYTES = 2 * 1024 * 1024;

export const CATEGORY_IMAGE_ACCEPT = [
  ".png",
  ".jpg",
  ".jpeg",
  "image/png",
  "image/jpeg",
].join(",");

export function getCategoryImageFileKey(file: File) {
  return `${file.name}:${file.size}:${file.lastModified}`;
}

export function getCategoryImageFileError(file: File | null) {
  if (!file) return "";

  const type = file.type.toLowerCase();
  const isPng = type === "image/png";
  const isJpeg = type === "image/jpeg" || type === "image/jpg";

  if (!isPng && !isJpeg) return "Use a PNG or JPG image.";

  if (file.size > CATEGORY_IMAGE_MAX_BYTES) {
    return "Image must be 2 MB or smaller.";
  }

  return "";
}
