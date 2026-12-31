export const PROFILE_IMAGE_MAX_BYTES = 2 * 1024 * 1024;

export const PROFILE_IMAGE_ACCEPT = [
  ".png",
  ".jpg",
  ".jpeg",
  "image/png",
  "image/jpeg",
].join(",");

export function getProfileImageFileError(file: File | null) {
  if (!file) return "";

  const type = file.type.toLowerCase();
  const name = file.name.toLowerCase();
  const isPng = type === "image/png" || name.endsWith(".png");
  const isJpeg =
    type === "image/jpeg" ||
    type === "image/jpg" ||
    name.endsWith(".jpg") ||
    name.endsWith(".jpeg");

  if (!isPng && !isJpeg) return "Use a PNG or JPG image.";

  if (file.size > PROFILE_IMAGE_MAX_BYTES) {
    return "Image must be 2 MB or smaller.";
  }

  return "";
}
