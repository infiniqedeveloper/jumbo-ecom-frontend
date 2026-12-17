"use client";

import EmptyValue from "@/components/common/empty-value";
import { getBrandImageSources } from "@/modules/brands/helpers/brand-image";
import type { Brand } from "@/types/brands";

import BrandImageCarousel from "./brand-image-carousel";

interface IProps {
  brand: Brand;
}

export default function BrandCell({ brand }: IProps) {
  const hasDescription = Boolean(brand.description?.trim());

  return (
    <div className="flex min-w-0 items-center gap-3 py-1">
      <BrandImageCarousel sources={getBrandImageSources(brand)} alt={brand.name} />
      <div className="min-w-0 flex-1">
        <EmptyValue
          value={brand.name}
          emptyLabel="No name"
          className="block font-semibold whitespace-normal"
        />
        <EmptyValue
          value={hasDescription ? brand.description : ""}
          emptyLabel="No description"
          className="mt-0.5 block text-xs whitespace-normal text-muted-foreground"
        />
      </div>
    </div>
  );
}
