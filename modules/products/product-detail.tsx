"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import ProductDetailConversion from "@/modules/products/components/product-detail-conversion";
import ProductDetailHeader from "@/modules/products/components/product-detail-header";
import ProductDetailMissing from "@/modules/products/components/product-detail-missing";
import ProductDetailSkeleton from "@/modules/products/components/product-detail-skeleton";
import ProductDetailTab from "@/modules/products/components/product-detail-tab";
import ProductDetailTabs, {
  type ProductDetailTabValue,
} from "@/modules/products/components/product-detail-tabs";
import ProductDetailVariations from "@/modules/products/components/product-detail-variations";
import {
  clearNewProductFlowStorage,
  NEW_PRODUCT_ID_STORAGE_KEY,
} from "@/modules/products/helpers/product-flow-storage";
import { sortActiveByOrder } from "@/modules/products/helpers/product-detail-display";
import { useProductDetail } from "@/modules/products/hooks/use-product-detail";
import { useProductDetailLookups } from "@/modules/products/hooks/use-product-detail-lookups";
import { useProductVariants } from "@/modules/products/hooks/use-product-variants";
import { useProductVariationAttributes } from "@/modules/products/hooks/use-product-variation-attributes";
import { setLocalStorageItem } from "@/lib/local-storage";
import { useAuth } from "@/providers/auth-provider";

interface IProps {
  productId: string;
}

export default function ProductDetail({ productId }: IProps) {
  const router = useRouter();
  const { isAuthenticated } = useAuth();
  const [tab, setTab] = useState<ProductDetailTabValue>("details");
  const { product, isLoading } = useProductDetail(productId, isAuthenticated);
  const { categoryNames, unitLabels, brandNames } =
    useProductDetailLookups(isAuthenticated);
  const { attributes, isLoading: isLoadingAttributes } =
    useProductVariationAttributes(productId, isAuthenticated);
  const { variants, isLoading: isLoadingVariants } = useProductVariants(
    productId,
    isAuthenticated,
  );

  const handleEdit = () => {
    clearNewProductFlowStorage();
    setLocalStorageItem(NEW_PRODUCT_ID_STORAGE_KEY, productId);
    router.push("/catalog/products/new");
  };

  if (isLoading) {
    return <ProductDetailSkeleton />;
  }

  if (!product) {
    return <ProductDetailMissing />;
  }

  const categoryName = categoryNames.get(product.categoryId) ?? "—";
  const brandName = product.brandId
    ? (brandNames.get(product.brandId) ?? "—")
    : "—";
  const buyUnit = product.customerBuyUnitId
    ? (unitLabels.get(product.customerBuyUnitId) ?? "—")
    : "—";
  const sellUnit = product.adSellUnitId
    ? (unitLabels.get(product.adSellUnitId) ?? "—")
    : "—";
  const variationCount =
    variants.length || sortActiveByOrder(attributes).length;

  return (
    <div className="flex min-h-full w-full min-w-0 flex-col overflow-x-hidden">
      <div className="sticky top-0 z-20 border-b border-border bg-card px-3 pt-3 sm:px-4 lg:px-5">
        <ProductDetailHeader
          title={product.productName}
          isActive={product.isActive}
          onEdit={handleEdit}
        />
        <div className="mt-3">
          <ProductDetailTabs
            value={tab}
            onValueChange={setTab}
            variationCount={variationCount}
          />
        </div>
      </div>
      <div className="flex min-w-0 flex-col p-0">
      {tab === "details" ? (
        <ProductDetailTab
          product={product}
          categoryName={categoryName}
          brandName={brandName}
        />
      ) : null}
      {tab === "variations" ? (
        <ProductDetailVariations
          attributes={attributes}
          variants={variants}
          isLoading={isLoadingAttributes}
          isLoadingVariants={isLoadingVariants}
        />
      ) : null}
      {tab === "conversion" ? (
        <ProductDetailConversion
          product={product}
          buyUnit={buyUnit}
          sellUnit={sellUnit}
        />
      ) : null}
      </div>
    </div>
  );
}
