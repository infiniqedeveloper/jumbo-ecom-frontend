export interface ProductImage {
  id: string;
  productId: string;
  originalFileName: string;
  fileName: string;
  filePath: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ProductFeatureHighlight {
  id: string;
  productId: string;
  icon: string;
  shortTitle: string;
  shortDescription: string;
  sortOrder: number;
  isActive: boolean;
  createdBy: string | null;
  updatedBy: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface ProductSpecHighlight {
  id: string;
  productId: string;
  label: string;
  value: string;
  sortOrder: number;
  isActive: boolean;
  createdBy: string | null;
  updatedBy: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface Product {
  id: string;
  productName: string;
  categoryId: string;
  brandId: string | null;
  customerBuyUnitId: string | null;
  adSellUnitId: string | null;
  conversionRate: number | null;
  description: string | null;
  shortDescription: string | null;
  returnRefundPolicy: string | null;
  images: ProductImage[];
  featureHighlights: ProductFeatureHighlight[];
  specHighlights: ProductSpecHighlight[];
  isActive: boolean;
  createdBy: string | null;
  updatedBy: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateProductSpecHighlightRequest {
  label: string;
  value: string;
  sortOrder?: number;
}

export interface CreateProductRequest {
  productName: string;
  categoryId: string;
  customerBuyUnitId?: string;
  adSellUnitId?: string;
  specHighlights?: CreateProductSpecHighlightRequest[];
}

export interface ProductMutationResponse {
  statusCode: number;
  status: boolean;
  message: string;
  data: Product;
}

export interface UpdateProductRequest {
  productName: string;
  categoryId: string;
  customerBuyUnitId?: string;
  adSellUnitId?: string;
  specHighlights: CreateProductSpecHighlightRequest[];
}

export interface ProductVariantsResponse {
  statusCode: number;
  status: boolean;
  message: string;
  data: { id: string }[];
}

export interface ProductImagesResponse {
  statusCode: number;
  status: boolean;
  message: string;
  data: ProductImage[];
}

export type ProductAdjustmentType = "extra" | "lower";

export interface CreateProductVariationAttributeValueRequest {
  value: string;
  adjustmentType: ProductAdjustmentType;
  adjustmentAmount: number;
}

export interface CreateProductVariationAttributeRequest {
  name: string;
  values: CreateProductVariationAttributeValueRequest[];
}

export interface CreateProductVariationAttributesRequest {
  attributes: CreateProductVariationAttributeRequest[];
}

export interface ProductVariationAttributeValue {
  id: string;
  attributeId: string;
  value: string;
  adjustmentType: ProductAdjustmentType;
  adjustmentAmount: number;
  sortOrder: number;
  isActive: boolean;
  createdBy: string | null;
  updatedBy: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface ProductVariationAttribute {
  id: string;
  productId: string;
  name: string;
  sortOrder: number;
  isActive: boolean;
  createdBy: string | null;
  updatedBy: string | null;
  createdAt: string;
  updatedAt: string;
  values: ProductVariationAttributeValue[];
}

export interface ProductVariationAttributesResponse {
  statusCode: number;
  status: boolean;
  message: string;
  data: ProductVariationAttribute[];
}

export interface ProductActionResponse {
  statusCode: number;
  status: boolean;
  message: string;
}
