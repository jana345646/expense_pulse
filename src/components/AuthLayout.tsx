//this is a component in next that make automatic optimization to the image to avoid the low performance of the website due to it's original space ,and make automatic lazy loading

import Image from "next/image";

// we create this type to make js know that the props that is an object by default inside it there is a property called children and it's type is react.reactnode
//  if we write it in the function only ts will make an error as it will understands that the whole types of the props object is react.react node

type AuthLayoutProps = {
  heroTitle: string;
  badgeText: string;
  cardTitle: string;
  cardSubTitle: string;
  children: React.ReactNode;
};

export default function AuthLayout({
  heroTitle,
  badgeText,
  cardTitle,
  cardSubTitle,
  children,
}: AuthLayoutProps) {
  return (
    <div className="w-full h-full flex flex-col items-center gap-10 px-4 pt-8 pb-10 bg-[#101039] md:flex-row md:pt-13 lg:flex-row lg:items-start lg:justify-between lg:gap-8 lg:px-14">
      <div className="w-full max-w-xl flex flex-col gap-5 md:gap-7 lg:flex-1">
        <p className="font-outfit font-normal text-[#A5A5BD] text-xs">
          SMART INSIGHTS, ZERO COMPLEXITY
        </p>
        <p className="font-outfit font-normal text-4xl text-white md:text-6xl lg:text-7xl">
          {heroTitle}
        </p>

        <div className="relative w-full max-w-[584px] h-[200px] md:h-[240px] hidden md:block">
          <Image
            src="/rotatingRing.png"
            // to take the whole width , and height of the parent , == to absolute

            fill
            // to avoid the image from destructing

            className="object-contain"
            alt="Rotating orange ring"
          />

          <div className="w-[200px] flex flex-col bg-white rounded-2xl p-4 -rotate-[7deg] absolute bottom-1 left-1 md:w-[230px] md:p-5">
            <p className="font-outfit font-normal text-[#77778F] text-xs">
              Financial Overview
            </p>
            <p className="font-outfit font-normal text-[#17172F] text-base md:text-xl">
              Total wealth secured
            </p>
          </div>

          <div className="w-[118px] flex flex-col bg-[#FF9815] rounded-xl p-4 rotate-[8deg] absolute top-2 right-2 md:right-6">
            <p className="font-outfit font-normal text-[#17172F] text-2xl">
              +10.2%
            </p>
            <p className="font-outfit font-thin text-[#17172F] text-[10.5px]">
              A little momentum
            </p>
          </div>
        </div>
        <p className="font-outfit font-normal text-[#A5A5BD] text-sm hidden md:block">
          Clarity in every transaction, confidence in every move
        </p>
      </div>
      <div className="w-full max-w-xl flex flex-col pt-6 px-5 bg-white rounded-3xl gap-5 md:pt-10 md:px-10 lg:flex-1 lg:min-w-0">
        <div className="flex flex-col gap-2">
          <p className="font-outfit font-normal text-[#9090A8] text-xs leading-[10px]">
            {badgeText}
          </p>
          <p className="font-outfit font-normal text-[#17172F] text-2xl leading-[30px] mb-2 md:text-3xl">
            {cardTitle}
          </p>
          <p className="font-outfit font-normal text-[#85859B] text-sm mb-2">
            {cardSubTitle}
          </p>
        </div>
        {children}
      </div>
    </div>
  );
}
