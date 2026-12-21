import type { SortOrder } from "@/types/base";
import type { Brand } from "@/types/brands";
import type { Category } from "@/types/categories";
import type { Unit } from "@/types/units";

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
  icon: string | null;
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
  category: Category | null;
  brandId: string | null;
  brand: Brand | null;
  customerBuyUnitId: string | null;
  customerBuyUnit: Unit | null;
  adSellUnitId: string | null;
  adSellUnit: Unit | null;
  conversionRate: number | null;
  rate: number | null;
  mrp: number | null;
  discountAmount: number | null;
  description: string | null;
  shortDescription: string | null;
  returnRefundPolicy: string | null;
  images: ProductImage[];
  featureHighlights: ProductFeatureHighlight[];
  specHighlights: ProductSpecHighlight[];
  variationAttributes: ProductVariationAttribute[];
  variants: ProductVariant[];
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
  brandId?: string | null;
  customerBuyUnitId?: string;
  adSellUnitId?: string;
  conversionRate?: number | null;
  rate?: number | null;
  mrp?: number | null;
  shortDescription?: string | null;
  description?: string | null;
  returnRefundPolicy?: string | null;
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
  brandId?: string | null;
  customerBuyUnitId?: string;
  adSellUnitId?: string;
  conversionRate?: number | null;
  rate?: number | null;
  mrp?: number | null;
  shortDescription?: string | null;
  description?: string | null;
  returnRefundPolicy?: string | null;
  specHighlights: CreateProductSpecHighlightRequest[];
}

export interface ProductVariantOption {
  attributeId: string;
  attributeName: string;
  attributeValueId: string;
  value: string;
  hintText: string | null;
  adjustmentType: ProductAdjustmentType;
  adjustmentAmount: number;
}

export interface ProductVariant {
  id: string;
  productId: string;
  name: string;
  options: ProductVariantOption[];
  sku: string;
  isActive: boolean;
  isNew: boolean;
  isRemoved: boolean;
  orderCount: number;
  computedPriceAdjustment: number;
  priceAdjustmentOverride: number | null;
  imageCount: number;
  images: ProductVariantImage[];
  createdBy: string | null;
  updatedBy: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface ProductVariantsResponse {
  statusCode: number;
  status: boolean;
  message: string;
  data: ProductVariant[];
}

export interface ProductVariantMutationResponse {
  statusCode: number;
  status: boolean;
  message: string;
  data: ProductVariant;
}

export interface ProductVariantGenerateResult {
  variants: ProductVariant[];
  created: number;
  kept: number;
  keptInactive: number;
}

export interface ProductVariantGenerateResponse {
  statusCode: number;
  status: boolean;
  message: string;
  data: ProductVariantGenerateResult;
}

export interface ProductVariantImage {
  id: string;
  productId: string;
  variantId: string;
  originalFileName: string;
  fileName: string;
  filePath: string;
  sortOrder: number;
  isActive: boolean;
  createdBy: string | null;
  updatedBy: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface ProductVariantImagesResponse {
  statusCode: number;
  status: boolean;
  message: string;
  data: ProductVariantImage[];
}

export interface ProductVariantImageAssignment {
  variantId: string;
  fileIndex: number;
}

export interface ProductVariantImageBulkDeleteResponse {
  statusCode: number;
  status: boolean;
  message: string;
  data: {
    imageIds: string[];
  };
}

export interface ProductImagesResponse {
  statusCode: number;
  status: boolean;
  message: string;
  data: ProductImage[];
}

export interface ProductFeatureHighlightMutationResponse {
  statusCode: number;
  status: boolean;
  message: string;
  data: ProductFeatureHighlight;
}

export interface ProductFeatureHighlightsResponse {
  statusCode: number;
  status: boolean;
  message: string;
  data: ProductFeatureHighlight[];
}

export interface ProductFeatureHighlightIconAssignment {
  id: string;
  fileIndex: number;
}

export interface BulkProductFeatureHighlightItem {
  id?: string;
  shortTitle: string;
  shortDescription: string;
  sortOrder: number;
}

export interface BulkReplaceProductFeatureHighlightsRequest {
  items: BulkProductFeatureHighlightItem[];
}

export interface CreateProductFeatureHighlightRequest {
  icon: File;
  shortTitle: string;
  shortDescription: string;
  sortOrder?: number;
}

export interface UpdateProductFeatureHighlightRequest {
  icon?: File;
  shortTitle: string;
  shortDescription: string;
  sortOrder?: number;
}

export type ProductAdjustmentType = "extra" | "lower";

export interface CreateProductVariationAttributeValueRequest {
  value: string;
  hintText: string | null;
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

export interface ProductVariationAttributeValueImage {
  id: string;
  productId: string;
  attributeValueId: string;
  originalFileName: string;
  fileName: string;
  filePath: string;
  isActive: boolean;
  createdBy: string | null;
  updatedBy: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface ProductVariationAttributeValue {
  id: string;
  attributeId: string;
  value: string;
  hintText: string | null;
  adjustmentType: ProductAdjustmentType;
  adjustmentAmount: number;
  sortOrder: number;
  image: ProductVariationAttributeValueImage | null;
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

export interface ProductVariationAttributeValueImageAssignment {
  attributeValueId: string;
  fileIndex: number;
}

export interface ProductVariationAttributeValueImagesResponse {
  statusCode: number;
  status: boolean;
  message: string;
  data: ProductVariationAttributeValueImage[];
}

export interface ProductVariationAttributeValueImageBulkDeleteResponse {
  statusCode: number;
  status: boolean;
  message: string;
  data: {
    imageIds: string[];
  };
}

export interface ProductActionResponse {
  statusCode: number;
  status: boolean;
  message: string;
}

export type ProductSortBy =
  | "productName"
  | "categoryId"
  | "isActive"
  | "createdAt"
  | "updatedAt";

export type ProductStatusFilter = "all" | "active" | "inactive";

export interface GetProductsParams {
  page?: number;
  limit?: number;
  search?: string;
  isActive?: boolean;
  sortBy?: ProductSortBy;
  sortOrder?: SortOrder;
  brandIds?: string[];
  categoryIds?: string[];
  adSellUnitIds?: string[];
  customerBuyUnitIds?: string[];
}

export interface ProductListMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface ProductListResponse {
  statusCode: number;
  status: boolean;
  message: string;
  data: Product[];
  meta?: ProductListMeta;
  cached?: boolean;
}

export interface ProductListingState {
  [key: string]: unknown;
  currentPage: number;
  pageSize: number;
  search: string;
  status: ProductStatusFilter;
  sortBy?: ProductSortBy;
  sortOrder?: SortOrder;
}
