"use client";

import { useMemo, useState } from "react";

import InfiniteCustomSelect from "@/components/common/infinite-custom-select";
import type { SelectOption } from "@/components/common/custom-select";
import type { OverlayLayer } from "@/components/common/overlay-layer";
import { useInfiniteCategories } from "@/modules/categories/hooks/use-infinite-categories";
import { useAuth } from "@/providers/auth-provider";

interface IProps {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  selectedOption?: SelectOption | null;
  overlayLayer?: OverlayLayer;
}

export default function ProductCategorySelect({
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
    categories,
    isLoading,
    isFetchingNextPage,
    hasNextPage,
    fetchNextPage,
  } = useInfiniteCategories(search, isAuthenticated);
  const options = useMemo(() => {
    const seen = new Set<string>();

    return categories.flatMap((category) => {
      if (seen.has(category.id)) return [];

      seen.add(category.id);

      return [{ value: category.id, label: category.name }];
    });
  }, [categories]);
  const selectedOption =
    options.find((option) => option.value === value) ??
    (selected?.value === value ? selected : null) ??
    (selectedOptionProp?.value === value ? selectedOptionProp : null);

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
      placeholder="e.g., TMT"
      searchPlaceholder="Search categories..."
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
