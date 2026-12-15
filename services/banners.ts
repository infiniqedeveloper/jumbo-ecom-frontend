import type {
  BannerListResponse,
  BannerMutationResponse,
  BannerReorderResponse,
  GetBannersParams,
  ReorderBannerItem,
  SaveBannerPayload,
} from "@/types/banners";

import axiosAuth from "./axios-auth";

function toBannerFormData(payload: SaveBannerPayload) {
  const formData = new FormData();

  formData.append("name", payload.name);

  if (payload.image) {
    formData.append("image", payload.image);
  }

  if (typeof payload.sortOrder === "number") {
    formData.append("sortOrder", String(payload.sortOrder));
  }

  return formData;
}

export const getBanners = async (
  params?: GetBannersParams,
  signal?: AbortSignal,
): Promise<BannerListResponse> => {
  const response = await axiosAuth.get<BannerListResponse>("/banners", {
    params,
    signal,
  });

  return response.data;
};

export const getBanner = async (
  bannerId: string,
  signal?: AbortSignal,
): Promise<BannerMutationResponse> => {
  const response = await axiosAuth.get<BannerMutationResponse>(
    `/banners/${bannerId}`,
    { signal },
  );

  return response.data;
};

export const createBanner = async (
  payload: SaveBannerPayload,
): Promise<BannerMutationResponse> => {
  const response = await axiosAuth.post<BannerMutationResponse>(
    "/banners",
    toBannerFormData(payload),
  );

  return response.data;
};

export const updateBanner = async (
  bannerId: string,
  payload: SaveBannerPayload,
): Promise<BannerMutationResponse> => {
  const response = await axiosAuth.put<BannerMutationResponse>(
    `/banners/${bannerId}`,
    toBannerFormData(payload),
  );

  return response.data;
};

export const deleteBanner = async ({
  id,
}: {
  id: string;
}): Promise<BannerMutationResponse> => {
  const response = await axiosAuth.delete<BannerMutationResponse>(
    `/banners/${id}`,
  );

  return response.data;
};

export const updateBannerStatus = async (
  bannerId: string,
): Promise<BannerMutationResponse> => {
  const response = await axiosAuth.put<BannerMutationResponse>(
    `/banners/${bannerId}/status`,
  );

  return response.data;
};

export const reorderBanners = async (
  items: ReorderBannerItem[],
): Promise<BannerReorderResponse> => {
  const response = await axiosAuth.put<BannerReorderResponse>(
    "/banners/reorder",
    { items },
  );

  return response.data;
};
