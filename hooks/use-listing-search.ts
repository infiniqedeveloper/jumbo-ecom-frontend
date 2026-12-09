import { useCallback } from "react";

type UseListingSearchOptions = {
  search?: string;
  updateListing: (
    key: "search" | "currentPage",
    value: string | number,
  ) => void;
};

export function useListingSearch({
  search = "",
  updateListing,
}: UseListingSearchOptions) {
  const handleSearchChange = useCallback(
    (value: string) => {
      const nextTrimmed = value.trim();
      const prevTrimmed = search.trim();

      updateListing("search", value);

      if (nextTrimmed !== prevTrimmed) {
        updateListing("currentPage", 1);
      }
    },
    [search, updateListing],
  );

  return { handleSearchChange };
}
