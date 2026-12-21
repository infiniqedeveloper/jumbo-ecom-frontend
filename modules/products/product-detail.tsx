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
import { clearNewProductFlowStorage } from "@/modules/products/helpers/product-flow-storage";
import { sortActiveByOrder } from "@/modules/products/helpers/product-detail-display";
import { getLiveProductVariants } from "@/modules/products/helpers/variation-attributes";
import { formatUnitLabel } from "@/modules/products/helpers/unit-label";
import { useProductDetail } from "@/modules/products/hooks/use-product-detail";
import { useAuth } from "@/providers/auth-provider";

interface IProps {
  productId: string;
}

export default function ProductDetail({ productId }: IProps) {
  const router = useRouter();
  const { isAuthenticated } = useAuth();
  const [tab, setTab] = useState<ProductDetailTabValue>("details");
  const { product, isLoading } = useProductDetail(productId, isAuthenticated);

  const handleEdit = () => {
    clearNewProductFlowStorage();
    router.push(`/catalog/products/${productId}/edit`);
  };

  if (isLoading) {
    return <ProductDetailSkeleton />;
  }

  if (!product) {
    return <ProductDetailMissing />;
  }

  const buyUnit = product.customerBuyUnit
    ? formatUnitLabel(
        product.customerBuyUnit.name,
        product.customerBuyUnit.shortCode,
      )
    : "";
  const sellUnit = product.adSellUnit
    ? formatUnitLabel(product.adSellUnit.name, product.adSellUnit.shortCode)
    : "";
  const attributes = product.variationAttributes ?? [];
  const variants = product.variants ?? [];
  const liveAttributes = sortActiveByOrder(attributes);
  const liveVariants = getLiveProductVariants(variants);
  const variationCount = liveVariants.length || liveAttributes.length;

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
        <ProductDetailTab product={product} />
      ) : null}
      {tab === "variations" ? (
        <ProductDetailVariations
          productId={productId}
          attributes={attributes}
          variants={variants}
          isLoading={false}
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
