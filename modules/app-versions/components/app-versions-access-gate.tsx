"use client";

import { useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";

import BaseSkeleton from "@/components/common/base-skeleton";
import { ROUTES } from "@/constants/routes";
import { canManageAppVersions } from "@/modules/app-versions/helpers/access";
import { useAuth } from "@/providers/auth-provider";

interface IProps {
  children: ReactNode;
}

export default function AppVersionsAccessGate({ children }: IProps) {
  const router = useRouter();
  const { user, userRole } = useAuth();
  const roleSlug = userRole?.slug ?? user?.role?.slug ?? null;
  const isRoleReady = Boolean(user);
  const isAllowed = canManageAppVersions(roleSlug);

  useEffect(() => {
    if (!isRoleReady) return;

    if (!isAllowed) {
      router.replace(ROUTES.DASHBOARD);
    }
  }, [isAllowed, isRoleReady, router]);

  if (!isRoleReady || !isAllowed) {
    return (
      <div className="flex min-h-full flex-col gap-4 px-4 py-5 sm:px-6">
        <BaseSkeleton variant="heading" />
        <BaseSkeleton variant="rect" className="h-40" />
      </div>
    );
  }

  return children;
}
