"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import { ROUTES } from "@/constants/routes";
import { useCollapsible } from "@/hooks/use-collapsible";
import { useMe } from "@/modules/auth/hooks/use-me";
import { useAuth } from "@/providers/auth-provider";

import DashboardSkeleton from "./components/dashboard-skeleton";
import Header from "./components/header";
import Sidebar from "./components/sidebar";

interface IProps {
  children: React.ReactNode;
}

export default function DashboardLayout({ children }: IProps) {
  const router = useRouter();
  const { isCollapsed, setCollapsed } = useCollapsible(false);
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const { hasToken, isInitialized, setAuthProfile } = useAuth();
  const { profile, isLoading } = useMe(hasToken);

  const handleMobileClose = useCallback(() => {
    setIsMobileNavOpen(false);
  }, []);

  useEffect(() => {
    if (isInitialized && !hasToken) {
      router.replace(ROUTES.AUTH.SEND_OTP);
    }
  }, [hasToken, isInitialized, router]);

  useEffect(() => {
    if (isLoading) return;

    setAuthProfile(profile);
  }, [isLoading, profile, setAuthProfile]);

  if (!isInitialized || (hasToken && (isLoading || !profile))) {
    return <DashboardSkeleton />;
  }

  if (!hasToken) {
    return null;
  }

  return (
    <div className="flex h-screen flex-col overflow-hidden">
      <Header onMenuClick={() => setIsMobileNavOpen(true)} />

      <div className="relative flex min-h-0 flex-1 flex-row">
        <Sidebar
          isCollapsed={isCollapsed}
          setIsCollapsed={setCollapsed}
          isMobileOpen={isMobileNavOpen}
          onMobileClose={handleMobileClose}
        />

        <div className="relative z-0 flex min-w-0 flex-1 flex-col overflow-hidden">
          <div className="relative flex min-h-0 min-w-0 flex-1 overflow-hidden border-border">
            <div className="flex min-h-0 min-w-0 flex-1 flex-col overflow-y-auto bg-card">
              {children}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
