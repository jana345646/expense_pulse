"use client";

import { useState } from "react";

import { Bell, ChevronDown } from "lucide-react";

import { useAuthStore } from "@/stores/useAuthStore";

import { useNotificationStore } from "@/stores/useNotificationStore";

import NotificationMenue from "./NotificationMenue";

export default function Navbar() {
  // we use this syntyax as we destruct it from a type inside the store not a property inside the store directly
  const name = useAuthStore((state) => state.user?.name);
  const email = useAuthStore((state) => state.user?.email);
  const { notifications } = useNotificationStore();

  const [isOpen, setIsOpen] = useState<boolean>(false);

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

  // to calculate the number of the unreaded notifications

  const unRead = notifications.filter(
    // if the email of the user === the notification userEmail
    (notification) => notification.userEmail === email && !notification.isRead,
  ).length;

  return (
    <div className="flex items-center justify-between pt-10 mx-6">
      <p className="font-outfit font-medium text-2xl">
        Welcome Back,
        <span className="capitalize ml-2">{name?.split(" ")[0]}</span>
      </p>

      <div className="flex items-center">
        <div className="relative cursor-pointer">
          {unRead > 0 && (
            <span className="absolute bottom-3 left-3 text-white text-xs bg-[#FE981E] rounded-full w-4 h-4 flex justify-center items-center">
              {unRead}
            </span>
          )}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center gap-2 cursor-pointer"
          >
            <Bell className="w-6 h-6" />
            {/* overflow-hidden when the width become 0 the element will be hidden to avoid it from being diplayed "it will hide any element if it is more than it's width"
              transition-all this make the transition to be happened smoothly , all to be done on all the css properties max-w
            */}
            <p
              className={`overflow-hidden font-outfit font-semibold text-[#13133F] text-lg transition-all duration-500 ease-linear ${
                isOpen ? "max-w-[150px]" : "max-w-0"
              }`}
            >
              Notifications
            </p>
          </button>

          <div className="absolute right-0 top-10 shadow-lg rounded-xl">
            {isOpen && (
              <NotificationMenue
                setIsOpen={() => setIsOpen(false)}
                unRead={unRead}
              />
            )}
          </div>
        </div>

        <div className="w-5 h-5 rounded-full p-4 ml-4 mr-2 bg-[#FE981E] flex justify-center items-center">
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
