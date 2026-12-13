"use client";

import { Fragment } from "react";
import Link from "next/link";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

export interface PageBreadcrumbItem {
  label: string;
  href?: string;
}

interface IProps {
  items: PageBreadcrumbItem[];
  className?: string;
}

export default function PageBreadcrumb({ items, className }: IProps) {
  return (
    <Breadcrumb className="min-w-0">
      <BreadcrumbList className={className ?? "text-xs sm:text-sm"}>
        {items.map((item, index) => {
          const isCurrent = index === items.length - 1;

          return (
            <Fragment key={`${item.label}-${index}`}>
              {index > 0 ? <BreadcrumbSeparator /> : null}
              <BreadcrumbItem className="min-w-0 max-w-full">
                {isCurrent ? (
                  <BreadcrumbPage className="truncate">{item.label}</BreadcrumbPage>
                ) : item.href ? (
                  <BreadcrumbLink
                    className="truncate"
                    render={<Link href={item.href} />}
                  >
                    {item.label}
                  </BreadcrumbLink>
                ) : (
                  <BreadcrumbLink
                    className="truncate hover:text-muted-foreground"
                    render={<span />}
                  >
                    {item.label}
                  </BreadcrumbLink>
                )}
              </BreadcrumbItem>
            </Fragment>
          );
        })}
      </BreadcrumbList>
    </Breadcrumb>
  );
}
