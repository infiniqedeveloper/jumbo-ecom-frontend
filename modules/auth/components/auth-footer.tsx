import Link from "@/components/ui/link";
import { cn } from "@/lib/utils";

interface IProps {
  className?: string;
}

export default function AuthFooter({ className }: IProps) {
  const year = new Date().getFullYear();

  return (
    <footer
      className={cn(
        "relative shrink-0 border-t border-border px-4 py-4 sm:px-6 sm:py-5",
        className,
      )}
    >
      <div className="flex flex-col items-center gap-2.5 text-center text-[11px] text-muted-foreground sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-5 sm:gap-y-1 sm:text-[12px] md:justify-between">
        <p className="inline-flex shrink-0 flex-wrap items-center justify-center gap-x-1.5 gap-y-1 text-muted-foreground">
          <span className="font-medium tabular-nums">
            © {year}{" "}
            <span className="font-semibold text-brand-primary italic">
              Jumbo
            </span>
            . All rights reserved.
          </span>
        </p>

        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 sm:gap-x-6">
          <Link href="#" variant="subtle">
            Privacy Policy
          </Link>
          <Link href="#" variant="subtle">
            Terms of Service
          </Link>
          <Link href="#" variant="subtle">
            Support
          </Link>
        </div>
      </div>
    </footer>
  );
}
