"use client";

import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";

export default function ProductDetailMissing() {
  const router = useRouter();

  return (
    <div className="flex min-h-full w-full min-w-0 flex-col items-center justify-center px-4 py-12 text-center sm:py-16">
      <div className="w-full max-w-md rounded-2xl border border-border bg-card px-4 py-8 sm:px-6 sm:py-10">
        <h1 className="text-base font-semibold text-foreground">
          Product unavailable
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          This product could not be loaded. It may have been removed.
        </p>
        <Button
          type="button"
          size="sm"
          onClick={() => router.back()}
          className="mt-5 h-9 w-auto cursor-pointer rounded-lg bg-brand-primary px-4 text-sm text-white hover:bg-brand-primary/90"
        >
          Go Back
        </Button>
      </div>
    </div>
  );
}
