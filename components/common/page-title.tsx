import { cn } from "@/lib/utils";

interface IProps {
  title: string;
  description?: string;
  className?: string;
}

export default function PageTitle({ title, description, className }: IProps) {
  return (
    <div className={cn("min-w-0", className)}>
      <h1 className="text-lg font-semibold tracking-tight text-balance text-foreground sm:text-2xl">
        {title}
      </h1>
      {description ? (
        <p className="mt-1 text-xs text-pretty text-muted-foreground sm:text-sm">
          {description}
        </p>
      ) : null}
    </div>
  );
}
