import { create } from "zustand";

import { persist } from "zustand/middleware";

export interface Notification {
  // the id is string as we will not make any calculations on it and we wiil use a function that will return the id as a string
  id: string;
  // to know this notification is for this user
  userEmail: string;
  title: string;
  message: string;
  isRead: boolean;
  // we will use a function that will return the time as a string
  time: string;
}

interface NotificationsState {
  notifications: Notification[];
  addNotification: (userEmail: string, title: string, message: string) => void;
  markAsRead: (id: string, userEmail: string) => void;
  markAllAsRead: (userEmail: string) => void;
}

export const useNotificationStore = create<NotificationsState>()(
  persist(
    (set, get) => ({
      notifications: [],
      addNotification: (userEmail, title, message) => {
        set({
          notifications: [
            {
              id: crypto.randomUUID(),
              userEmail,
              title,
              message,
              isRead: false,
              time: new Date().toISOString(),
            },
            // this takes a copy from the array and create a new one with the new notification in the first place
            ...get().notifications,
          ],
        });
      },

      markAsRead: (id, userEmail) => {
        set({
          notifications: get().notifications.map((notification) =>
            notification.id === id && notification.userEmail === userEmail
              ? // we use ...notification to take a copy from the notifications and to change the isRead property only
                { ...notification, isRead: true }
              : notification,
          ),
        });
      },

      markAllAsRead: (userEmail) => {
        set({
          notifications: get().notifications.map((notification) =>
            notification.userEmail === userEmail
              ? { ...notification, isRead: true }
              : notification,
          ),
        });
      },
    }),
    {
      name: "Notificataions",
    },
  ),
);
