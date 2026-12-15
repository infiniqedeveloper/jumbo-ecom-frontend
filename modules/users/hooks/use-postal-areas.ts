"use client";

import { useQuery } from "@tanstack/react-query";

import { getPostalLocation } from "@/services/postal";

export function usePostalAreas(pincode: string) {
  const canLookup = /^\d{6}$/.test(pincode);
  const { data, isFetching } = useQuery({
    queryKey: ["postal-location", pincode],
    queryFn: ({ signal }) => getPostalLocation(pincode, signal),
    enabled: canLookup,
    retry: 1,
    staleTime: 24 * 60 * 60 * 1000,
  });

  return {
    isLoading: canLookup ? isFetching : false,
    areas: data ?? [],
  };
}
