import type { SelectOption } from "@/components/common/custom-select";

export function toPreviewSelectOptions<T extends { id: string }>(
  items: T[],
  getLabel: (item: T) => string,
  selectedOption?: SelectOption | null,
): SelectOption[] {
  const seen = new Set<string>();
  const options = items.flatMap((item) => {
    if (seen.has(item.id)) return [];

    seen.add(item.id);

    return [{ value: item.id, label: getLabel(item) }];
  });

  if (selectedOption && !seen.has(selectedOption.value)) {
    return [selectedOption, ...options];
  }

  return options;
}
