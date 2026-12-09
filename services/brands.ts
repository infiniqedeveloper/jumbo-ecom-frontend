import type {
  BrandImagesResponse,
  BrandListResponse,
  BrandMutationResponse,
  BrandStatisticsResponse,
  BulkDeleteBrandImagesRequest,
  BulkDeleteBrandImagesResponse,
  CreateBrandRequest,
  GetBrandsParams,
} from "@/types/brands";

import axiosAuth from "./axios-auth";

export const getBrands = async (
  params?: GetBrandsParams,
  signal?: AbortSignal,
): Promise<BrandListResponse> => {
  const response = await axiosAuth.get<BrandListResponse>("/brands", {
    params,
    signal,
  });

  return response.data;
};

export const getBrandStatistics = async (
  signal?: AbortSignal,
): Promise<BrandStatisticsResponse> => {
  const response = await axiosAuth.get<BrandStatisticsResponse>(
    "/brands/statistics",
    { signal },
  );

  return response.data;
};

export const createBrand = async (
  payload: CreateBrandRequest,
): Promise<BrandMutationResponse> => {
  const response = await axiosAuth.post<BrandMutationResponse>(
    "/brands",
    payload,
  );

  return response.data;
};

export const updateBrand = async (
  brandId: string,
  payload: CreateBrandRequest,
): Promise<BrandMutationResponse> => {
  const response = await axiosAuth.put<BrandMutationResponse>(
    `/brands/${brandId}`,
    payload,
  );

  return response.data;
};

export const deleteBrand = async ({
  id,
}: {
  id: string;
}): Promise<BrandMutationResponse> => {
  const response = await axiosAuth.delete<BrandMutationResponse>(
    `/brands/${id}`,
  );

  return response.data;
};

export const updateBrandStatus = async (
  brandId: string,
): Promise<BrandMutationResponse> => {
  const response = await axiosAuth.put<BrandMutationResponse>(
    `/brands/${brandId}/status`,
  );

  return response.data;
};

export const uploadBrandImages = async (
  brandId: string,
  images: File[],
): Promise<BrandImagesResponse> => {
  const formData = new FormData();

  images.forEach((image) => {
    formData.append("images", image);
  });

  const response = await axiosAuth.post<BrandImagesResponse>(
    `/brands/${brandId}/images`,
    formData,
  );

  return response.data;
};

export const bulkDeleteBrandImages = async (
  brandId: string,
  payload: BulkDeleteBrandImagesRequest,
): Promise<BulkDeleteBrandImagesResponse> => {
  const response = await axiosAuth.post<BulkDeleteBrandImagesResponse>(
    `/brands/${brandId}/images/bulk-delete`,
    payload,
  );

  return response.data;
};
