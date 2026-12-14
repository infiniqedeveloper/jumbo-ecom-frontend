"use client";

import { Controller, type Control, type FieldErrors } from "react-hook-form";
import { FileText } from "lucide-react";

import InputWrapper from "@/components/common/input-wrapper";
import RichTextEditor from "@/components/common/rich-text-editor";
import SectionWrapper from "@/components/common/section-wrapper";
import type { ProductDetailsFormValues } from "@/modules/products/helpers/validation-schemas";

interface IProps {
  control: Control<ProductDetailsFormValues>;
  errors: FieldErrors<ProductDetailsFormValues>;
  disabled?: boolean;
}

export default function ProductDescriptionSection({
  control,
  errors,
  disabled = false,
}: IProps) {
  return (
    <SectionWrapper title="Description" icon={FileText}>
      <div className="flex flex-col gap-4 p-4">
        <InputWrapper label="Description" error={errors.description?.message}>
          <Controller
            name="description"
            control={control}
            render={({ field }) => (
              <RichTextEditor
                size="sm"
                value={field.value}
                onChange={field.onChange}
                placeholder="e.g., Full product description for catalog detail pages."
                disabled={disabled}
                invalid={Boolean(errors.description)}
              />
            )}
          />
        </InputWrapper>
        <InputWrapper
          label="Return Refund Policy"
          error={errors.returnRefundPolicy?.message}
        >
          <Controller
            name="returnRefundPolicy"
            control={control}
            render={({ field }) => (
              <RichTextEditor
                size="sm"
                value={field.value}
                onChange={field.onChange}
                placeholder="e.g., Inspect and report damaged items at delivery."
                disabled={disabled}
                invalid={Boolean(errors.returnRefundPolicy)}
              />
            )}
          />
        </InputWrapper>
      </div>
    </SectionWrapper>
  );
}
