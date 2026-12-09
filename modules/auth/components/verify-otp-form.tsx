"use client";

import { useEffect, useState } from "react";
import { yupResolver } from "@hookform/resolvers/yup";
import { REGEXP_ONLY_DIGITS } from "input-otp";
import { Controller, FieldValues, useForm } from "react-hook-form";

import InputWrapper from "@/components/common/input-wrapper";
import { Button } from "@/components/ui/button";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { LinkButton } from "@/components/ui/link";
import { cn } from "@/lib/utils";

import { verifyOtpSchema } from "../helpers/validation-schemas";
import { useSendOtp } from "../hooks/use-send-otp";
import { useVerifyOtp } from "../hooks/use-verify-otp";

const OTP_LENGTH = 6;

const otpSlotClassName = cn(
  "size-8 rounded-lg border border-border bg-background text-sm font-medium text-foreground shadow-none first:rounded-lg first:border-l last:rounded-lg sm:size-11 sm:text-lg md:size-12 md:text-xl",
  "data-[active=true]:border-brand-primary data-[active=true]:ring-0 data-[active=true]:ring-transparent",
);

const otpGroupClassName = "gap-1 shadow-none sm:gap-2 md:gap-2.5";

interface IProps {
  contactNo: string;
}

export default function VerifyOtpForm({ contactNo }: IProps) {
  const { verifyOtp, isLoading } = useVerifyOtp();
  const { sendOtp, isLoading: isSendingOtp } = useSendOtp({
    showSuccessToast: false,
  });
  const [timeLeft, setTimeLeft] = useState(30);
  const [canResend, setCanResend] = useState(false);

  const {
    control,
    handleSubmit,
    resetField,
    formState: { errors },
    watch,
  } = useForm({
    resolver: yupResolver(verifyOtpSchema),
    defaultValues: {
      otp: "",
    },
  });

  const otp = String(watch("otp") ?? "");

  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    }

    setCanResend(true);
  }, [timeLeft]);

  const onSubmit = async (data: FieldValues) => {
    const otpValue = String(data.otp ?? "");

    if (otpValue.length !== OTP_LENGTH || !contactNo || isLoading) return;

    try {
      await verifyOtp({ contactNo, otp: otpValue });
    } catch {
      // Toast is handled in useVerifyOtp.
    }
  };

  const handleResend = async () => {
    if (!contactNo || isSendingOtp || !canResend) return;

    try {
      const response = await sendOtp({ contactNo });

      if (response?.status) {
        resetField("otp");
        setTimeLeft(30);
        setCanResend(false);
      }
    } catch {
      // Toast is handled in useSendOtp.
    }
  };

  return (
    <form
      className="flex w-full min-w-0 flex-col items-stretch"
      onSubmit={handleSubmit(onSubmit)}
    >
      <InputWrapper
        className="w-full"
        error={
          typeof errors.otp?.message === "string"
            ? errors.otp.message
            : undefined
        }
      >
        <Controller
          name="otp"
          control={control}
          render={({ field }) => (
            <InputOTP
              autoFocus
              maxLength={OTP_LENGTH}
              value={field.value}
              onChange={(value: string) =>
                field.onChange(value.replace(/\D/g, ""))
              }
              onComplete={() => {
                void handleSubmit(onSubmit)();
              }}
              onBlur={field.onBlur}
              inputMode="numeric"
              pattern={REGEXP_ONLY_DIGITS}
              containerClassName="w-full justify-center"
              aria-invalid={Boolean(errors.otp)}
              disabled={isLoading}
            >
              <InputOTPGroup className={otpGroupClassName}>
                <InputOTPSlot index={0} className={otpSlotClassName} />
                <InputOTPSlot index={1} className={otpSlotClassName} />
              </InputOTPGroup>
              <InputOTPSeparator className="mx-0.5 text-muted-foreground" />
              <InputOTPGroup className={otpGroupClassName}>
                <InputOTPSlot index={2} className={otpSlotClassName} />
                <InputOTPSlot index={3} className={otpSlotClassName} />
              </InputOTPGroup>
              <InputOTPSeparator className="mx-0.5 text-muted-foreground" />
              <InputOTPGroup className={otpGroupClassName}>
                <InputOTPSlot index={4} className={otpSlotClassName} />
                <InputOTPSlot index={5} className={otpSlotClassName} />
              </InputOTPGroup>
            </InputOTP>
          )}
        />
      </InputWrapper>

      <p className="mt-5 text-center text-xs leading-5 text-muted-foreground sm:mt-6 sm:text-sm">
        Didn&apos;t receive the code?{" "}
        <LinkButton
          type="button"
          variant="underline"
          onClick={() => {
            void handleResend();
          }}
          disabled={!canResend || isSendingOtp}
          className="text-brand-primary hover:border-brand-primary hover:text-brand-primary"
        >
          {canResend ? "Resend" : `Resend in ${timeLeft}s`}
        </LinkButton>
      </p>

      <Button
        type="submit"
        isLoading={isLoading}
        disabled={otp.length !== OTP_LENGTH}
        className="mt-6 h-11 rounded-[10px] text-base shadow-none sm:mt-8 sm:h-[50px] sm:text-lg"
      >
        Continue
      </Button>
    </form>
  );
}
