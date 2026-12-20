"use client";

import { useMemo, useState } from "react";

import InfiniteCustomSelect from "@/components/common/infinite-custom-select";
import type { SelectOption } from "@/components/common/custom-select";
import type { OverlayLayer } from "@/components/common/overlay-layer";
import { useInfiniteBrands } from "@/modules/brands/hooks/use-infinite-brands";
import { useAuth } from "@/providers/auth-provider";

interface IProps {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  selectedOption?: SelectOption | null;
  overlayLayer?: OverlayLayer;
}

export default function ProductBrandSelect({
  value,
  onChange,
  disabled = false,
  selectedOption: selectedOptionProp = null,
  overlayLayer,
}: IProps) {
  const { isAuthenticated } = useAuth();
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<SelectOption | null>(null);
  const {
    brands,
    isLoading,
    isFetchingNextPage,
    hasNextPage,
    fetchNextPage,
  } = useInfiniteBrands(search, isAuthenticated);
  const options = useMemo(() => {
    const seen = new Set<string>();

    return brands.flatMap((brand) => {
      if (seen.has(brand.id)) return [];

      seen.add(brand.id);

      return [{ value: brand.id, label: brand.name }];
    });
  }, [brands]);
  const selectedOption =
    options.find((option) => option.value === value) ??
    (selected?.value === value ? selected : null) ??
    (selectedOptionProp?.value === value ? selectedOptionProp : null);

  return (
    <InfiniteCustomSelect
      size="sm"
      isClearable
      options={options}
      value={value || null}
      onValueChange={(next) => {
        const option = options.find((item) => item.value === next) ?? null;

        setSelected(option);
        onChange(next ?? "");
      }}
      placeholder="e.g., Jumbo TMT"
      searchPlaceholder="Search brands..."
      onSearchChange={setSearch}
      disabled={disabled}
      overlayLayer={overlayLayer}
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
