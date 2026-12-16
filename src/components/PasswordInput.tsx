"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

// this is a type in react hook form for the object that will be returned from the register function

import { UseFormRegisterReturn } from "react-hook-form";

interface PasswordInputProps {
  label: string;
  id: string;
  register: UseFormRegisterReturn;
  error?: string;
}

export default function PasswordInput({
  label,
  id,
  register,
  error,
}: PasswordInputProps) {
  const [showPassword, setShowPassword] = useState<boolean>(false);

  return (
    <>
      <label
        htmlFor={id}
        className="font-outfit font-normal text-[#17172F] text-sm mt-3"
      >
        {label}
      </label>

      <div className="relative w-full">
        <input
          id={id}
          type={showPassword ? "text" : "password"}
          // this display the properties and the functions that returned from the register function to the element
          {...register}
          className="w-full font-outfit p-3 pr-10 rounded-lg bg-[#F7F7FB] border border-[#E9EAF5] text-[#A0A0B4] text-base outline-none my-3 md:text-sm"
        />

        <button
          type="button"
          onClick={() => setShowPassword((prev) => !prev)}
          aria-label={showPassword ? "Hide password" : "Show password"}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-[#85859B] cursor-pointer"
        >
          {showPassword ? (
            <EyeOff className="w-4 h-4" />
          ) : (
            <Eye className="w-4 h-4" />
          )}
        </button>
      </div>

      {error && <p className="text-red-500 text-xs h-5">{error}</p>}
    </>
  );
}
