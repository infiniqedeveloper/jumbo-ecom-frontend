"use client";

import { yupResolver } from "@hookform/resolvers/yup";
import { Clock } from "lucide-react";
import { useForm, type Resolver } from "react-hook-form";

import NoData from "@/components/common/no-data";
import { PRODUCT_STEP_FORM_ID } from "@/modules/products/components/product-form-tabs";
import {
  productConversionSchema,
  type ProductConversionFormValues,
} from "@/modules/products/helpers/validation-schemas";

interface IProps {
  onSubmit: () => void;
}

export default function ProductConversionForm({ onSubmit }: IProps) {
  const { handleSubmit } = useForm<ProductConversionFormValues>({
    resolver: yupResolver(productConversionSchema) as unknown as Resolver<ProductConversionFormValues>,
  });

  return (
    <form
      id={PRODUCT_STEP_FORM_ID}
      noValidate
      className="flex min-h-0 flex-1 flex-col"
      onSubmit={(event) => {
        event.preventDefault();
        void handleSubmit(onSubmit)(event);
      }}
    >
      <NoData
        title="Coming Soon"
        description="This page is not available yet."
        icon={Clock}
        className="min-h-0 flex-1"
      />
    </form>
  );
}
