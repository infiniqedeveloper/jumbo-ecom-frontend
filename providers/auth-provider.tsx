"use client";

import { createContext, useCallback, useContext, useState } from "react";
import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import { deleteCookie, getCookie, setCookie } from "cookies-next";

import { ROUTES } from "@/constants/routes";
import { writeContactNo } from "@/modules/auth/helpers/contact-storage";
import { logout as logoutRequest } from "@/services/auth";
import type { AuthContextType, AuthRole, AuthTokens, AuthUser } from "@/types/auth";

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const router = useRouter();
  const queryClient = useQueryClient();

  const getCookieSafeOptions = () => {
    const isSecure =
      typeof window !== "undefined" && window.location.protocol === "https:";

    return {
      path: "/",
      secure: isSecure,
      sameSite: "lax" as const,
    };
  };

  const [hasToken, setHasToken] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isInitialized, setIsInitialized] = useState(false);
  const [user, setUser] = useState<AuthUser | null>(null);
  const [userRole, setUserRole] = useState<AuthRole | null>(null);
  const [contactNo, setContactNoState] = useState("");

  if (!isInitialized && typeof window !== "undefined") {
    setHasToken(Boolean(getCookie("accessToken")));
    setIsInitialized(true);
    setIsLoading(false);
  }

  const setContactNo = useCallback((value: string) => {
    setContactNoState(value);
    writeContactNo(value);
  }, []);

  const setAuthProfile = useCallback((profile: AuthUser | null) => {
    setUser(profile);
    setUserRole(profile?.role ?? null);
    setIsAuthenticated(Boolean(profile));
  }, []);

  const login = useCallback(
    (tokens: AuthTokens) => {
      const cookieBaseOptions = getCookieSafeOptions();

      setCookie("accessToken", tokens.accessToken, {
        maxAge: 60 * 60 * 24 * 7,
        ...cookieBaseOptions,
      });

      setCookie("refreshToken", tokens.refreshToken, {
        maxAge: 60 * 60 * 24 * 7,
        ...cookieBaseOptions,
      });

      setHasToken(true);
      router.push(ROUTES.DASHBOARD);
    },
    [router],
  );

  const logout = useCallback(async () => {
    try {
      await logoutRequest();
    } catch {
      // Clear the local session even when the server logout request fails.
    }

    const cookieBaseOptions = getCookieSafeOptions();

    deleteCookie("accessToken", cookieBaseOptions);
    deleteCookie("refreshToken", cookieBaseOptions);
    setHasToken(false);
    setIsAuthenticated(false);
    setUser(null);
    setUserRole(null);
    setContactNo("");
    queryClient.clear();
    router.replace(ROUTES.AUTH.SEND_OTP);
  }, [queryClient, router, setContactNo]);

  return (
    <AuthContext.Provider
      value={{
        contactNo,
        setContactNo,
        hasToken,
        isAuthenticated,
        isLoading,
        isInitialized,
        user,
        userRole,
        setAuthProfile,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);

  if (!ctx) {
    throw new Error("useAuth must be used inside an AuthProvider");
  }

  return ctx;
};
