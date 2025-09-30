import {ELIVE_EMIT, EMS_EMIT, EMS_ON} from './events';
import {LiveSocket, MSSocket} from './hooks';
import {
  ICHANNEL_ACTIVE,
  IIMTYPING,
  ICHANNEL_TOPIC,
  ICHANNEL_SEENS,
  INOTIFICATION_MARK_READ,
  INOTIFICATIONS_GET,
  ISYSTEM_GETONLNE,
} from './types';
import {INotification} from '@/store/notifications/types';
import {setChannelsQuery, syncChannels} from '@/store/channels';

const activeChannel = (id: ICHANNEL_ACTIVE) => {
  MSSocket?.emit(EMS_EMIT.CHANNEL_ACTIVE, id);
};

const channelTopic = (id: ICHANNEL_TOPIC) => {
  MSSocket?.emit(EMS_EMIT.CHANNEL_TOPIC, id);
};

const imtyping = (params: IIMTYPING) => {
  MSSocket?.emit(EMS_EMIT.IMTYPING, params);
};

const channelSeens = (
  params: ICHANNEL_SEENS,
  callback?: (e: {channel_id: string; seens: number[]}) => void,
) => {
  MSSocket?.emit(EMS_EMIT.CHANNEL_SEENS, params);
  MSSocket?.off(EMS_ON.CHANNEL_SEENS);
  if (callback) MSSocket?.on(EMS_ON.CHANNEL_SEENS, callback);
};

const channelsGet = (params: {ids: string[]}) => {
  return new Promise<{id: string; unread_count: number}[]>((res, rej) => {
    const timer = setTimeout(() => {
      rej(new Error(`Socket channelsGet timed out after ${3000} ms`));
    }, 3000);

    MSSocket?.emit(EMS_EMIT.CHANNELS_GET, params);
    MSSocket?.on(EMS_EMIT.CHANNELS_GET, e => {
      clearTimeout(timer);
      res(e);
    });
  });
};

export const MSEmit = {
  activeChannel,
  imtyping,
  channelTopic,
  channelSeens,
  channelsGet,
};

const notificationMarkRead = (params: INOTIFICATION_MARK_READ) => {
  return new Promise<{code: number; params: INOTIFICATION_MARK_READ}>(
    (res, rej) => {
      const timer = setTimeout(() => {
        rej(
          new Error(`Socket notificationMarkRead timed out after ${3000} ms`),
        );
      }, 3000);

      LiveSocket?.emit(ELIVE_EMIT.MARK_READ, params);
      LiveSocket?.off(ELIVE_EMIT.MARK_READ);
      LiveSocket?.on(ELIVE_EMIT.MARK_READ, e => {
        clearTimeout(timer);
        res(e);
      });
    },
  );
};
const systemGetOnline = () => {
  return new Promise<ISYSTEM_GETONLNE[]>((res, rej) => {
    const timer = setTimeout(() => {
      rej(new Error(`Socket systemGetOnline timed out after ${3000} ms`));
    }, 3000);

    LiveSocket?.emit(ELIVE_EMIT.SYSTEM_GETONLINE, {});
    LiveSocket?.off(ELIVE_EMIT.SYSTEM_GETONLINE);
    LiveSocket?.on(ELIVE_EMIT.SYSTEM_GETONLINE, e => {
      clearTimeout(timer);
      res(e);
    });
  });
};

const notificationsGet = (params: INOTIFICATIONS_GET) => {
  return new Promise<{
    rows: INotification[];
    params: INOTIFICATION_MARK_READ;
  }>((res, rej) => {
    const timer = setTimeout(() => {
      rej(new Error(`Socket notificationsGet timed out after ${3000} ms`));
    }, 3000);

    LiveSocket?.emit(ELIVE_EMIT.NOTIFICATION_GET, params);
    LiveSocket?.off(ELIVE_EMIT.NOTIFICATION_GET);
    LiveSocket?.on(ELIVE_EMIT.NOTIFICATION_GET, e => {
      clearTimeout(timer);
      res(e);
    });
  });
};

export const LiveEmit = {
  notificationMarkRead,
  notificationsGet,
  systemGetOnline,
};
