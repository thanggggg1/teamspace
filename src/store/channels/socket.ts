import {
  ICHANNEL,
  IMESSAGE_RECEIVED,
  IMESSAGE_UPDATED,
  INOTIFICATION,
} from '@/components/Socket/types';
import {setChannelsQuery, syncChannels} from '@/store/channels/index';
import {syncNewMessages, syncUpdateMessage} from '@/store/messages/socket';
import {
  IComment,
  interactManager,
  setCommentsQuery,
  syncComments,
} from '@true/core';
import {IMessage, setMessagesQuery} from '@/store/messages';
import {convertLastSeen} from '@/store/messages/sendFunctions';
import {Platform} from 'react-native';

const handler = (e: IMESSAGE_RECEIVED) => {
  /* rearrange channels when there new channels */
  setChannelsQuery(prev => {
    const incomeChannel = e.channel.id;
    const prevList = [...prev.all].filter(item => {
      return !incomeChannel || item != incomeChannel;
    });

    return {
      ...prev,
      all: incomeChannel ? [incomeChannel, ...prevList] : prevList,
    };
  });

  /* get new latest messages */
  syncChannels(prev => {
    const prevChannel = prev[e.message.channel_id];
    return [
      {
        ...prevChannel,
        ...(e.channel as any),
        seens: e.seens,
        latest: convertLastSeen(e.message as any as IMessage),
      },
    ];
  });
};

const handlerTimeout = {current: null};

export const syncNewChannels = (e: IMESSAGE_RECEIVED, isLimited?: boolean) => {
  interactManager(
    () => {
      handler(e);
    },
    150,
    true,
    handlerTimeout,
  );
  syncNewMessages(e, isLimited);
};

export const syncUpdateChannels = (e: IMESSAGE_UPDATED) => {
  // handler(e);
  syncUpdateMessage(e);
};

export const syncSocketChannel = (e: ICHANNEL) => {
  syncChannels(prev => [{...prev[e.channel_id], ...(e.channel as any)}]);
};

export const syncNewComments = (e: INOTIFICATION) => {
  if (e.extra.event == 'commented') {
    syncComments([e.extra.data as unknown as IComment]);
    setCommentsQuery(prev => ({
      ...prev,
      [e.extra.data.origin_hid]: [
        ...(prev?.[e.extra.data.origin_hid] || []),
        e.extra.data.hid,
      ],
    }));
  }
};
