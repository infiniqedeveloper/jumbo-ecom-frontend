import type {
  CreateProductFilterConfigRequest,
  GetProductFilterAttributeNamesParams,
  GetProductFilterConfigsParams,
  ProductFilterAttributeNamesResponse,
  ProductFilterConfigListResponse,
  ProductFilterConfigMutationResponse,
  ProductFilterListingPreviewResponse,
  UpdateProductFilterConfigRequest,
} from "@/types/product-filter-configs";

import axiosAuth from "./axios-auth";

export const getProductFilterConfigs = async (
  params?: GetProductFilterConfigsParams,
  signal?: AbortSignal,
): Promise<ProductFilterConfigListResponse> => {
  const response = await axiosAuth.get<ProductFilterConfigListResponse>(
    "/product-filter-configs",
    { params, signal },
  );

  return response.data;
};

export const getProductFilterAttributeNames = async (
  params?: GetProductFilterAttributeNamesParams,
  signal?: AbortSignal,
): Promise<ProductFilterAttributeNamesResponse> => {
  const response = await axiosAuth.get<ProductFilterAttributeNamesResponse>(
    "/product-filter-configs/attribute-names",
    { params, signal },
  );

  return response.data;
};

export const getProductFilterListingPreview = async (
  params?: GetProductFilterAttributeNamesParams,
  signal?: AbortSignal,
): Promise<ProductFilterListingPreviewResponse> => {
  const response = await axiosAuth.get<ProductFilterListingPreviewResponse>(
    "/product-filter-configs/listing-preview",
    { params, signal },
  );

  return response.data;
};

export const createProductFilterConfig = async (
  payload: CreateProductFilterConfigRequest,
): Promise<ProductFilterConfigMutationResponse> => {
  const response = await axiosAuth.post<ProductFilterConfigMutationResponse>(
    "/product-filter-configs",
    payload,
  );

  return response.data;
};

export const updateProductFilterConfig = async ({
  id,
  payload,
}: {
  id: string;
  payload: UpdateProductFilterConfigRequest;
}): Promise<ProductFilterConfigMutationResponse> => {
  const response = await axiosAuth.put<ProductFilterConfigMutationResponse>(
    `/product-filter-configs/${id}`,
    payload,
  );

  return response.data;
};

export const deleteProductFilterConfig = async ({
  id,
}: {
  id: string;
}): Promise<ProductFilterConfigMutationResponse> => {
  const response = await axiosAuth.delete<ProductFilterConfigMutationResponse>(
    `/product-filter-configs/${id}`,
  );

  return response.data;
};

export const updateProductFilterConfigStatus = async (
  id: string,
): Promise<ProductFilterConfigMutationResponse> => {
  const response = await axiosAuth.put<ProductFilterConfigMutationResponse>(
    `/product-filter-configs/${id}/status`,
  );

  return response.data;
};
