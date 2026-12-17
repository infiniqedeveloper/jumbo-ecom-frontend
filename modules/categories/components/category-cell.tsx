"use client";

import EmptyValue from "@/components/common/empty-value";
import { getCategoryImageSources } from "@/modules/categories/helpers/category-image";
import type { Category } from "@/types/categories";

import CategoryImageCarousel from "./category-image-carousel";
import CategorySoonFlag from "./category-soon-flag";

interface IProps {
  category: Category;
}

export default function CategoryCell({ category }: IProps) {
  const hasDescription = Boolean(category.description?.trim());

  return (
    <div className="flex min-w-0 items-center gap-3 py-1">
      <div className="relative shrink-0 overflow-visible pl-1">
        <CategoryImageCarousel
          sources={getCategoryImageSources(category)}
          alt={category.name}
        />
        {category.isComingSoon ? <CategorySoonFlag /> : null}
      </div>
      <div className="min-w-0 flex-1">
        <EmptyValue
          value={category.name}
          emptyLabel="No name"
          className="block font-semibold whitespace-normal"
        />
        <EmptyValue
          value={hasDescription ? category.description : ""}
          emptyLabel="No description"
          className="mt-0.5 block text-xs whitespace-normal text-muted-foreground"
        />
      </div>
    </div>
  );
}
