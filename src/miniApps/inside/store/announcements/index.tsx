import { createArrayZustand } from "@true/core";
import { IAnnouncement } from "@inside/store/announcements/type";
export const [
  useAnnouncements,
  getAnnouncements,
  useAnnouncementsByQuery,
  getAnnouncementsByQuery,
  syncAnnouncements,setAnnouncementsQuery,
] = createArrayZustand<IAnnouncement>(['id']);


