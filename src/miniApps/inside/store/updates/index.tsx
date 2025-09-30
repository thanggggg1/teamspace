import {createArrayZustand} from '@true/core';
import {IPollPost, IPost} from '@inside/store/updates/type';
import {IEvent} from '@inside/store/events/type';
import {IAnnouncement} from '@inside/store/announcements/type';

export const [
  useUpdates,
  getUpdates,
  useUpdatesByQuery,
  getUpdatesByQuery,
  syncUpdates,
  setUpdatesQuery,
  deleteUpdates,
] = createArrayZustand<(IPost & IEvent & IAnnouncement) | IPollPost, number>(
  ['id'],
);
