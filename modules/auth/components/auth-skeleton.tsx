import { Skeleton } from "@/components/ui/skeleton";

export default function AuthSkeleton() {
  return (
    <main className="flex h-dvh min-h-dvh flex-col overflow-hidden bg-background">
      <div className="grid min-h-0 flex-1 grid-cols-1 md:grid-cols-[2fr_3fr]">
        <Skeleton className="h-44 rounded-none sm:h-52 md:h-auto" />
        <div className="flex items-center justify-center bg-card">
          <Skeleton className="h-24 w-40" />
        </div>
      </div>
    </main>
  );
}
