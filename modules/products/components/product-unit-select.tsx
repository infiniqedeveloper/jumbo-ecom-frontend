"use client";

import { useMemo, useState } from "react";

import InfiniteCustomSelect from "@/components/common/infinite-custom-select";
import type { SelectOption } from "@/components/common/custom-select";
import { formatUnitLabel } from "@/modules/products/helpers/unit-label";
import { useInfiniteUnits } from "@/modules/units/hooks/use-infinite-units";
import { useAuth } from "@/providers/auth-provider";

interface IProps {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  disabled?: boolean;
}

export default function ProductUnitSelect({
  value,
  onChange,
  placeholder,
  disabled = false,
}: IProps) {
  const { isAuthenticated } = useAuth();
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<SelectOption | null>(null);
  const {
    units,
    isLoading,
    isFetchingNextPage,
    hasNextPage,
    fetchNextPage,
  } = useInfiniteUnits(search, isAuthenticated);
  const options = useMemo(() => {
    const seen = new Set<string>();

    return units.flatMap((unit) => {
      if (seen.has(unit.id)) return [];

      seen.add(unit.id);

      return [
        {
          value: unit.id,
          label: formatUnitLabel(unit.name, unit.shortCode),
        },
      ];
    });
  }, [units]);
  const selectedOption =
    options.find((option) => option.value === value) ??
    (selected?.value === value ? selected : null);

  return (
    <InfiniteCustomSelect
      size="sm"
      options={options}
      value={value || null}
      onValueChange={(next) => {
        const option = options.find((item) => item.value === next) ?? null;

        setSelected(option);
        onChange(next ?? "");
      }}
      placeholder={placeholder}
      searchPlaceholder="Search units..."
      onSearchChange={setSearch}
      disabled={disabled}
      hasNextPage={hasNextPage}
      isFetchingNextPage={isFetchingNextPage}
      isLoading={isLoading && options.length === 0}
      selectedOption={selectedOption}
      onLoadMore={() => {
        void fetchNextPage();
      }}
    />
  );
}
