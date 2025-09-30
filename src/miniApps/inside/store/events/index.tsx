import {createArrayZustand} from '@true/core';
import {IEvent} from '@inside/store/events/type';
export const [
  useEvents,
  getEvents,
  useEventsByQuery,
  getEventsByQuery,
  syncEvents,
  setEventsQuery,
] = createArrayZustand<IEvent, number>(['id']);
