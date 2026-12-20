"use client";

import { useState } from "react";

import CustomMultiSelect from "@/components/common/custom-multi-select";
import InputWrapper from "@/components/common/input-wrapper";

interface IProps {
  name: string;
  values: string[];
}

export default function ProductFilterListingPreviewAttribute({
  name,
  values,
}: IProps) {
  const [selected, setSelected] = useState<string[]>([]);

  return (
    <InputWrapper label={name}>
      {values.length > 0 ? (
        <CustomMultiSelect
          size="sm"
          overlayLayer="dialog"
          isSearchable
          options={values.map((value) => ({ value, label: value }))}
          value={selected}
          onValueChange={setSelected}
          placeholder={`All ${name}`}
          searchPlaceholder={`Search ${name.toLowerCase()}...`}
        />
      ) : (
        <p className="text-sm text-muted-foreground">No values</p>
      )}
    </InputWrapper>
  );
}
