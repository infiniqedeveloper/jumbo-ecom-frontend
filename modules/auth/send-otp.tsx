"use client";

import { yupResolver } from "@hookform/resolvers/yup";
import { FieldValues, useForm } from "react-hook-form";

import InputWrapper from "@/components/common/input-wrapper";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/providers/auth-provider";

import { sendOtpSchema } from "./helpers/validation-schemas";
import { useSendOtp } from "./hooks/use-send-otp";

export default function SendOtp() {
  const { contactNo, setContactNo } = useAuth();
  const { sendOtp, isLoading } = useSendOtp({ showSuccessToast: false });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(sendOtpSchema),
    defaultValues: {
      contactNo,
    },
  });

  const onSubmit = async (data: FieldValues) => {
    if (isLoading) return;

    const nextContactNo = String(data.contactNo ?? "");
    setContactNo(nextContactNo);

    try {
      await sendOtp({ contactNo: nextContactNo });
    } catch {
      // Toast is handled in useSendOtp.
    }
  };

  return (
    <form
      className="mx-auto flex w-full min-w-0 max-w-[420px] flex-col"
      onSubmit={handleSubmit(onSubmit)}
    >
      <div className="mb-6 flex flex-col gap-2 text-center sm:mb-8">
        <h1 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
          Login to your account
        </h1>
        <p className="text-xs leading-5 text-muted-foreground sm:text-sm">
          Enter your contact number to login to your account
        </p>
      </div>

      <InputWrapper
        label="Contact Number"
        error={
          typeof errors.contactNo?.message === "string"
            ? errors.contactNo.message
            : undefined
        }
      >
        <Input
          id="contactNo"
          type="tel"
          inputMode="numeric"
          autoComplete="tel"
          maxLength={10}
          placeholder="e.g., 9876543210"
          {...register("contactNo")}
        />
      </InputWrapper>

      <Button
        type="submit"
        isLoading={isLoading}
        className="mt-4 h-10 w-full rounded-[10px] text-sm shadow-none sm:mt-5"
      >
        Continue
      </Button>
    </form>
  );
}
