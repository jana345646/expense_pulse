"use client";

import { useState, useEffect } from "react";
// we use useRouter instead of Link to control the navigation time and to prefetch the page
import { useRouter } from "next/navigation";

interface AuthFlipCardProps {
  children: React.ReactNode;
  // this is the path that we want to navigate to
  targetPath: string;
  flipDirection: "right" | "left";
  buttonText: string;
}

export default function AuthFlipCard({
  children,
  targetPath,
  flipDirection,
  buttonText,
}: AuthFlipCardProps) {
  // this state tells us if the form is flipping right now or not
  const [isFlippingOut, setIsFlippingOut] = useState<boolean>(false);
  const router = useRouter();

  // runs after the first render
  useEffect(() => {
    // load the target page in the background
    router.prefetch(targetPath);
  }, [router, targetPath]);

  const handleFlipNavigation = () => {
    // to avoid clicking on the button multiple times
    if (isFlippingOut) return;
    setIsFlippingOut(true);
    setTimeout(() => {
      router.push(targetPath);
    }, 650);
  };

  return (
    <div
      className={`auth-box w-full max-w-xl lg:flex-1 ${
        isFlippingOut ? `flip-out-${flipDirection}` : ""
      }`}
    >
      <div className="w-full flex flex-col pt-6 px-5 pb-4 bg-white rounded-3xl md:pt-10">
        {children}

        <div className="flex flex-col justify-center gap-3">
          <div className="w-full h-[1px] bg-[#C4C0C0] mt-3"></div>

          <button
            type="button"
            className="font-outfit font-bold text-lg text-[#D47B06] cursor-pointer"
            onClick={handleFlipNavigation}
          >
            {buttonText}
          </button>
        </div>
      </div>
    </div>
  );
}
