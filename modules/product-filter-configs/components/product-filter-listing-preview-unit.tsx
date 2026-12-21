"use client";

import { useMemo, useState } from "react";

import CustomMultiSelect from "@/components/common/custom-multi-select";
import InputWrapper from "@/components/common/input-wrapper";
import { toPreviewSelectOptions } from "@/modules/product-filter-configs/helpers/to-preview-select-options";
import { formatUnitLabel } from "@/modules/products/helpers/unit-label";
import { useInfiniteUnits } from "@/modules/units/hooks/use-infinite-units";
import { useAuth } from "@/providers/auth-provider";

interface IProps {
  label: string;
  placeholder: string;
}

export default function ProductFilterListingPreviewUnit({
  label,
  placeholder,
}: IProps) {
  const { isAuthenticated } = useAuth();
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<string[]>([]);
  const { units, isLoading, isFetchingNextPage, hasNextPage, fetchNextPage } =
    useInfiniteUnits(search, isAuthenticated);
  const options = useMemo(
    () =>
      toPreviewSelectOptions(units, (unit) =>
        formatUnitLabel(unit.name, unit.shortCode),
      ),
    [units],
  );

  return (
    <InputWrapper label={label}>
      <CustomMultiSelect
        size="sm"
        overlayLayer="dialog"
        isSearchable
        options={options}
        value={selected}
        onValueChange={setSelected}
        onSearchChange={setSearch}
        placeholder={placeholder}
        searchPlaceholder="Search units..."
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
