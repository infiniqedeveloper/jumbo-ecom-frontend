import axios, {
  type AxiosError,
  type AxiosRequestConfig,
  type AxiosResponse,
  type InternalAxiosRequestConfig,
} from "axios";
import { deleteCookie, getCookie, setCookie } from "cookies-next";

import { ROUTES } from "@/constants/routes";
import { apiHeaders, env } from "@/lib/config";
import { refreshToken as refreshTokenRequest } from "@/services/auth";

type QueuedRequest = {
  resolve: (token: string) => void;
  reject: (error: unknown) => void;
};

let isRefreshing = false;
let pendingQueue: QueuedRequest[] = [];

const getCookieSafeOptions = () => {
  const isSecure =
    typeof window !== "undefined" && window.location.protocol === "https:";

  return {
    path: "/",
    secure: isSecure,
    sameSite: "lax" as const,
    maxAge: 60 * 60 * 24 * 7,
  };
};

const clearSessionAndRedirect = () => {
  deleteCookie("accessToken", { path: "/" });
  deleteCookie("refreshToken", { path: "/" });

  if (typeof window !== "undefined") {
    window.location.href = ROUTES.AUTH.SEND_OTP;
  }
};

const flushQueue = (error: unknown, token: string | null) => {
  pendingQueue.forEach(({ resolve, reject }) => {
    if (token) {
      resolve(token);
      return;
    }

    reject(error);
  });

  pendingQueue = [];
};

const retryRequest = (
  originalConfig: AxiosRequestConfig,
  accessToken: string,
): Promise<AxiosResponse> => {
  return axios({
    ...originalConfig,
    headers: {
      ...apiHeaders,
      ...(originalConfig.headers ?? {}),
      Authorization: `Bearer ${accessToken}`,
    },
  });
};

const axiosAuth = axios.create({
  baseURL: env.apiUrl,
  headers: apiHeaders,
  paramsSerializer: {
    indexes: null,
  },
});

axiosAuth.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = getCookie("accessToken");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

axiosAuth.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalConfig = error.config;

    if (error.response?.status !== 401 || !originalConfig) {
      return Promise.reject(error);
    }

    const retryState = originalConfig as AxiosRequestConfig & {
      _retry?: boolean;
    };

    if (retryState._retry) {
      clearSessionAndRedirect();
      return Promise.reject(error);
    }

    if (isRefreshing) {
      return new Promise((resolve, reject) => {
        pendingQueue.push({
          resolve: (token: string) => {
            retryState._retry = true;
            resolve(retryRequest(originalConfig, token));
          },
          reject,
        });
      });
    }

    retryState._retry = true;
    isRefreshing = true;

    try {
      const storedRefreshToken = getCookie("refreshToken");

      if (!storedRefreshToken) {
        throw error;
      }

      const response = await refreshTokenRequest({
        refreshToken: String(storedRefreshToken),
      });
      const accessToken = response.data?.accessToken;
      const nextRefreshToken = response.data?.refreshToken;

      if (!accessToken) {
        throw new Error("Invalid refresh token response");
      }

      const cookieOptions = getCookieSafeOptions();
      setCookie("accessToken", accessToken, cookieOptions);

      if (nextRefreshToken) {
        setCookie("refreshToken", nextRefreshToken, cookieOptions);
      }

      flushQueue(null, accessToken);

      return retryRequest(originalConfig, accessToken);
    } catch (refreshError: unknown) {
      flushQueue(refreshError, null);
      clearSessionAndRedirect();
      return Promise.reject(refreshError);
    } finally {
      isRefreshing = false;
    }
  },
);

export default axiosAuth;
