"use client";

import { useQuery } from "@tanstack/react-query";

import { queryKeys } from "@/lib/query-keys";
import { getUser } from "@/services/users";

export function useUser(userId: string, enabled: boolean) {
  const { data, isFetching, isError } = useQuery({
    queryKey: queryKeys.users.detail(userId),
    queryFn: ({ signal }) => getUser(userId, signal),
    enabled: enabled && Boolean(userId),
  });

  return {
    isLoading: enabled ? isFetching : false,
    isError,
    user: data?.data ?? null,
  };
}
