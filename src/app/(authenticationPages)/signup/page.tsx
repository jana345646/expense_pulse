import AuthLayout from "@/components/AuthLayout";

import AuthFlipCard from "@/components/AuthFlipCard";

export default function Signup() {
  return (
    <AuthLayout>
      <AuthFlipCard
        targetPath="/login"
        flipDirection="left"
        buttonText="Already have an account? login"
      >
        <form className="flex flex-col gap-1">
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
              />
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
              />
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
              />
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
              />
            </div>
          </div>

          <button
            className="w-full p-3 rounded-lg bg-[#FF9815] font-bold text-md text-white mt-5 mb-1 cursor-pointer flex justify-center"
            // when we click on it this is the event , so the onsumbit will be rendered
            type="submit"
          >
            Signup
          </button>
        </form>
      </AuthFlipCard>
    </AuthLayout>
  );
}
