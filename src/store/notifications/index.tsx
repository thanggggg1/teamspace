import {createArrayZustand} from '@true/core';
import { INotification } from "@/store/notifications/types";

export const [
  useNotification,
  getNotification,
  useNotificationsByQuery,
  getNotificationsByQuery,
  syncNotifications,
  setNotificationsQuery,
  deleteNotifications,
] = createArrayZustand<INotification, number>(["id"]);

