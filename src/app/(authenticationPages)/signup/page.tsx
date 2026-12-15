"use client";

import AuthLayout from "@/components/AuthLayout";

import AuthFlipCard from "@/components/AuthFlipCard";

import { signupSchema, SignupFormData } from "@/schemas/signupSchema";

import { useAuthStore } from "@/stores/useAuthStore";

import { useForm } from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import { useRouter } from "next/navigation";

import { LoaderCircle, Eye, EyeOff } from "lucide-react";

export default function Signup() {
  const router = useRouter();
  const signup = useAuthStore((state) => state.signup);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema),
  });

  const onSubmit = async (formData: SignupFormData) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 400));

      const result = signup({
        email: formData.email,
        name: formData.fullName,
      });

      if (!result.success) {
        setError("root", {
          message: result.error,
        });
        return;
      }

      router.push("/");
    } catch (error) {
      console.error("Signup failed:", error);
    }
  };
  return (
    <AuthLayout>
      <AuthFlipCard
        targetPath="/login"
        flipDirection="left"
        buttonText="Already have an account? login"
      >
        <form
          className="flex flex-col gap-1"
          onSubmit={handleSubmit(onSubmit)}
          noValidate
        >
          <div className="flex flex-col gap-5 mb-3">
            <p className="font-outfit text-[#9090A8] text-xs leading-[10px]">
              GET STARTED IN SECONDS
            </p>

            <p className="font-outfit text-3xl leading-[10px]">
              Create your account
            </p>

            <p className="font-outfit font-normal text-[#85859B] text-sm mb-2">
              Build smarter money habits from day one
            </p>
          </div>
          {errors.root && (
            <span
              role="alert"
              className="text-center text-md mb-2 rounded-xl border border-red-200 bg-red-50 text-red-700 py-3"
            >
              {errors.root.message}
            </span>
          )}
          <div className="flex gap-4 items-center justify-center">
            <div className="felx flex-col">
              <label
                htmlFor="name"
                className="font-outfit text-[#17172F] text-sm"
              >
                Full name
              </label>
              <input
                type="text"
                id="name"
                className="w-3xs font-outfit p-3 rounded-lg bg-[#F7F7FB] border border-[#E9EAF5] text-[#A0A0B4] text-base outline-none my-3 md:text-xs"
                {...register("fullName")}
              />
              {errors.fullName && (
                <p className="text-red-500 text-xs">
                  {errors.fullName.message}
                </p>
              )}
            </div>
            <div className="flex flex-col">
              <label
                htmlFor="email"
                className="font-outfit text-[#17172F] text-sm"
              >
                Email address
              </label>
              <input
                type="email"
                id="email"
                className="w-3xs font-outfit p-3 rounded-lg bg-[#F7F7FB] border border-[#E9EAF5] text-[#A0A0B4] text-base outline-none my-3 md:text-xs"
                placeholder="your.email@expensepulse.com"
                {...register("email")}
              />
              {errors.email && (
                <p className="text-red-500 text-xs">{errors.email.message}</p>
              )}
            </div>
          </div>
          <div className="flex gap-4 items-center justify-center">
            <div className="flex flex-col">
              <label
                htmlFor="password"
                className="font-outfit text-[#17172F] text-sm"
              >
                Password
              </label>
              <input
                type="password"
                id="password"
                className="w-3xs font-outfit p-3 rounded-lg bg-[#F7F7FB] border border-[#E9EAF5] text-[#A0A0B4] text-base outline-none my-3 md:text-xs"
                {...register("password")}
              />
              {errors.password && (
                <p className="text-red-500 text-xs">
                  {errors.password.message}
                </p>
              )}
            </div>
            <div className="flex flex-col">
              <label
                htmlFor="confirm-password"
                className="font-outfit text-[#17172F] text-sm"
              >
                Confirm Password
              </label>
              <input
                type="password"
                id="confirm-password"
                className="w-3xs font-outfit p-3 rounded-lg bg-[#F7F7FB] border border-[#E9EAF5] text-[#A0A0B4] text-base outline-none my-3 md:text-xs"
                {...register("confirmPassword")}
              />
              {errors.confirmPassword && (
                <p className="text-red-500 text-xs">
                  {errors.confirmPassword.message}
                </p>
              )}
            </div>
          </div>

          <button
            className="w-full p-3 rounded-lg bg-[#FF9815] font-bold text-md text-white mt-5 mb-1 cursor-pointer flex justify-center"
            // when we click on it this is the event , so the onsumbit will be rendered
            type="submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <LoaderCircle className="w-5 h-5 animate-spin" />
            ) : (
              "signup"
            )}
          </button>
        </form>
      </AuthFlipCard>
    </AuthLayout>
  );
}
