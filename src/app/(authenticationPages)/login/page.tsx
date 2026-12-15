"use client";

// to destruct from it the functions that we will use to handle the form

import { useForm } from "react-hook-form";

// to navigate to the page automatically without clicking on a link

import { useRouter } from "next/navigation";

import { useAuthStore } from "@/stores/useAuthStore";

import { loginSchema, loginFormData } from "@/schemas/loginSchema";

// to connect the schema with react hook form

import { zodResolver } from "@hookform/resolvers/zod";

import { LoaderCircle, Eye, EyeOff } from "lucide-react";

import { useState } from "react";

import AuthLayout from "@/components/AuthLayout";

import AuthFlipCard from "@/components/AuthFlipCard";

export default function Login() {
  // userouter returns an object with the functions we can use to navigate between the pages

  const router = useRouter();

  // state refers to the whole store

  const login = useAuthStore((state) => state.login);

  // we destruct the functions and the properties from useform hook

  // const we use it to make a variable for each property we destruct it

  // setError is a function by it we can display the errors that we create it in the store

  // errors is a function that holds all the form errors

  // isSubmitting is a boolean value which tell us if the submitting process is doing now or no

  // loginFormData it tells react hook form the structure of the data that must be sent from the form

  // resolver is a property we send it to useform to connect react hook form with zod according to the loginSchema

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<loginFormData>({
    resolver: zodResolver(loginSchema),
  });

  // error is a variable to save any informations about the error in it

  //console.error the error will be displayed in the console only

  // split will divide the email to two pieces in an aarray brfore and after the @

  // we use async to simualte that this function will take time to be rendered

  // setTimeOut don't return a promise and we can't use await without a promise so we cretae a promise with new keyword

  // resolve is a built in function which tells the promise that the function is done and to continue the rest of the code

  const onSubmit = async (formData: loginFormData) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 400));
      const result = login({
        email: formData.email,
        name: formData.email.split("@")[0],
      });

      if (!result.success) {
        // setError takes the error name and the error message

        setError("root", {
          message: result.error,
        });
        // to stop the function here
        return;
      }
      router.push("/");
    } catch (error) {
      console.error("invalid login", error);
    }
  };

  const [showPassword, setShowPassword] = useState(false);

  return (
    <AuthLayout>
      <AuthFlipCard
        targetPath="/signup"
        flipDirection="right"
        buttonText="Create an account"
      >
        <form
          className="flex flex-col"
          onSubmit={handleSubmit(onSubmit)}
          noValidate
        >
          <div className="flex flex-col gap-5 mb-3">
            <p className="font-outfit text-[#9090A8] text-xs leading-[10px]">
              YOUR DASHBOARD IS READY
            </p>

            <p className="font-outfit text-3xl leading-[10px]">
              Let's get you in
            </p>

            <p className="font-outfit font-normal text-[#85859B] text-sm mb-2">
              Pick up right where you left off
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

          <label
            // htmlfor and id to connect the label with the input as when the user clicksa on the label the cursor will be displayed inside the input

            htmlFor="email"
            className="font-outfit text-[#17172F] text-sm"
          >
            Email address
          </label>
          <input
            id="email"
            type="email"
            // ... to can spread the properties that will be returned from the register function (onchange , onblur , name , ref)

            {...register("email")}
            className="w-full font-outfit p-3 rounded-lg bg-[#F7F7FB] border border-[#E9EAF5] text-[#A0A0B4] text-base outline-none my-3 md:text-xs"
            placeholder="your.email@expensepulse.com"
          />
          {errors.email && (
            <p className="text-red-500 text-xs">{errors.email.message}</p>
          )}
          <label
            htmlFor="password"
            className="font-outfit font-normal text-[#17172F] text-sm mt-3"
          >
            Password
          </label>
          <div className="relative w-full">
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              {...register("password")}
              className="w-full font-outfit p-3 pr-10 rounded-lg bg-[#F7F7FB] border border-[#E9EAF5] text-[#A0A0B4] text-base outline-none my-3 md:text-sm"
            />

            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              // for the screen readers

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

          {errors.password && (
            <p className="text-red-500 text-xs">{errors.password.message}</p>
          )}
          <button
            className="w-full p-3 rounded-lg bg-[#FF9815] font-bold text-md text-white mt-5 mb-1 cursor-pointer flex justify-center"
            // when we click on it this is the event , so the onsumbit will be rendered

            type="submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <LoaderCircle className="w-5 h-5 animate-spin" />
            ) : (
              "login"
            )}
          </button>
        </form>
      </AuthFlipCard>
    </AuthLayout>
  );
}
