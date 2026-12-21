"use client";

import { useMemo, useState } from "react";

import CustomMultiSelect from "@/components/common/custom-multi-select";
import type { SelectOption } from "@/components/common/custom-select";
import InputWrapper from "@/components/common/input-wrapper";
import { useInfiniteCategories } from "@/modules/categories/hooks/use-infinite-categories";
import { toPreviewSelectOptions } from "@/modules/product-filter-configs/helpers/to-preview-select-options";
import { useAuth } from "@/providers/auth-provider";

interface IProps {
  selectedId?: string | null;
  selectedName?: string | null;
}

export default function ProductFilterListingPreviewCategory({
  selectedId,
  selectedName,
}: IProps) {
  const { isAuthenticated } = useAuth();
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<string[]>(
    selectedId ? [selectedId] : [],
  );
  const {
    categories,
    isLoading,
    isFetchingNextPage,
    hasNextPage,
    fetchNextPage,
  } = useInfiniteCategories(search, isAuthenticated);
  const options = useMemo(() => {
    const loadedName = categories.find(
      (category) => category.id === selectedId,
    )?.name;
    const selectedOption: SelectOption | null = selectedId
      ? {
          value: selectedId,
          label: selectedName || loadedName || "Selected category",
        }
      : null;

    return toPreviewSelectOptions(
      categories,
      (category) => category.name,
      selectedOption,
    );
  }, [categories, selectedId, selectedName]);

  return (
    <InputWrapper label="Category">
      <CustomMultiSelect
        size="sm"
        overlayLayer="dialog"
        isSearchable
        options={options}
        value={selected}
        onValueChange={setSelected}
        onSearchChange={setSearch}
        placeholder="All Category"
        searchPlaceholder="Search categories..."
        hasNextPage={hasNextPage}
        isFetchingNextPage={isFetchingNextPage}
        isLoading={isLoading && options.length === 0}
        onLoadMore={() => {
          void fetchNextPage();
        }}
      />
    </InputWrapper>
  );
}
