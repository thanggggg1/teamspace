import {Core, Fetch, ToastService} from '@true/core';
import {batch} from 'react-redux';
import {
  EOrderUpdate,
  ETypeUpdate,
  ICreatePoll,
  ICreatePost,
  IPoll,
  IPollPost,
  IPost,
} from '@inside/store/updates/type';
import {
  getUpdates,
  setUpdatesQuery,
  syncUpdates,
} from '@inside/store/updates/index';
import {IEvent} from '@inside/store/events/type';
import {IAnnouncement} from '@inside/store/announcements/type';
import {IUser} from '@true/core';
import {IChannel} from '@inside/store/channels/type';
import {setInsideChannelsQuery} from '@inside/store/channels';
import {setTokenUpdate} from '@inside/zustand/TokenUpdate';

interface IGetUpdatesParams {
  order: EOrderUpdate;
}
export const requestUpdatePosts = async (params: IGetUpdatesParams) => {
  const {data} = await Fetch.postWithToken<{
    updates: (IPost & IAnnouncement & IEvent)[];
    pinned_updates: (IPost & IAnnouncement & IEvent)[];
    ptoken: string;
  }>(`@${Core.systemPath}/inside/ajax/api/update/gets?order=${params?.order}`);

  batch(() => {
    if (data.updates.length) {
      setTokenUpdate(data.ptoken);
      try {
        syncUpdates([...data.updates, ...data['pinned_updates']]);
        setUpdatesQuery(prev => ({
          ...prev,
          ['all']: data.updates.map(item => item.id.toString()),
          ['pinned']: data.pinned_updates.map(item => item.id.toString()),
          [ETypeUpdate.IDEA]: data.updates
            .filter(item => item.truetype === ETypeUpdate.IDEA)
            .map(item => item.id.toString()),
          [ETypeUpdate.ANNOUNCEMENT]: data.updates
            .filter(item => item.truetype === ETypeUpdate.ANNOUNCEMENT)
            .map(item => item.id.toString()),
          [ETypeUpdate.EVENT]: data.updates
            .filter(item => item.truetype === ETypeUpdate.EVENT)
            .map(item => item.id.toString()),
          [ETypeUpdate.POLL]: data.updates
            .filter(item => item.truetype === ETypeUpdate.POLL)
            .map(item => item.id.toString()),
          [ETypeUpdate.STYLED]: data.updates
            .filter(item => item.truetype === ETypeUpdate.STYLED)
            .map(item => item.id.toString()),
          [ETypeUpdate.UPDATE]: data.updates
            .filter(item => item.truetype === ETypeUpdate.UPDATE)
            .map(item => item.id.toString()),
          [ETypeUpdate.WELCOME]: data.updates
            .filter(item => item.truetype === ETypeUpdate.WELCOME)
            .map(item => item.id.toString()),
        }));
      } catch (e) {
        console.log('error', e);
      }
    }
  });
  return data.updates;
};

export const requestUpdatePost = async (params: {
  update_id: string | number;
}) => {
  const {data} = await Fetch.postWithToken<{
    update: IPost & IAnnouncement & IEvent;
  }>(
    `@${Core.systemPath}/inside/ajax/api/update/get?update_id=${params.update_id}`,
  );

  batch(() => {
    if (data.update) {
      syncUpdates([data.update]);
    }
  });
  return data.update;
};

export const requestUpdatePostsChannel = async (params: {
  path: string;
  order: EOrderUpdate;
}) => {
  const {data} = await Fetch.postWithToken<{
    updates: (IPost & IAnnouncement & IEvent)[];
    pinned_updates: (IPost & IAnnouncement & IEvent)[];
    ptoken: string;
  }>(
    `@${Core.systemPath}/inside/ajax/api/channel/get?path=${params.path}&order=${params.order}`,
  );
  batch(() => {
    if (data.updates.length) {
      setTokenUpdate(data.ptoken);
      syncUpdates([...data.updates, ...data['pinned_updates']]); //sau nay se bo
      setUpdatesQuery(prev => ({
        ...prev,
        [params.path]: data.updates.map(item => item.id.toString()),
        [`pinned_${params.path}`]: data.pinned_updates.map(item =>
          item.id.toString(),
        ),
      }));
    }
  });
  return data.updates;
};

export const requestUserProfile = async (params: {username: string}) => {
  const {data} = await Fetch.postWithToken<{
    updates: (IPost & IAnnouncement & IEvent)[];
    user: IUser;
    appuser: {cover: string};
    upath: 'profile';
    channels: IChannel[];
    ptoken: string;
  }>(
    `@${Core.systemPath}/inside/ajax/api/profile/get?tail=saved&username=${params.username}`,
  );
  batch(() => {
    if (data.updates.length) {
      setTokenUpdate(data.ptoken);
      syncUpdates(data.updates);
      setUpdatesQuery(prev => ({
        ...prev,
        [params.username]: data.updates.map(item => item.id.toString()),
      }));
    }
    if (data.channels.length) {
      // syncChannels(data.channels)
      setInsideChannelsQuery(prev => ({
        ...prev,
        [params.username]: data.channels.map(item => item.id.toString()),
      }));
    }
  });
  return;
};

export const requestCreatePost = async (params: ICreatePost) => {
  const {data} = await Fetch.postWithToken<{
    message: string;
    update: (IPost & IEvent & IAnnouncement) | IPollPost;
  }>(`@${Core.systemPath}/inside/ajax/api/update/post`, params);
  batch(() => {
    if (data.message === 'ok') {
      syncUpdates([data.update]);
      setUpdatesQuery(prev => ({
        ...prev,
        ['all']: [data.update.id.toString(), ...prev.all],
      }));
      ToastService.show('Create post successfully');
    }
  });
  return data?.message;
};

export const requestEditPost = async (params: ICreatePost) => {
  const {data} = await Fetch.postWithToken<{
    message: string;
    update: (IPost & IEvent & IAnnouncement) | IPollPost;
  }>(`@${Core.systemPath}/inside/ajax/api/update/edit`, params);
  batch(() => {
    if (data.update) {
      const update = getUpdates(params?.id || '');
      syncUpdates([
        {
          ...update,
          ...data.update,
        },
      ]);
    }
  });
  return data?.message;
};

export const requestRemovePost = async (params: {
  id: number;
  metatype: string;
  pathChannel?: string;
}) => {
  const {data} = await Fetch.postWithToken<{code: number}>(
    `@${Core.systemPath}/inside/ajax/api/update/remove`,
    params,
  );
  batch(() => {
    if (data.code) {
      setUpdatesQuery(prev => ({
        ...prev,
        ['all']: [...prev.all.filter(id => id !== params.id.toString())],
      }));
      if (params?.pathChannel) {
        setUpdatesQuery(prev => ({
          ...prev,
          // @ts-ignore
          [params.pathChannel]: [...prev.all.filter(id => id !== params.id)],
        }));
      }
    }
  });
  return;
};

export const requestReaction = async ({
  hid,
  token,
  reaction,
}: {
  hid: string;
  token: string;
  reaction: string;
}) => {
  const {data} = await Fetch.postWithToken<{
    origin: IPost & IAnnouncement & IEvent;
  }>(`@${Core.systemPath}/inside/ajax/api/like/reaction`, {
    hid,
    token,
    reaction,
  });
  batch(() => {
    if (data.origin) {
      const update = getUpdates(data.origin['update_id']);
      if (!update?.attachment) {
        syncUpdates([data.origin]);
      } else {
        // @ts-ignore
        syncUpdates([{...update, attachment: data.origin}]);
      }
    }
  });
  return data?.origin;
};

export const requestPinnedPost = async ({id}: {id: number}) => {
  const {data} = await Fetch.postWithToken<{
    update: IPost & IAnnouncement & IEvent;
  }>(`@${Core.systemPath}/inside/ajax/api/update/pin/pin`, {id});
  batch(() => {
    if (data.update) {
      syncUpdates([data.update]); //sau nay se bo
      ToastService.show('Pinned successfully');
    }
  });
  return data?.update;
};

export const requestVoted = async (params: {id: number; answers: string}) => {
  const {data} = await Fetch.postWithToken<{
    poll: IPoll;
    update: IPost & IAnnouncement & IEvent;
  }>(`@${Core.systemPath}/inside/ajax/api/poll/vote`, params);
  batch(() => {
    if (data.update && data.poll) {
      const _update = getUpdates(params.id);
      syncUpdates([
        {
          ...data.update,
          attachment: data.poll,
          truetype: 'polls',
        },
      ]); //sau nay se bo
    }
  });
};

export const requestLoadMoreUpdates = async (params: {ptoken: string}) => {
  const {data} = await Fetch.postWithToken<{
    updates: (IPost & IAnnouncement & IEvent)[];
    ptoken: string;
  }>(`@${Core.systemPath}/inside/ajax/api/newsfeed/company`, params);
  batch(() => {
    if (data.updates.length) {
      setTokenUpdate(data.ptoken);
      syncUpdates([...data.updates]);
      setUpdatesQuery(prev => ({
        ...prev,
        ['all']: [
          ...new Set([
            ...prev.all,
            ...data.updates.map(item => item.id.toString()),
          ]),
        ],
      }));
    }
  });
  return data.updates;
};

interface ISearchParams {
  q: string;
  channel?: number;
  user?: number;
}

export const requestSearchUpdates = async (params: ISearchParams) => {
  const {data} = await Fetch.postWithToken<{
    updates: (IPost & IAnnouncement & IEvent)[];
  }>(`@${Core.systemPath}/inside/ajax/api/search/index?q=${params.q}`, params);

  batch(() => {
    syncUpdates(data.updates);
    setUpdatesQuery(prev => ({
      ...prev,
      ['search']: data.updates.map(item => item.id.toString()),
    }));
  });
};

export const requestCreatePoll = async (params: ICreatePoll) => {
  const {data} = await Fetch.postWithToken<{
    update: (IPost & IEvent & IAnnouncement) | IPollPost;
  }>(`@${Core.systemPath}/inside/ajax/api/poll/create`, params);
  batch(() => {
    if (data.update) {
      syncUpdates([data.update]);
      setUpdatesQuery(prev => ({
        ...prev,
        ['all']: (prev.all || []).concat(data.update.id.toString()),
      }));
    }
  });
};

export const requestEditPoll = async (params: ICreatePoll) => {
  const {data} = await Fetch.postWithToken<{
    update: (IPost & IEvent & IAnnouncement) | IPollPost;
  }>(`@${Core.systemPath}/inside/ajax/api/poll/edit`, params);
  batch(() => {
    syncUpdates([data.update]);
  });
};

export const requestAddPollOptions = async (params: {
  name: string;
  id: number;
  channel_id: number;
}) => {
  const {data} = await Fetch.postWithToken<{poll: IPoll; update: IPost}>(
    `@${Core.systemPath}/inside/ajax/api/poll/options`,
    {
      ['options[]']: params.name,
      id: params.id,
      channel_id: params.channel_id,
    },
  );
  batch(() => {
    if (data?.poll) {
      const _update = getUpdates(data.update.id);
      // @ts-ignore
      syncUpdates([{..._update, attachment: data.poll}]);
    }
  });
};
