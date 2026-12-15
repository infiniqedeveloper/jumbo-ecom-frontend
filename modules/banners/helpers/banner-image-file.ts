export const BANNER_IMAGE_MAX_BYTES = 2 * 1024 * 1024;

export const BANNER_IMAGE_ACCEPT = [
  ".png",
  ".jpg",
  ".jpeg",
  "image/png",
  "image/jpeg",
].join(",");

export function getBannerImageFileName(imageUrl: string, name: string) {
  const path = imageUrl.split("?")[0] ?? "";
  const segment = decodeURIComponent(path.split("/").pop() ?? "");

  if (/\.(png|jpe?g|webp|gif|avif)$/i.test(segment)) return segment;

  return `${name.trim() || "banner"}.jpg`;
}

export function getBannerImageFileError(file: File | null) {
  if (!file) return "";

  const type = file.type.toLowerCase();
  const isPng = type === "image/png";
  const isJpeg = type === "image/jpeg" || type === "image/jpg";

  if (!isPng && !isJpeg) return "Use a PNG or JPG image.";

  if (file.size > BANNER_IMAGE_MAX_BYTES) {
    return "Image must be 2 MB or smaller.";
  }

  return "";
}
