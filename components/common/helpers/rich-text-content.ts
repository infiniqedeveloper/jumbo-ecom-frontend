export function hasRichTextContent(value?: string | null) {
  if (!value) return false;

  const stripped = value
    .replace(/<[^>]*>/g, "")
    .replace(/&nbsp;/gi, " ")
    .trim();

  return stripped.length > 0;
}
