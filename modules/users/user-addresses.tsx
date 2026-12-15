"use client";

import { useCallback, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import type { OnChangeFn, SortingState } from "@tanstack/react-table";

import { env } from "@/lib/config";
import ConfirmDeleteUserAddressDialog from "@/modules/users/components/confirm-delete-user-address-dialog";
import UserAddressDetailSheet from "@/modules/users/components/user-address-detail-sheet";
import UserAddressSheet from "@/modules/users/components/user-address-sheet";
import UserAddressesHeader from "@/modules/users/components/user-addresses-header";
import UserAddressesMissing from "@/modules/users/components/user-addresses-missing";
import UserAddressesSkeleton from "@/modules/users/components/user-addresses-skeleton";
import UserAddressesTable from "@/modules/users/components/user-addresses-table";
import { useSetDefaultUserAddress } from "@/modules/users/hooks/use-set-default-user-address";
import { useUser } from "@/modules/users/hooks/use-user";
import { useUserAddresses } from "@/modules/users/hooks/use-user-addresses";
import { useAuth } from "@/providers/auth-provider";
import type {
  UserAddress,
  UserAddressSortBy,
} from "@/types/user-addresses";

interface IProps {
  userId: string;
}

export default function UserAddresses({ userId }: IProps) {
  const router = useRouter();
  const { isAuthenticated } = useAuth();
  const { user, isLoading: isUserLoading, isError } = useUser(
    userId,
    isAuthenticated,
  );
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(env.defaultPageSize);
  const [sortBy, setSortBy] = useState<UserAddressSortBy | undefined>(
    "isDefault",
  );
  const [sortOrder, setSortOrder] = useState<"ASC" | "DESC" | undefined>(
    "DESC",
  );
  const [draft, setDraft] = useState<UserAddress | null | undefined>(undefined);
  const [addressToDelete, setAddressToDelete] = useState<UserAddress | null>(
    null,
  );
  const [detailAddress, setDetailAddress] = useState<UserAddress | null>(null);
  const sorting = useMemo<SortingState>(
    () =>
      sortBy && sortOrder ? [{ id: sortBy, desc: sortOrder === "DESC" }] : [],
    [sortBy, sortOrder],
  );
  const { addresses, total, isLoading } = useUserAddresses(
    {
      page,
      limit: pageSize,
      ...(sortBy && sortOrder ? { sortBy, sortOrder } : {}),
    },
    isAuthenticated,
  );
  const handleSortingChange: OnChangeFn<SortingState> = useCallback(
    (updater) => {
      const next = typeof updater === "function" ? updater(sorting) : updater;
      const active = next[0];

      setSortBy(active ? (active.id as UserAddressSortBy) : undefined);
      setSortOrder(active ? (active.desc ? "DESC" : "ASC") : undefined);
      setPage(1);
    },
    [sorting],
  );
  const { isLoading: isSettingDefault, setDefaultUserAddress } =
    useSetDefaultUserAddress();
  const addressesForUser = useMemo(
    () => addresses.filter((address) => address.userId === userId),
    [addresses, userId],
  );
  const totalForUser =
    addressesForUser.length === addresses.length
      ? total
      : addressesForUser.length;
  const userName = user?.name ?? "User";

  const handleBack = () => {
    router.back();
  };

  if (isUserLoading) {
    return <UserAddressesSkeleton />;
  }

  if (isError || !user) {
    return <UserAddressesMissing />;
  }

  return (
    <div className="flex min-h-full w-full min-w-0 flex-col overflow-x-hidden">
      <div className="sticky top-0 z-20 border-b border-border bg-card px-3 pt-3 sm:px-4 lg:px-5">
        <UserAddressesHeader
          userName={userName}
          title="Addresses"
          description={`Manage addresses for ${userName}.`}
          showAdd
          onBack={handleBack}
          onAdd={() => setDraft(null)}
        />
      </div>

      <div className="min-w-0 px-3 py-4 sm:px-4 lg:px-5">
        <UserAddressesTable
          addresses={addressesForUser}
          loading={isLoading}
          total={totalForUser}
          page={page}
          pageSize={pageSize}
          onPageChange={setPage}
          onPageSizeChange={(size) => {
            setPageSize(size);
            setPage(1);
          }}
          sorting={sorting}
          onSortingChange={handleSortingChange}
          isSettingDefault={isSettingDefault}
          onEdit={(address) => setDraft(address)}
          onDelete={setAddressToDelete}
          onSetDefault={(address) => {
            void setDefaultUserAddress(address.id);
          }}
          onAdd={() => setDraft(null)}
          onOpen={setDetailAddress}
        />
      </div>

      {detailAddress ? (
        <UserAddressDetailSheet
          address={
            addressesForUser.find((item) => item.id === detailAddress.id) ??
            detailAddress
          }
          isSettingDefault={isSettingDefault}
          onSetDefault={() => {
            void setDefaultUserAddress(detailAddress.id);
          }}
          setOpen={(open) => {
            if (!open) setDetailAddress(null);
          }}
        />
      ) : null}

      {draft !== undefined ? (
        <UserAddressSheet
          setOpen={(open) => {
            if (!open) setDraft(undefined);
          }}
          address={draft}
          userName={userName}
          isFirstAddress={totalForUser === 0}
        />
      ) : null}

      {addressToDelete ? (
        <ConfirmDeleteUserAddressDialog
          address={addressToDelete}
          setOpen={(open) => {
            if (!open) setAddressToDelete(null);
          }}
          onDeleted={() => {
            if (addressesForUser.length === 1 && page > 1) {
              setPage(page - 1);
            }
          }}
        />
      ) : null}
    </div>
  );
}
