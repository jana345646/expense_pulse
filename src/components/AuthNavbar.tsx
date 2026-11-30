import Logo from "./Logo";

export default function AuthNavbar() {
  return (
    <div className="flex justify-between items-center gap-5 bg-[#101039] px-2 pt-6 md:px-10 md:pt-10 lg:px-16">
      <Logo />
      <p className="font-outfit font-normal text-[#9999B7] text-[10px] text-center max-w-[140px] md:text-xs md:max-w-none">
        The modern way to manage your financial flow
      </p>
    </div>
  );
}
