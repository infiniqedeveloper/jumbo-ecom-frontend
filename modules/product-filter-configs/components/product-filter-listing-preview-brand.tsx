"use client";

import { useMemo, useState } from "react";

import CustomMultiSelect from "@/components/common/custom-multi-select";
import type { SelectOption } from "@/components/common/custom-select";
import InputWrapper from "@/components/common/input-wrapper";
import { useInfiniteBrands } from "@/modules/brands/hooks/use-infinite-brands";
import { toPreviewSelectOptions } from "@/modules/product-filter-configs/helpers/to-preview-select-options";
import { useAuth } from "@/providers/auth-provider";

interface IProps {
  selectedId?: string | null;
  selectedName?: string | null;
}

export default function ProductFilterListingPreviewBrand({
  selectedId,
  selectedName,
}: IProps) {
  const { isAuthenticated } = useAuth();
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<string[]>(
    selectedId ? [selectedId] : [],
  );
  const { brands, isLoading, isFetchingNextPage, hasNextPage, fetchNextPage } =
    useInfiniteBrands(search, isAuthenticated);
  const options = useMemo(() => {
    const loadedName = brands.find((brand) => brand.id === selectedId)?.name;
    const selectedOption: SelectOption | null = selectedId
      ? {
          value: selectedId,
          label: selectedName || loadedName || "Selected brand",
        }
      : null;

    return toPreviewSelectOptions(
      brands,
      (brand) => brand.name,
      selectedOption,
    );
  }, [brands, selectedId, selectedName]);

  return (
    <InputWrapper label="Brand">
      <CustomMultiSelect
        size="sm"
        overlayLayer="dialog"
        isSearchable
        options={options}
        value={selected}
        onValueChange={setSelected}
        onSearchChange={setSearch}
        placeholder="All Brand"
        searchPlaceholder="Search brands..."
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
