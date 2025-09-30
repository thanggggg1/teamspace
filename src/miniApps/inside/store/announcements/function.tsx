import {Core, Fetch} from '@true/core';
import {batch} from 'react-redux';
import {IAnnouncement} from '@inside/store/announcements/type';
import {
  setAnnouncementsQuery,
  syncAnnouncements,
} from '@inside/store/announcements/index';

interface IRequestAnnouncements {
  q?: string;
}
export const requestAllAnnouncements = async (
  params: IRequestAnnouncements,
) => {
  const {data} = await Fetch.postWithToken<{
    anns: IAnnouncement[];
  }>(
    `@${Core.systemPath}/inside/ajax/api/announcement/gets${
      params?.q ? '?q=' + params.q : ''
    }`,
  );

  batch(() => {
    if (data.anns.length) {
      syncAnnouncements(data.anns);
      setAnnouncementsQuery(prev => ({
        ...prev,
        ['all']: data.anns.map(item => item.id.toString()),
      }));
    }
  });
  return data.anns;
};

export const requestCreatedAnnouncements = async (
  params: IRequestAnnouncements,
) => {
  const {data} = await Fetch.postWithToken<{
    anns: IAnnouncement[];
  }>(
    `@${Core.systemPath}/inside/ajax/api/announcement/gets?created=mine${
      params?.q ? '&q=' + params.q : ''
    }`,
  );
  batch(() => {
    if (data.anns.length) {
      syncAnnouncements(data.anns);
      setAnnouncementsQuery(prev => ({
        ...prev,
        ['created']: data.anns.map(item => item.id.toString()),
      }));
    }
  });
  return data.anns;
};

interface IRequestAnnouncementsChannel {
  path: string;
  q?: string;
}

export const requestAnnouncementsChannel = async (
  params: IRequestAnnouncementsChannel,
) => {
  const {data} = await Fetch.postWithToken<{
    announcements: IAnnouncement[];
  }>(
    `@${Core.systemPath}/inside/ajax/api/channel/update/announcement?path=${
      params.path
    }${params?.q ? '&q=' + params.q : ''}`,
  );
  batch(() => {
    if (data.announcements.length) {
      syncAnnouncements(data.announcements);
      setAnnouncementsQuery(prev => ({
        ...prev,
        [params.path]: data.announcements.map(item => item.id.toString()),
      }));
    }
  });
  return data.announcements;
};

export const requestCreatedAnnouncementsChannel = async (
  params: IRequestAnnouncementsChannel,
) => {
  const {data} = await Fetch.postWithToken<{
    announcements: IAnnouncement[];
  }>(
    `@${
      Core.systemPath
    }/inside/ajax/api/channel/update/announcement?created=mine&path=${
      params.path
    }${params?.q ? '&q=' + params.q : ''}`,
  );
  batch(() => {
    if (data.announcements.length) {
      setAnnouncementsQuery(prev => ({
        ...prev,
        [`created_${params.path}`]: data.announcements.map(item =>
          item.id.toString(),
        ),
      }));
    }
  });
  return data.announcements;
};
