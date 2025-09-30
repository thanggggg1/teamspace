import {
  Fetch,
  FileType,
  getMe,
  IUser,
  syncMe,
  syncUser,
  ToastService,
} from '@true/core';
import {ISystemConfig} from '@/store/config/types';
import {syncAppUser, syncSystemConfig} from '@/store/config/index';
import {
  setChannelsQuery,
  syncChannels,
  syncStarredChannels,
} from '@/store/channels';

export const requestConfig = async () => {
  const {data} = await Fetch.postWithToken<ISystemConfig>(
    '@true/m/ajax/api/mobile/config',
  );

  if (data.app_user) {
    setChannelsQuery(prev => ({
      ...prev,
      starred: data.app_user.fav_channels,
    }));
    syncStarredChannels(prev =>
      data.app_user.fav_channels.map(id => ({
        id: id.toString(),
        starred: 1,
      })),
    );
  }

  if (data.sysconfig) {
    syncSystemConfig(data.sysconfig);
  }

  return data;
};

export const requestEditAvatar = async (params: {image: FileType}) => {
  const id = getMe()?.id || '';

  const _params = {...params, id};

  const {data} = await Fetch.postWithToken<{message: string}>(
    '@true/account/ajax/api/user/avatar.edit',
    _params,
  );

  if (data.message == 'Update profile successfully') {
    syncMe(prev => ({
      ...prev,
      gavatar: params.image.uri,
      image: params.image.uri,
    }));
    syncUser(prev => [
      {
        ...prev[id],
        gavatar: params.image.uri,
        image: params.image.uri,
      },
    ]);
    ToastService.simpleShow('Update profile successfully');
  }

  return data;
};

export const requestEditAccount = async (params: {
  first_name: string;
  last_name: string;
  title: string;
  phone: string;
  address: string;
  dob_day: number;
  dob_month: number;
  dob_year: number;
}) => {
  const id = getMe()?.id || '';

  const {data} = await Fetch.postWithToken<{user: IUser}>(
    '@true/account/ajax/api/user/edit',
    {
      ...params,
      id,
    },
  );

  if (data.user) {
    syncMe(prev => ({
      ...prev,
      ...data.user,
    }));
    syncUser(prev => [
      {
        ...prev[id],
        ...data.user,
      },
    ]);
  }
};
