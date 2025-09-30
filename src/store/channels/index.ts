import {createArrayRealm, createObjectRealm, getMe} from '@true/core';
import {EChannelType, IChannel} from '@/store/channels/types';

export * from './types';

export const [
  useChannels,
  getChannels,
  useChannelsByQuery,
  getChannelsByQuery,
  syncChannels,
  setChannelsQuery,
  deleteChannels,
  deleteChannelQueries,
  resetChannels,
  useChannelMap,
  getChannelMap,
] = createArrayRealm<IChannel>('channel', ['id']);

export interface IStarredChannel {
  id: string;
  starred: number;
}
export const [useStarredChannels, getStarredChannels, , , syncStarredChannels] =
  createArrayRealm<IStarredChannel>('starred_channel', ['id']);

/* get Channel id by User id */
export const [useChannelByUser, getChannelByUser, setChannelByUser] =
  createObjectRealm<{[id: string]: string}>('channel_by_userid');
/* sync Channel ids by user ids */
export const syncChannelByUser = (data: IChannel[]) => {
  let result: {[id: string]: string} = {};
  for (let item of data) {
    const peerId = item.followers.find(
      id => id.toString() != getMe()?.id?.toString(),
    );
    if (
      item.followers.length === 2 &&
      peerId &&
      item.metatype === EChannelType.peer
    ) {
      result[peerId] = item.id;
    }
  }
  setChannelByUser(result);
};
