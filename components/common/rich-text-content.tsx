"use client";

import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

import { hasRichTextContent } from "./helpers/rich-text-content";

interface IProps {
  html?: string | null;
  className?: string;
  emptyFallback?: ReactNode;
}

const contentClassName = cn(
  "text-sm leading-relaxed text-muted-foreground",
  "[&_ul]:my-1 [&_ul]:list-disc [&_ul]:pl-4",
  "[&_ol]:my-1 [&_ol]:list-decimal [&_ol]:pl-4",
  "[&_p]:my-0.5 [&_p:empty]:hidden",
  "[&_strong]:font-semibold [&_strong]:text-foreground",
  "[&_a]:text-brand-primary [&_a]:underline",
);

export default function RichTextContent({
  html,
  className,
  emptyFallback = "No content",
}: IProps) {
  if (!hasRichTextContent(html)) {
    return (
      <span className={cn("text-sm", className, "text-muted-foreground")}>
        {emptyFallback}
      </span>
    );
  }

  return (
    <div
      className={cn(contentClassName, className)}
      dangerouslySetInnerHTML={{ __html: html ?? "" }}
    />
  );
}
