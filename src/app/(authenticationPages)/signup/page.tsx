"use client";

import AuthLayout from "@/components/AuthLayout";

import AuthFlipCard from "@/components/AuthFlipCard";

import { signupSchema, SignupFormData } from "@/schemas/signupSchema";

import { useAuthStore } from "@/stores/useAuthStore";

import { useForm } from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import { useRouter } from "next/navigation";

import { LoaderCircle, Eye, EyeOff } from "lucide-react";

import PasswordInput from "@/components/PasswordInput";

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
          className="flex flex-col max-w-xl w-full"
          onSubmit={handleSubmit(onSubmit)}
          noValidate
        >
          <div className="flex flex-col gap-5 mb-3">
            <p className="font-outfit text-[#9090A8] text-xs">
              GET STARTED IN SECONDS
            </p>

            <p className="font-outfit text-2xl md:text-3xl">
              Create your account
            </p>

            <p className="font-outfit font-normal text-[#85859B] text-sm mb-2">
              Build smarter money habits from day one
            </p>
          </div>
          {errors.root && (
            <span
              role="alert"
              className=" text-base text-center mb-2 p-3 rounded-xl border border-red-200 bg-red-50 text-red-700"
            >
              {errors.root.message}
            </span>
          )}
          <div className="grid grid-cols-1 md:grid-cols-2 md:gap-4">
            <div className="flex flex-col">
              <label
                htmlFor="name"
                className="font-outfit text-[#17172F] text-sm"
              >
                Full name
              </label>
              <input
                type="text"
                id="name"
                className="w-full font-outfit p-3 rounded-lg bg-[#F7F7FB] border border-[#E9EAF5] text-[#A0A0B4] text-base outline-none my-3 md:text-sm"
                {...register("fullName")}
              />
              {errors.fullName && (
                <p className="text-red-500 text-xs h-2">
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
                className="w-full font-outfit p-3 rounded-lg bg-[#F7F7FB] border border-[#E9EAF5] text-[#A0A0B4] text-base outline-none my-3 md:text-sm"
                placeholder="your.email@expensepulse.com"
                {...register("email")}
              />
              {errors.email && (
                <p className="text-red-500 text-xs h-2">
                  {errors.email.message}
                </p>
              )}
            </div>
          </div>
          <div className=" grid grid-cols-1 md:grid-cols-2 md:gap-4">
            <div className="flex flex-col">
              <PasswordInput
                label="Password"
                id="password"
                register={register("password")}
                error={errors.password?.message}
              />
            </div>
            <div className="flex flex-col">
              <PasswordInput
                label="confirmPassword"
                id="confirmPassword"
                register={register("confirmPassword")}
                error={errors.confirmPassword?.message}
              />
            </div>
          </div>

          <button
            className="w-full p-3 rounded-lg bg-[#FF9815] font-bold text-base text-white mt-5 mb-1 cursor-pointer flex justify-center"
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
