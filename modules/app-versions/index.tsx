"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

import { ROUTES } from "@/constants/routes";
import AppVersionsScreen from "@/modules/app-versions/components/app-versions-screen";
import { useMe } from "@/modules/auth/hooks/use-me";
import DashboardSkeleton from "@/modules/dashboard/components/dashboard-skeleton";
import { useAuth } from "@/providers/auth-provider";

export default function AppVersions() {
  const router = useRouter();
  const { hasToken } = useAuth();
  const { profile, isLoading } = useMe(hasToken);
  const isProfileReady = Boolean(profile) && !isLoading;
  const isSuperAdmin = profile?.role?.slug === "super-admin";

  useEffect(() => {
    if (!isProfileReady) return;

    if (!isSuperAdmin) {
      router.replace(ROUTES.DASHBOARD);
    }
  }, [isProfileReady, isSuperAdmin, router]);

  if (!isProfileReady || !isSuperAdmin) {
    return <DashboardSkeleton shouldLayoutExclude />;
  }

  return <AppVersionsScreen />;
}
