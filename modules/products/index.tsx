"use client";

import { useRouter } from "next/navigation";

import ProductsHeader from "@/modules/products/components/products-header";
import { clearNewProductFlowStorage } from "@/modules/products/helpers/product-flow-storage";

export default function Products() {
  const router = useRouter();

  return (
    <div className="flex min-h-full flex-col gap-4 px-4 py-5 sm:px-6">
      <ProductsHeader
        onAddProduct={() => {
          clearNewProductFlowStorage();
          router.push("/catalog/products/new");
        }}
      />
    </div>
  );
}
