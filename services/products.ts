import type {
  CreateProductRequest,
  CreateProductVariationAttributesRequest,
  ProductActionResponse,
  ProductImagesResponse,
  ProductMutationResponse,
  ProductVariationAttributesResponse,
  ProductVariantsResponse,
  UpdateProductRequest,
} from "@/types/products";

import axiosAuth from "./axios-auth";

export const createProduct = async (
  payload: CreateProductRequest,
): Promise<ProductMutationResponse> => {
  const response = await axiosAuth.post<ProductMutationResponse>(
    "/products",
    payload,
  );

  return response.data;
};

export const getProduct = async (
  productId: string,
): Promise<ProductMutationResponse> => {
  const response = await axiosAuth.get<ProductMutationResponse>(
    `/products/${productId}`,
  );

  return response.data;
};

export const updateProduct = async (
  productId: string,
  payload: UpdateProductRequest,
): Promise<ProductMutationResponse> => {
  const response = await axiosAuth.put<ProductMutationResponse>(
    `/products/${productId}`,
    payload,
  );

  return response.data;
};

export const deleteProductImage = async (
  productId: string,
  imageId: string,
): Promise<ProductActionResponse> => {
  const response = await axiosAuth.delete<ProductActionResponse>(
    `/products/${productId}/images/${imageId}`,
  );

  return response.data;
};

export const getProductVariationAttributes = async (
  productId: string,
): Promise<ProductVariationAttributesResponse> => {
  const response = await axiosAuth.get<ProductVariationAttributesResponse>(
    `/products/${productId}/variation-attributes`,
  );

  return response.data;
};

export const getProductVariants = async (
  productId: string,
): Promise<ProductVariantsResponse> => {
  const response = await axiosAuth.get<ProductVariantsResponse>(
    `/products/${productId}/variants`,
  );

  return response.data;
};

export const uploadProductImages = async (
  productId: string,
  images: File[],
): Promise<ProductImagesResponse> => {
  const formData = new FormData();

  images.forEach((image) => {
    formData.append("images", image);
  });

  const response = await axiosAuth.post<ProductImagesResponse>(
    `/products/${productId}/images`,
    formData,
  );

  return response.data;
};

export const replaceProductVariationAttributes = async (
  productId: string,
  payload: CreateProductVariationAttributesRequest,
): Promise<ProductVariationAttributesResponse> => {
  const response = await axiosAuth.post<ProductVariationAttributesResponse>(
    `/products/${productId}/variation-attributes`,
    payload,
  );

  return response.data;
};

export const generateProductVariants = async (
  productId: string,
): Promise<ProductActionResponse> => {
  const response = await axiosAuth.post<ProductActionResponse>(
    `/products/${productId}/variants`,
  );

  return response.data;
};
