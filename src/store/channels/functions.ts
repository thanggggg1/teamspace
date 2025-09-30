import {Core, Fetch, IUser} from '@true/core';
import {
  EManageChannel,
  fakeTopic,
  IChannel,
  RawTopic,
} from '@/store/channels/types';
import {
  deleteChannels,
  getChannels,
  setChannelsQuery,
  syncChannelByUser,
  syncChannels,
  syncStarredChannels,
} from '@/store/channels/index';
import {LiveEmit, MSEmit, UserId} from '@/components/Socket';
import {getMessages} from '@/store/messages';
import {toBoolean} from '@true/ui';
import {setOnlineUsersQuery, syncOnlineUsers} from '@/store/onlineUsers';
import {IAppUser} from '@/store/config/types';

export const requestChannels = async () => {
  const {data} = await Fetch.postWithToken<{
    channels?: IChannel[];
  }>('@true/m/ajax/api/channel/channels');

  if (data.channels) {
    const ids = data.channels?.map(item => item.id) || [];

    /* get unread count */
    const event = await MSEmit.channelsGet({ids});

    let _map: Record<string, number> = {};
    for (let _value of event) {
      _map = {
        ..._map,
        [_value.id]: _value.unread_count,
      };
    }

    syncChannels(prev =>
      (data.channels || []).map(item => ({
        ...(prev?.[item.id] || {}),
        ...item,
        unread_count: _map[item.id],
      })),
    );
    setChannelsQuery(prev => ({
      ...prev,
      all: ids,
    }));

    syncChannelByUser(data.channels);

    /* get online users */
    LiveEmit.systemGetOnline().then(onlineUsers => {
      syncOnlineUsers(onlineUsers?.map(item => ({id: item.id, isActive: 1})));
    });

    UserId.setChannels(
      data.channels.map(item => ({name: item.name, id: item.id})),
    );
  }

  return data.channels;
};

export const requestCreateDirectMessage = async (params: {
  users: string;
  content: string;
}) => {
  const {data} = await Fetch.postWithToken<{
    channel: IChannel;
  }>('@true/m/ajax/api/channel/dm/create', params);
  if (!data.channel) return null;

  if (data.channel) {
    syncChannels([data.channel]);
    setChannelsQuery(prev => ({
      ...prev,
      all: [data.channel.id, ...prev.all],
    }));
    syncChannelByUser([data.channel]);
  }

  return data.channel;
};

export const requestCreateChannel = async (params: any) => {
  const {data} = await Fetch.postWithToken<{
    channel: IChannel;
  }>('@true/m/ajax/api/channel/create', params);
  if (!data.channel) return null;

  syncChannels([data.channel]);
  setChannelsQuery(prev => ({
    ...prev,
    all: [data.channel.id, ...prev.all],
  }));

  return data.channel;
};

export const requestEditChannel = async (params: any) => {
  const {data} = await Fetch.postWithToken<{
    channel?: IChannel;
  }>('@true/m/ajax/api/channel/edit', params);
  if (!data.channel) return null;

  syncChannels(prev => [{...prev[params.id], ...data.channel}]);

  return data.channel;
};

export const fetchChannelByUserId = async (id: string) => {
  const {
    data: {channel},
  } = await Fetch.postWithToken<{
    channel: IChannel;
    user: IUser;
  }>('@true/m/ajax/api/channel/dm/probe', {
    user: `${id}`,
  });

  if (!channel) return null;

  syncChannels(prev => [{...(prev[channel.id] || {}), ...channel}]);

  return channel;
};

export const requestInviteChannelMembers = async (params: {
  id: string | number;
  users: string | number;
}) => {
  const {data} = await Fetch.postWithToken<{
    channel?: IChannel;
  }>('@true/m/ajax/api/channel/invite/invite', params);

  if (!data.channel) return null;

  syncChannels(prev => [{...prev[params.id], ...data.channel}]);
  return data;
};

export const requestAddChannelMembers = async (params: {
  id: string | number;
  users: string | number;
}) => {
  const {data} = await Fetch.postWithToken<{
    channel?: IChannel;
  }>('@true/m/ajax/api/channel/member/add', params);

  if (!data.channel) return null;
  // syncChannels([data.channel]);
  return data;
};

export const requestRemoveChannelMember = async (params: {
  id: string | number;
  username: string;
}) => {
  const {data} = await Fetch.postWithToken<{
    channel?: IChannel;
    message: string;
  }>('@true/m/ajax/api/channel/member/remove', params);

  if (data.message === 'Removed member successfully') {
    // if (channels?.followers)
    syncChannels(prev => [
      {
        ...(prev?.[params.id] || {}),
        followers: prev?.[params.id]?.followers.filter(
          id => id !== parseInt(params.username),
        ),
      },
    ]);
    return data;
  }

  return data;
};

export const requestAcceptChannelMember = async (params: {
  id: string | number;
  username: string;
}) => {
  const {data} = await Fetch.postWithToken<{
    channel?: IChannel;
  }>('@true/m/ajax/api/channel/invite/accept', params);

  if (!data.channel) return null;

  syncChannels(prev => [{...prev[params.id], ...data.channel}]);
  return data;
};

export const requestRejectChannelMember = async (params: {
  id: string | number;
  username: string;
}) => {
  const {data} = await Fetch.postWithToken<{
    channel?: IChannel;
  }>('@true/m/ajax/api/channel/invite/reject', params);

  if (!data.channel) return null;

  syncChannels(prev => [{...prev[params.id], ...data.channel}]);
  return data;
};

export const requestManageChannel = async (
  params: {id: string | number},
  type: EManageChannel,
) => {
  let endpoint = `manage/${type}`;

  if (type === EManageChannel.LEAVE) {
    endpoint = `member/${type}`;
  }

  const {data} = await Fetch.postWithToken<{
    code: number;
  }>(`@true/m/ajax/api/channel/${endpoint}`, params);

  const channel = getChannels(params.id as string);

  if (channel) {
    if (type === EManageChannel.CLOSE) {
      syncChannels([
        {
          ...channel,
          closed: 0,
        },
      ]);
    }

    if (type === EManageChannel.REOPEN) {
      syncChannels([
        {
          ...channel,
          closed: 1,
        },
      ]);
    }

    if (type === EManageChannel.REMOVE || type === EManageChannel.LEAVE) {
      deleteChannels([channel]);
      setChannelsQuery(prev => ({
        ...prev,
        all: prev.all.filter(id => id != params.id),
        starred: prev.starred.filter(id => id != params.id),
      }));
    }
  }
  return data;
};

export const requestToggleChannelNotification = async (params: {
  id: string | number;
}) => {
  const {data} = await Fetch.postWithToken<{
    channel?: IChannel;
  }>('@true/m/ajax/api/channel/me/notification', params);

  if (!data.channel) return null;

  syncChannels(prev => [{...prev[params.id], ...data.channel}]);
  return data;
};

export const useMyPins = (
  pins: string[],
  username: string,
  topicId: string,
  isAdmin: boolean,
) => {
  return pins.filter(messageId => {
    const _m = getMessages(messageId);
    // const topic = getTopic(_m?.topic_id || '');
    const topic: RawTopic = fakeTopic;
    // la admin thi lay ra tat ca message pinned
    if (topicId) {
      // tim theo topic
      if (isAdmin && topicId && _m && _m.topic_id === topicId) {
        // la admin va topicId === message.id
        return true;
      }
      return !!(
        !isAdmin &&
        topicId &&
        _m &&
        _m.topic_id === topicId &&
        (!toBoolean(topic?.restricted) ||
          (toBoolean(topic?.restricted) &&
            topic?.followers?.includes(username || '')))
      );
    } else {
      if (isAdmin) {
        return true;
      }
      return (
        !toBoolean(_m?.topic_id) ||
        (topic && !toBoolean(topic?.restricted)) ||
        (topic &&
          toBoolean(topic?.restricted) &&
          topic?.followers.includes(username))
      );
    }
  });
};

interface IRequestFavChannel {
  id: string;
  action: 'unfav' | 'fav';
}
export const requestFavChannel = async (params: IRequestFavChannel) => {
  const {data} = await Fetch.postWithToken<{
    app_user: IAppUser;
    channel: IChannel;
  }>('@true/m/ajax/api/channel/me/fav', params);

  if (data.app_user) {
    setChannelsQuery(prev => ({
      ...prev,
      starred: data.app_user.fav_channels,
    }));
    syncStarredChannels([
      ...data.app_user.fav_channels.map(id => ({
        id: id.toString(),
        starred: 1,
      })),
      {
        id: params.id.toString(),
        starred: params.action === 'fav' ? 1 : 0,
      },
    ]);
  }
};
