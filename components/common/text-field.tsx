"use client";

import type { ChangeEvent } from "react";

import InputWrapper from "@/components/common/input-wrapper";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

interface IProps {
  id: string;
  label: string;
  name?: string;
  defaultValue?: string;
  value?: string;
  onChange?: (value: string) => void;
  multiline?: boolean;
  required?: boolean;
  type?: string;
  autoComplete?: string;
  placeholder?: string;
  error?: string;
  className?: string;
  size?: "default" | "sm";
}

export default function TextField({
  id,
  label,
  name,
  defaultValue,
  value,
  onChange,
  multiline = false,
  required = false,
  type = "text",
  autoComplete,
  placeholder,
  error,
  className,
  size = "default",
}: IProps) {
  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    onChange?.(event.target.value);
  };
  const controlProps =
    value !== undefined
      ? { value, onChange: handleChange }
      : { defaultValue, ...(onChange ? { onChange: handleChange } : {}) };

  return (
    <InputWrapper
      label={required ? `${label} *` : label}
      error={error}
      className={className}
    >
      {multiline ? (
        <Textarea
          id={id}
          name={name}
          required={required}
          placeholder={placeholder}
          autoComplete={autoComplete}
          size={size}
          {...controlProps}
        />
      ) : (
        <Input
          id={id}
          name={name}
          type={type}
          size={size}
          required={required}
          placeholder={placeholder}
          autoComplete={autoComplete}
          {...controlProps}
        />
      )}
    </InputWrapper>
  );
}
