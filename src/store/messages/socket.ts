import {IMESSAGE_RECEIVED, IMESSAGE_UPDATED} from '@/components/Socket/types';
import {setMessagesQuery, syncMessages} from '@/store/messages/index';
import {convertMessage, syncCachedMessage} from '@/store/messages/functions';
import {getMe, interactManager} from '@true/core';

const DURATION = 500;

export const syncNewMessages = (e: IMESSAGE_RECEIVED, isLimited?: boolean) => {
  /* remove cached message when socket is fired */
  if (e.message.user_id == (getMe()?.id as any)) {
    // const isMessageFromMobile = CACHED_MESSAGE_SIZE.current[e.channel.id] > 0;

    /* -- upload from mobile -- */
    if (e.message.subtype === 'files') {
      syncCachedMessage({
        isFile: true,
        message: e.message as any,
        isLimited,
      });
      return;
    }

    /* -- message except text from web -- */
    if (e.message.subtype !== 'text' && e.message.subtype !== 'sticker') {
      syncMessageFromSocket(e, isLimited);
      return;
    }
    return;
  }

  syncMessageFromSocket(e, isLimited);
};

export const syncUpdateMessage = (e: IMESSAGE_UPDATED) => {
  syncMessages(prev => [
    {
      ...convertMessage(e.message as any),
      pin: e.update?.intent !== 'pin' ? prev[e.message.id].pin : e.message?.pin,
    },
  ]);
};

const syncMessageFromSocket = (e: IMESSAGE_RECEIVED, isLimited?: boolean) => {
  syncMessages([{...convertMessage(e.message as any), isAnimating: 1}]);
  setMessagesQuery(prev => {
    const newList = [e.message.id.toString(), ...prev[e.channel.id]];
    return {
      ...prev,
      [e.channel.id]: isLimited ? newList.slice(0, 40) : newList,
    };
  });
  interactManager(() => {
    syncMessages([{...convertMessage(e.message as any), isAnimating: 0}]);
  }, DURATION);
};
