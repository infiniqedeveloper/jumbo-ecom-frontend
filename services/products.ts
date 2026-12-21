import type {
  BulkReplaceProductFeatureHighlightsRequest,
  CreateProductFeatureHighlightRequest,
  CreateProductRequest,
  CreateProductVariationAttributesRequest,
  GetProductsParams,
  ProductActionResponse,
  ProductFeatureHighlightIconAssignment,
  ProductFeatureHighlightMutationResponse,
  ProductVariantGenerateResponse,
  ProductVariantMutationResponse,
  ProductVariantImageAssignment,
  ProductVariantImageBulkDeleteResponse,
  ProductVariantImagesResponse,
  ProductFeatureHighlightsResponse,
  ProductImagesResponse,
  ProductListResponse,
  ProductMutationResponse,
  ProductVariationAttributesResponse,
  ProductVariationAttributeValueImageAssignment,
  ProductVariationAttributeValueImageBulkDeleteResponse,
  ProductVariationAttributeValueImagesResponse,
  ProductVariantsResponse,
  UpdateProductFeatureHighlightRequest,
  UpdateProductRequest,
} from "@/types/products";

import axiosAuth from "./axios-auth";

export const getProducts = async (
  params?: GetProductsParams,
  signal?: AbortSignal,
): Promise<ProductListResponse> => {
  const response = await axiosAuth.get<ProductListResponse>("/products", {
    params,
    signal,
  });

  return response.data;
};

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

export const deleteProduct = async ({
  id,
}: {
  id: string;
}): Promise<ProductMutationResponse> => {
  const response = await axiosAuth.delete<ProductMutationResponse>(
    `/products/${id}`,
  );

  return response.data;
};

export const updateProductStatus = async (
  productId: string,
): Promise<ProductMutationResponse> => {
  const response = await axiosAuth.put<ProductMutationResponse>(
    `/products/${productId}/status`,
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

export const updateProductVariantStatus = async ({
  productId,
  variantId,
}: {
  productId: string;
  variantId: string;
}): Promise<ProductVariantMutationResponse> => {
  const response = await axiosAuth.put<ProductVariantMutationResponse>(
    `/products/${productId}/variants/${variantId}/status`,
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

export const deleteProductVariationAttributes = async (
  productId: string,
): Promise<ProductVariationAttributesResponse> => {
  const response = await axiosAuth.delete<ProductVariationAttributesResponse>(
    `/products/${productId}/variation-attributes`,
  );

  return response.data;
};

export const getProductFeatureHighlights = async (
  productId: string,
): Promise<ProductFeatureHighlightsResponse> => {
  const response = await axiosAuth.get<ProductFeatureHighlightsResponse>(
    `/products/${productId}/feature-highlights`,
  );

  return response.data;
};

export const replaceProductFeatureHighlights = async (
  productId: string,
  payload: BulkReplaceProductFeatureHighlightsRequest,
): Promise<ProductFeatureHighlightsResponse> => {
  const response = await axiosAuth.put<ProductFeatureHighlightsResponse>(
    `/products/${productId}/feature-highlights`,
    payload,
  );

  return response.data;
};

export const createProductFeatureHighlight = async (
  productId: string,
  payload: CreateProductFeatureHighlightRequest,
): Promise<ProductFeatureHighlightMutationResponse> => {
  const formData = new FormData();

  formData.append("icon", payload.icon);
  formData.append("shortTitle", payload.shortTitle);
  formData.append("shortDescription", payload.shortDescription);

  if (payload.sortOrder !== undefined) {
    formData.append("sortOrder", String(payload.sortOrder));
  }

  const response =
    await axiosAuth.post<ProductFeatureHighlightMutationResponse>(
      `/products/${productId}/feature-highlights`,
      formData,
    );

  return response.data;
};

export const uploadProductFeatureHighlightIcons = async (
  productId: string,
  icons: File[],
  assignments: ProductFeatureHighlightIconAssignment[],
): Promise<ProductFeatureHighlightsResponse> => {
  const formData = new FormData();

  icons.forEach((icon) => {
    formData.append("icons", icon);
  });
  formData.append("assignments", JSON.stringify(assignments));

  const response = await axiosAuth.post<ProductFeatureHighlightsResponse>(
    `/products/${productId}/feature-highlights/icons`,
    formData,
  );

  return response.data;
};

export const updateProductFeatureHighlight = async (
  productId: string,
  id: string,
  payload: UpdateProductFeatureHighlightRequest,
): Promise<ProductFeatureHighlightMutationResponse> => {
  const formData = new FormData();

  formData.append("shortTitle", payload.shortTitle);
  formData.append("shortDescription", payload.shortDescription);

  if (payload.icon) {
    formData.append("icon", payload.icon);
  }

  if (payload.sortOrder !== undefined) {
    formData.append("sortOrder", String(payload.sortOrder));
  }

  const response =
    await axiosAuth.put<ProductFeatureHighlightMutationResponse>(
      `/products/${productId}/feature-highlights/${id}`,
      formData,
    );

  return response.data;
};

export const deleteProductFeatureHighlight = async (
  productId: string,
  id: string,
): Promise<ProductFeatureHighlightMutationResponse> => {
  const response =
    await axiosAuth.delete<ProductFeatureHighlightMutationResponse>(
      `/products/${productId}/feature-highlights/${id}`,
    );

  return response.data;
};

export const generateProductVariants = async (
  productId: string,
): Promise<ProductVariantGenerateResponse> => {
  const response = await axiosAuth.post<ProductVariantGenerateResponse>(
    `/products/${productId}/variants`,
  );

  return response.data;
};

export const getProductVariantImages = async (
  productId: string,
): Promise<ProductVariantImagesResponse> => {
  const response = await axiosAuth.get<ProductVariantImagesResponse>(
    `/products/${productId}/variant-images`,
  );

  return response.data;
};

export const uploadProductVariantImages = async (
  productId: string,
  images: File[],
  assignments: ProductVariantImageAssignment[],
): Promise<ProductVariantImagesResponse> => {
  const formData = new FormData();

  images.forEach((image) => {
    formData.append("images", image);
  });
  formData.append("assignments", JSON.stringify(assignments));

  const response = await axiosAuth.post<ProductVariantImagesResponse>(
    `/products/${productId}/variant-images`,
    formData,
  );

  return response.data;
};

export const uploadProductVariationAttributeValueImages = async (
  productId: string,
  images: File[],
  assignments: ProductVariationAttributeValueImageAssignment[],
): Promise<ProductVariationAttributeValueImagesResponse> => {
  const formData = new FormData();

  images.forEach((image) => {
    formData.append("images", image);
  });
  formData.append("assignments", JSON.stringify(assignments));

  const response =
    await axiosAuth.post<ProductVariationAttributeValueImagesResponse>(
      `/products/${productId}/variation-attribute-value-images`,
      formData,
    );

  return response.data;
};

export const deleteProductVariationAttributeValueImages = async (
  productId: string,
  imageIds: string[],
): Promise<ProductVariationAttributeValueImageBulkDeleteResponse> => {
  const response =
    await axiosAuth.post<ProductVariationAttributeValueImageBulkDeleteResponse>(
      `/products/${productId}/variation-attribute-value-images/bulk-delete`,
      { imageIds },
    );

  return response.data;
};

export const deleteProductVariantImages = async (
  productId: string,
  imageIds: string[],
): Promise<ProductVariantImageBulkDeleteResponse> => {
  const response = await axiosAuth.post<ProductVariantImageBulkDeleteResponse>(
    `/products/${productId}/variant-images/bulk-delete`,
    { imageIds },
  );

  return response.data;
};
