import { format, parseISO } from "date-fns";
import type { DateRange } from "react-day-picker";

export interface PresetDateRangeFilterOption<TPreset extends string = string> {
  value: TPreset;
  label: string;
  isCustom?: boolean;
  disabled?: boolean;
}

export interface PresetDateRangeFilterValue<TPreset extends string = string> {
  preset: TPreset;
  from?: string;
  to?: string;
}

export function toPresetIsoDate(date: Date) {
  return format(date, "yyyy-MM-dd");
}

export function formatPresetDisplayDate(isoDate: string) {
  return format(parseISO(isoDate), "d/MM/yyyy");
}

export function isCompletePresetRange(
  value: PresetDateRangeFilterValue | null | undefined,
  customPreset: string,
) {
  return Boolean(value?.preset === customPreset && value.from && value.to);
}

export function toPresetDateRange(
  value: PresetDateRangeFilterValue | null | undefined,
  customPreset: string,
): DateRange | undefined {
  if (!value || value.preset !== customPreset || !value.from) {
    return undefined;
  }

  return {
    from: parseISO(value.from),
    to: value.to ? parseISO(value.to) : undefined,
  };
}

export function getPresetDisplayLabel<TPreset extends string>(
  options: PresetDateRangeFilterOption<TPreset>[],
  value: PresetDateRangeFilterValue<TPreset> | null | undefined,
  customPreset: string,
  isRangeOnly: boolean,
) {
  if (value && isCompletePresetRange(value, customPreset)) {
    return `${formatPresetDisplayDate(value.from!)} - ${formatPresetDisplayDate(value.to!)}`;
  }

  if (!isRangeOnly && value && value.preset !== customPreset) {
    return options.find((option) => option.value === value.preset)?.label ?? null;
  }

  return null;
}
