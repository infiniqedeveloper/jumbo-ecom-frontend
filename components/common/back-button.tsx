"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import ActionButton from "@/components/common/action-button";

interface IProps {
  ariaLabel?: string;
  className?: string;
  onClick?: () => void;
}

export default function BackButton({
  ariaLabel = "Go back",
  className,
  onClick,
}: IProps) {
  const router = useRouter();

  return (
    <ActionButton
      icon={ArrowLeft}
      size="sm"
      shape="rounded"
      variant="ghost"
      onClick={onClick ?? (() => router.back())}
      aria-label={ariaLabel}
      className={className}
      iconClassName="size-5"
    />
  );
}
