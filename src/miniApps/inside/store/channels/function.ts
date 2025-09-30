import {Core, Fetch, getUser, ToastService} from '@true/core';
import {batch} from 'react-redux';
import {ETypeChannel, IChannel, ICreateChannel} from '@inside/store/channels/type';
import {
  getInsideChannels,
  getInsideChannelsByQuery,
  setInsideChannelsQuery,
  syncInsideChannels,
} from '@inside/store/channels/index';

export const requestAllChannels = async () => {
  const {data} = await Fetch.postWithToken<{
    channels: IChannel[];
  }>(`@${Core.systemPath}/inside/ajax/api/channel/gets`);

  batch(() => {
    if (data.channels.length) {
      syncInsideChannels(data.channels);
      setInsideChannelsQuery(prev => ({
        ...prev,
        ['all']: data.channels.map(item => item.id.toString()),
        [ETypeChannel.TEAM]: data.channels
          .filter(item => item.metatype === ETypeChannel.TEAM)
          .map(item => item.id.toString()),
        [ETypeChannel.COMPANY]: data.channels
          .filter(item => item.metatype === ETypeChannel.COMPANY)
          .map(item => item.id.toString()),
      }));
    }
  });
  return data.channels;
};

export const requestJoinedChannels = async () => {
  const {data} = await Fetch.postWithToken<{
    channels: IChannel[];
  }>(`@${Core.systemPath}/inside/ajax/api/channel/gets.joined`);

  batch(() => {
    if (data.channels.length) {
      syncInsideChannels(data.channels);
      setInsideChannelsQuery(prev => ({
        ...prev,
        ['joined']: data.channels.map(item => item.id.toString()),
      }));
    }
  });
  return data.channels;
};

export const requestChannelPath = async (params: {path: string}) => {
  const {data} = await Fetch.postWithToken<{
    channel: IChannel;
  }>(`@${Core.systemPath}/inside/ajax/api/channel/get?path=${params.path}`);

  batch(() => {
    if (data.channel) {
      syncInsideChannels([data.channel]);
    }
  });
  return data.channel;
};

export interface IAddChannelMember {
  id: string;
  users: string;
}
export const requestAddMemberChannel = async (params: IAddChannelMember) => {
  const {data} = await Fetch.postWithToken<{
    channel: IChannel;
  }>(`@${Core.systemPath}/inside/ajax/api/channel/member/add`, params);
  batch(() => {
    if (data.channel) {
      syncInsideChannels([data.channel]);
      ToastService.show('Add member success');
    }
  });
};
export const requestAdminGrantChannel = async (params: {
  id: number;
  username: string;
}) => {
  const {data} = await Fetch.postWithToken<{
    channel: IChannel;
  }>(`@${Core.systemPath}/inside/ajax/api/channel/member/admin.grant`, params);
  batch(() => {
    if (data.channel) {
      syncInsideChannels([data.channel]);
    }
    ToastService.show('Make admin success');
  });
};

export const requestRemoveMemberChannel = async (params: {
  id: string;
  username: string;
}) => {
  const {data} = await Fetch.postWithToken<{
    channel: IChannel;
  }>(`@${Core.systemPath}/inside/ajax/api/channel/member/remove`, params);
  batch(() => {
    if (data.channel) {
      syncInsideChannels([data.channel]);
    }
  });
};

export const requestCreateChannel = async (params: ICreateChannel) => {
  const {data} = await Fetch.postWithToken<{
    channel: IChannel;
  }>(`@${Core.systemPath}/inside/ajax/api/channel/create`, params);
  batch(() => {
    if (data.channel) {
      syncInsideChannels([data.channel]);
      setInsideChannelsQuery(prev => ({
        ...prev,
        ['all']: [data.channel.id.toString(), ...prev.all],
      }));
    }
  });
};
