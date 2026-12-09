import type {
  BulkDeleteCategoryImagesRequest,
  BulkDeleteCategoryImagesResponse,
  CategoryImagesResponse,
  CategoryListResponse,
  CategoryMutationResponse,
  CategoryStatisticsResponse,
  CreateCategoryRequest,
  GetCategoriesParams,
} from "@/types/categories";

import axiosAuth from "./axios-auth";

export const getCategories = async (
  params?: GetCategoriesParams,
  signal?: AbortSignal,
): Promise<CategoryListResponse> => {
  const response = await axiosAuth.get<CategoryListResponse>("/categories", {
    params,
    signal,
  });

  return response.data;
};

export const getCategoryStatistics = async (
  signal?: AbortSignal,
): Promise<CategoryStatisticsResponse> => {
  const response = await axiosAuth.get<CategoryStatisticsResponse>(
    "/categories/statistics",
    { signal },
  );

  return response.data;
};

export const createCategory = async (
  payload: CreateCategoryRequest,
): Promise<CategoryMutationResponse> => {
  const response = await axiosAuth.post<CategoryMutationResponse>(
    "/categories",
    payload,
  );

  return response.data;
};

export const updateCategory = async (
  categoryId: string,
  payload: CreateCategoryRequest,
): Promise<CategoryMutationResponse> => {
  const response = await axiosAuth.put<CategoryMutationResponse>(
    `/categories/${categoryId}`,
    payload,
  );

  return response.data;
};

export const deleteCategory = async ({
  id,
}: {
  id: string;
}): Promise<CategoryMutationResponse> => {
  const response = await axiosAuth.delete<CategoryMutationResponse>(
    `/categories/${id}`,
  );

  return response.data;
};

export const updateCategoryStatus = async (
  categoryId: string,
): Promise<CategoryMutationResponse> => {
  const response = await axiosAuth.put<CategoryMutationResponse>(
    `/categories/${categoryId}/status`,
  );

  return response.data;
};

export const uploadCategoryImages = async (
  categoryId: string,
  images: File[],
): Promise<CategoryImagesResponse> => {
  const formData = new FormData();

  images.forEach((image) => {
    formData.append("images", image);
  });

  const response = await axiosAuth.post<CategoryImagesResponse>(
    `/categories/${categoryId}/images`,
    formData,
  );

  return response.data;
};

export const bulkDeleteCategoryImages = async (
  categoryId: string,
  payload: BulkDeleteCategoryImagesRequest,
): Promise<BulkDeleteCategoryImagesResponse> => {
  const response = await axiosAuth.post<BulkDeleteCategoryImagesResponse>(
    `/categories/${categoryId}/images/bulk-delete`,
    payload,
  );

  return response.data;
};
