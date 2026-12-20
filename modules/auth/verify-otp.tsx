"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import Link from "@/components/ui/link";
import { ROUTES } from "@/constants/routes";
import { useAuth } from "@/providers/auth-provider";

import VerifyOtpForm from "./components/verify-otp-form";
import VerifyOtpSkeleton from "./components/verify-otp-skeleton";
import { readContactNo } from "./helpers/contact-storage";
import { formatIndianContactHidden } from "./helpers/format-contact";

export default function VerifyOtp() {
  const router = useRouter();
  const { contactNo, setContactNo } = useAuth();
  const [resolvedContactNo, setResolvedContactNo] = useState("");
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const nextContactNo = contactNo || readContactNo();

    if (!nextContactNo) {
      router.replace(ROUTES.AUTH.SEND_OTP);
      return;
    }

    if (nextContactNo !== contactNo) {
      setContactNo(nextContactNo);
    }

    setResolvedContactNo(nextContactNo);
    setIsReady(true);
  }, [contactNo, router, setContactNo]);

  if (!isReady || !resolvedContactNo) {
    return <VerifyOtpSkeleton />;
  }

  return (
    <div className="flex w-full min-w-0 flex-col">
      <div className="mb-6 flex flex-col gap-2 text-center sm:mb-8">
        <h1 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
          Enter verification code
        </h1>
        <p className="break-words text-xs leading-5 text-muted-foreground sm:text-sm">
          We sent a 6-digit code to{" "}
          <span className="font-medium text-foreground">
            {formatIndianContactHidden(resolvedContactNo)}
          </span>
          .{" "}
          <Link
            href={ROUTES.AUTH.SEND_OTP}
            variant="underline"
            className="text-brand-primary hover:border-brand-primary hover:text-brand-primary"
          >
            Change
          </Link>
        </p>
      </div>

      <VerifyOtpForm contactNo={resolvedContactNo} />
    </div>
  );
}
