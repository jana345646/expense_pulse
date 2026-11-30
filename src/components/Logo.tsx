export default function Logo() {
  return (
    <div className="flex items-center gap-2 md:gap-3">
      <div className="w-10 h-10 shrink-0 rounded-xl bg-[#FE981E] relative flex items-center justify-center md:w-12 md:h-12 md:rounded-2xl">
        <p className="text-white font-bold text-xl z-10 font-outfit md:text-3xl">
          E
        </p>
        <div className="w-5 h-5 rounded-tr-lg rounded-bl-xl bg-[#FFBB6A] absolute bottom-0 left-0 md:w-7 md:h-7 md:rounded-tr-xl md:rounded-bl-2xl"></div>
      </div>
      <p className="text-white font-outfit font-medium text-base leading-none tracking-tight md:text-xl">
        ExpensePulse
      </p>
    </div>
  );
}
