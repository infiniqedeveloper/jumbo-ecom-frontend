import { Info } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface IProps {
  title?: string;
  children: ReactNode;
  className?: string;
}

export default function InfoNote({ title, children, className }: IProps) {
  return (
    <div
      role="note"
      className={cn(
        "rounded-lg border border-brand-accent/35 bg-brand-accent-light/45 px-3 py-2.5",
        className,
      )}
    >
      <div className="flex items-start gap-2">
        <Info
          className="mt-0.5 size-5 shrink-0 text-brand-accent animate-bounce [animation-duration:1.1s] motion-reduce:animate-none"
          aria-hidden="true"
        />
        <div className="min-w-0">
          {title ? (
            <p className="text-xs font-semibold text-foreground">{title}</p>
          ) : null}
          <div
            className={cn(
              "text-xs leading-5 text-muted-foreground",
              title && "mt-0.5",
            )}
          >
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
