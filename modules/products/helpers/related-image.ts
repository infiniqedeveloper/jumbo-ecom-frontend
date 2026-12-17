export function getRelatedImageSources(
  images: { filePath: string }[] | undefined,
) {
  return (images ?? [])
    .map((image) => image.filePath.trim())
    .filter((filePath) => filePath.length > 0);
}
