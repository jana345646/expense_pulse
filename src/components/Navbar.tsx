"use client";

import { Bell } from "lucide-react";

import { ChevronDown } from "lucide-react";

import { useAuthStore } from "@/stores/useAuthStore";

export default function Navbar() {
  const name = useAuthStore((state) => state.user?.name);

  // split: divides the sentence into words according to the sperator inside it and out them in an array
  // filter(boolean): this will keep the truthy values only in the array , so it will remove any spaces in the middle for example
  // join: will concatenate them together
  // slice: it will take from index zero from the array and index 2 will not be taken

  const getInitials = (name: string) => {
    return name
      .trim()
      .split(" ")
      .filter(Boolean)
      .map((part) => part[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div className="flex items-center justify-between pt-10 mx-6">
      <p className="font-outfit font-medium text-2xl">
        Welcome Back,
        <span className="capitalize ml-2">{name?.split(" ")[0]}</span>
      </p>

      <div className="flex items-center">
        <Bell className="w-6 h-6" />

        <div className="w-5 h-5 rounded-full p-5 ml-4 mr-2 bg-[#FE981E] flex justify-center items-center">
          <p className="text-xl text-white font-outfit">
            {getInitials(name || "")}
          </p>
        </div>
        <p className=" capitalize font-outfit font-medium text-xl mr-1">
          {name?.split(" ")[0]}
        </p>
        <ChevronDown className="w-6 h-6" />
      </div>
    </div>
  );
}
