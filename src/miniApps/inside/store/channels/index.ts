import { createArrayZustand } from "@true/core";
import { IChannel } from "@inside/store/channels/type";
export const [
  useInsideChannels,
  getInsideChannels,
  useInsideChannelsByQuery,
  getInsideChannelsByQuery,
  syncInsideChannels,
  setInsideChannelsQuery,
] = createArrayZustand<IChannel, number>(['id']);


