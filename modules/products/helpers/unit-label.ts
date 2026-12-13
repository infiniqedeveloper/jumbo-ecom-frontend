export function formatUnitLabel(name: string, shortCode: string) {
  const label = name.trim();
  const code = shortCode.trim();

  if (!label) return code;
  if (!code) return label;

  return `${label} (${code})`;
}
