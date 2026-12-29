"use client";

import { useState } from "react";

import { useNotificationStore } from "@/stores/useNotificationStore";

import { useAuthStore } from "@/stores/useAuthStore";

import { X, Check, CircleCheck, Circle, Bell } from "lucide-react";

export default function NotificationMenue({
  setIsOpen,
  unRead,
}: {
  setIsOpen: () => void;
  unRead: number;
}) {
  const { notifications, markAsRead, markAllAsRead } = useNotificationStore();
  const email = useAuthStore((state) => state.user?.email);

  // to open and close the dropdown menue

  // this is a state to store in it which filter is opened

  const [filter, setFilter] = useState<"All" | "Unread">("All");

  const filteredList =
    filter === "Unread"
      ? notifications.filter(
          (notification) =>
            notification.userEmail === email && !notification.isRead,
        )
      : notifications.filter(
          (notification) => notification.userEmail === email,
        );

  // to calculate the number of the unreaded notifications

  // we created the function here as we don't need to store it's value in the local storage and we will use it in this file only

  // time: the time that is saved in the store (time when the notification was created)

  function timeFormat(time: string) {
    // this holds the current time

    const now = new Date();

    // to convert the type of the time from a string to a date object

    const notificationTime = new Date(time);

    // getTime is a built-in function that converts the type to number in milliseconds

    // math.floor to approximate the number to it's least intiger number

    const difference = now.getTime() - notificationTime.getTime();

    const minutes = Math.floor(difference / 60000);

    const hours = Math.floor(minutes / 60);

    const days = Math.floor(hours / 24);

    const months = Math.floor(days / 30);

    const years = Math.floor(days / 365);

    if (minutes < 1) return "just now";
    if (minutes < 60) return `${minutes} minutes ago`;
    if (hours < 24) return `${hours} hours ago`;
    if (days < 30) return `${days} days ago`;
    if (months < 12) return `${months} months ago`;
    else return `${years} years ago`;
  }

  const userNotifications = notifications.filter(
    (notification) => notification.userEmail === email,
  );

  return (
    <div className="flex flex-col w-md bg-white rounded-xl">
      {/* we don't use padding directly on the icons we use margins or use padding on the div that is a parent to the icon */}
      <X
        className="text-[#8A8DA8] self-end mt-5 mr-5 cursor-pointer"
        onClick={setIsOpen}
      />
      {userNotifications.length > 0 && (
        <>
          <div className="flex gap-3 mb-4 pl-5">
            <button
              type="button"
              onClick={() => setFilter("All")}
              className={`cursor-pointer w-10 rounded-lg p-2 font-outfit font-medium text-sm ${
                filter === "All" ? "bg-[#13133F] text-white" : "text-[#81859F]"
              }`}
            >
              All
            </button>

            <button
              type="button"
              onClick={() => setFilter("Unread")}
              className={`cursor-pointer w-22 rounded-lg p-2 font-outfit font-medium text-sm ${
                filter === "Unread"
                  ? "bg-[#13133F] text-white"
                  : "text-[#81859F]"
              }`}
            >
              Unread ({unRead})
            </button>
          </div>

          <div className="flex items-center gap-1 mb-3 pl-5">
            <Check className="w-4 text-[#C57815]" />
            <button
              type="button"
              className="font-outfit font-medium text-[#C57815] text-sm cursor-pointer"
              onClick={() => email && markAllAsRead(email)}
            >
              Mark all as read
            </button>
          </div>
        </>
      )}
      {/* auto means that the scrooler will be dispalyed if there is a need for it only */}
      {filteredList.length > 0 ? (
        <div className="flex flex-col max-h-96 overflow-y-auto">
          {filteredList.map((notification) => (
            // /20 means that the color is diplayed with 20% only
            <div
              className={`flex gap-3 py-4 pl-5 border-b border-[#81859F]/20 first:border-t first:border-[#81859F]/20 ${notification.isRead ? "bg-white" : "bg-[#FFFCF6]"}`}
              key={notification.id}
              onClick={() => {
                if (!notification.isRead) {
                  markAsRead(notification.id, notification.userEmail);
                }
              }}
            >
              <div
                className={`w-10 h-10 rounded-lg flex items-center justify-center ${notification.isRead ? "bg-[#F7FFF6]" : " bg-[#FFF0D9]"}`}
              >
                {notification.isRead ? (
                  <CircleCheck
                    className={`w-4 ${notification.isRead ? "text-[#10B981]" : " text-[#FF9F1C]"}`}
                  />
                ) : (
                  <Circle className=" w-4 text-[#EC981B]" />
                )}
              </div>

              <div className="flex flex-col mb-1">
                <p className="font-outfit font-medium text-[#13133F] text-md">
                  {notification.title}
                </p>

                <p className="font-outfit text-[#81859F] text-sm">
                  {notification.message}
                </p>

                <p className="font-outfit text-[#9B9EB3] text-xs">
                  {timeFormat(notification.time)}
                </p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center gap-1 pb-5">
          <div className="w-16 h-16 rounded-full bg-[#FFF0D9] flex items-center justify-center">
            <Bell className="text-[#EC981B] w-6" />
          </div>
          <p className="font-outfit font-semibold text-[#13133F] text-lg">
            No notification yet
          </p>
          <p className="font-outfit text-[#81859F] text-md">
            You’re all caught up. New updates will appear here.
          </p>
        </div>
      )}
    </div>
  );
}
