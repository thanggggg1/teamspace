import {Fetch, getMe} from '@true/core';
import {IChannel} from '@/store/channels/types';
import {
  IMessage,
  MessageTypeEnum,
  RawMessageAttachment,
} from '@/store/messages/types';
import {
  deleteMessages,
  getMessages,
  getMessagesByQuery,
  setMessagesQuery,
  syncMessages,
} from '@/store/messages/index';
import _ from 'lodash';
import {useMemo} from 'react';
import {decode} from 'html-entities';
import {batch} from 'react-redux';
import {ChatMessagePosition, RawAttachmentFile} from '@/global';
import {ReactionEnum} from '@/utils/enum/MessageEnum';
import SimpleToast from 'react-native-simple-toast';
import {StringHelper} from '@/services/StringHelper';
import {IRequestChannelBot} from '@/store/bots/type';
import {syncChannelBots} from '@/store/bots';

export const convertMessage = (message: IMessage, meId?: string) => {
  const _meId = meId || getMe()?.id;
  const newMessage = {...message};
  newMessage.messengerType = getMessageType({message}) || '';
  newMessage.position =
    _meId !== undefined &&
    message?.user?.id !== undefined &&
    _meId?.toString() == message?.user?.id.toString()
      ? ChatMessagePosition.RIGHT
      : ChatMessagePosition.LEFT;
  newMessage.displayContent = getMessageDisplayContent({
    message: message?.content || '',
  });
  newMessage.bookmarked = parseInt(newMessage.bookmarked as any);
  newMessage.id = message.id.toString();
  if (message.reply_to?.id && newMessage.reply_to) {
    newMessage.reply_to.id = message.reply_to?.id.toString();
  }
  return newMessage;
};

export const convertMessagesArray = (
  messages: IMessage[],
  meId?: string,
): IMessage[] => {
  return messages.map(message => convertMessage(message, meId));
};

export const fetchMessageChannel = async ({
  channelId,
  isAppStateChange,
}: {
  channelId: string;
  isAppStateChange?: boolean;
}): Promise<{
  channel: IChannel;
  messages: IMessage[];
  bots?: IRequestChannelBot[];
}> => {
  // try {
  const {data} = await Fetch.postWithToken<{
    messages: IMessage[];
    pins: IMessage[];
    channel: IChannel;
    bots?: IRequestChannelBot[];
  }>('@true/m/ajax/api/channel/get', {
    id: channelId,
  });

  const {messages, channel, pins, bots} = data;
  if (messages) {
    const convertedMessage = convertMessagesArray([...messages, ...pins]);
    syncMessages(convertedMessage);
    const newMessages = messages?.map(item => item.id.toString()) || [];

    setMessagesQuery(prev => ({
      ...prev,
      [channelId]: isAppStateChange
        ? [...new Set([...prev[channelId], ...newMessages])].sort(
            (a, b) => parseInt(b) - parseInt(a),
          )
        : newMessages,
      [`pins_${channelId}`]: pins?.map(item => item.id.toString()) || [],
    }));
  }

  if (bots?.length) {
    syncChannelBots(bots, channelId);
  }

  return data;
  // } catch (e: any) {
  //   // if (e?.message === "INVALID_CLIENT_KEY") {
  //   //   const email = getCurrentAccount()?.email;
  //   //   if (email) {
  //   //     Alert.alert('Invalid account ' + email, 'Please login again')
  //   //     await removeAccount(email, false);
  //   //     resetToRoot();
  //   //   }
  //   // }
  //   // // You dont have permission to view this channel
  //   // if (e?.message == 998) {
  //   //   deleteChannels([channelId]);
  //   // }
  //   throw e;
  // }
};

export const fetchPreviousMessages = async ({
  channelId,
  topicId,
  token,
}: {
  channelId: string;
  topicId?: string;
  token: string;
}) => {
  const {data} = await Fetch.postWithToken<{
    channel: IChannel;
    messages: IMessage[];
    pins: IMessage[];
  }>('@true/m/ajax/api/message/load/previous', {
    id: channelId,
    token,
    topic_id: topicId || '0',
  });
  const {channel, messages} = data;

  if (!channel || !messages) return null;
  batch(() => {
    const newMessageIds = (messages || []).map(m => m.id.toString());
    // syncChannels([channel]);
    // const convertedMessage = convertMessagesArray(messages);
    syncMessages(prev =>
      convertMessagesArray(
        messages.map(item => ({
          ...prev[item.id],
          ...item,
        })),
      ),
    );
    setMessagesQuery(prev => ({
      ...prev,
      [channelId]: _.uniq([...(prev[channelId] || []), ...newMessageIds]),
    }));
  });
  // await sleep(1.5);
  return {
    channel,
    messages,
  };
};

interface IRequestFileParams {
  file_id: string;
}

export const requestFile = async (
  params: IRequestFileParams,
  messageId?: string,
) => {
  const {data} = await Fetch.postWithToken<{file: RawAttachmentFile}>(
    '@true/m/ajax/api/message/file/get',
    params,
  );

  if (messageId && data.file) {
    syncMessages(prev => [
      {
        ...prev[messageId],
        attachments: prev[messageId].attachments.map(item => {
          if ((item as any)?.id == params.file_id) return data.file;
          return item;
        }),
      },
    ]);
  }

  return data?.file?.tfile.src;
};

export const getAllImagesFromMessageQuery = (query: string) => {
  const messages = getMessagesByQuery(query);
  let result: any = [];
  for (let i = 0; i < messages.length; i++) {
    const message = getMessages(messages[i]);
    if (!message) return [];
    message.attachments.map((attachment: any) => {
      if (
        ['file', 'base', 'screenshot', 'upload'].includes(attachment?.metatype)
      ) {
        let url =
          attachment?.tfile.preview ||
          attachment?.tfile.src ||
          attachment?.tfile.thumb ||
          '';
        result.push(attachment?.id);
      }
    });
  }
  return result;
};
type getMessageTypeParam = {
  message?: IMessage | null;
};

const _getMessageType = ({message}: getMessageTypeParam) => {
  if (!message?.subtype) return null;

  if (message.subtype === 'code') return MessageTypeEnum.CODE;
  if (message.subtype === 'formatted') return MessageTypeEnum.FORMATTED;

  if (
    message.subtype?.startsWith('channel') ||
    message.subtype?.startsWith('member') ||
    message.subtype?.startsWith('invitation') ||
    message.subtype?.startsWith('admin') ||
    message.subtype?.startsWith('topic') ||
    message.subtype === 'log2' ||
    message.content?.startsWith('removed the file')
  ) {
    return MessageTypeEnum.SYSTEM;
  }

  if (message.subtype === 'sticker') {
    return MessageTypeEnum.STICKER;
  }

  if (message.intent === 'call') {
    return MessageTypeEnum.CALL;
  }

  if (message.subtype === 'base-request') {
    return MessageTypeEnum.REQUEST;
  }

  if (message.subtype === 'base-task') {
    return MessageTypeEnum.TASK;
  }

  if (message.subtype === 'base-reward') {
    return MessageTypeEnum.REWARD;
  }

  if (message.attachments.length > 0) {
    return MessageTypeEnum.FILE;
  }

  if (message.content.indexOf('This message was removed') >= 0) {
    return MessageTypeEnum.REMOVED_MESSAGE;
  }

  const hasReply = Boolean(message.reply_to?.id);

  if (hasReply) return MessageTypeEnum.TEXT;

  if (/^\(y\)$/i.test(message.content) && !hasReply) {
    return MessageTypeEnum.LIKE;
  }

  if (/^buzz!$/i.test(message.content)) {
    return MessageTypeEnum.BUZZ;
  }

  if (
    /^(?:[\u2700-\u27bf]|(?:\ud83c[\udde6-\uddff]){2}|[\ud800-\udbff][\udc00-\udfff]|[\u0023-\u0039]\ufe0f?\u20e3|\u3299|\u3297|\u303d|\u3030|\u24c2|\ud83c[\udd70-\udd71]|\ud83c[\udd7e-\udd7f]|\ud83c\udd8e|\ud83c[\udd91-\udd9a]|\ud83c[\udde6-\uddff]|[\ud83c[\ude01-\ude02]|\ud83c\ude1a|\ud83c\ude2f|[\ud83c[\ude32-\ude3a]|[\ud83c[\ude50-\ude51]|\u203c|\u2049|[\u25aa-\u25ab]|\u25b6|\u25c0|[\u25fb-\u25fe]|\u00a9|\u00ae|\u2122|\u2139|\ud83c\udc04|[\u2600-\u26FF]|\u2b05|\u2b06|\u2b07|\u2b1b|\u2b1c|\u2b50|\u2b55|\u231a|\u231b|\u2328|\u23cf|[\u23e9-\u23f3]|[\u23f8-\u23fa]|\ud83c\udccf|\u2934|\u2935|[\u2190-\u21ff])$/g.test(
      getMessageDisplayContent({message}),
    )
  ) {
    return MessageTypeEnum.SINGLE_EMOTICON;
  }

  return MessageTypeEnum.TEXT;
};

export const getMessageType = _.memoize(
  _getMessageType,
  ({message}: getMessageTypeParam) => message?.id + '_' + message?.plaintext,
);
export const useMessageType = (
  message: IMessage | undefined,
): MessageTypeEnum | null => {
  return useMemo(() => getMessageType({message}), [message]);
};

export const useMessageFirstAttachment = (
  message?: IMessage | null,
): RawMessageAttachment | null => {
  if (!message || !message.attachments) return null;

  return message.attachments.length ? message.attachments[0] : null;
};

const _getMessageDisplayContent = ({message}: {message: IMessage | string}) => {
  let output;

  if (typeof message === 'object') {
    output = message.content;
  } else {
    output = message;
  }

  /* decode */
  output = decode(output.replace(/<br\/?>/g, '\n'));
  //handle emoji
  output = StringHelper.toEmojiCode(output);
  output = StringHelper.toUnicodeEmoji(output);
  // remove {{@}}
  output = output.replace(/{{(@\w+)}}/gm, '$1');
  output = output.replace(/^: /, '');
  /* remove html tag */
  return StringHelper.stripTags(output);
};

export const getMessageDisplayContent = _.memoize(
  _getMessageDisplayContent,
  ({message}: {message: IMessage | string}) => {
    if (typeof message === 'string') return message;
    return message.id;
  },
);

export const reactMessage = async ({
  message,
  reaction,
}: {
  message: IMessage;
  reaction: ReactionEnum;
}) => {
  /* cache */
  const meId = getMe()?.id || '';

  syncMessages(prev => {
    const myLike = meId + ':' + reaction;
    let prevLikes = [
      myLike,
      ...(prev[message.id.toString()].data?.liked || []),
    ];
    let newLikes: string[] = [];
    let likeMap: {[id: string]: number} = {};
    for (let item of prevLikes) {
      if (!likeMap[item]) {
        newLikes.push(item);
      }
      likeMap[item] = 1;
    }

    let prevReactions = [
      {user_id: meId, reaction},
      ...(prev[message.id.toString()].reactions || []),
    ];
    let newReactions: any[] = [];
    let reactionMap: {[id: string]: number} = {};

    for (let item of prevReactions) {
      if (!reactionMap[item.user_id]) {
        newReactions.push(item);
      }

      reactionMap[item.user_id] = 1;
    }

    return [
      convertMessage(
        {
          ...prev[message.id],
          data: {
            liked: newLikes,
            likes: (prev[message.id].data.likes || 0) + 1,
            comments: prev[message.id].data.comments,
          },
          reactions: newReactions,
        },
        meId,
      ),
    ];
  });

  const {
    data: {origin},
  } = await Fetch.postWithToken<{origin: IMessage}>(
    '@true/m/ajax/api/like/reaction',
    {
      hid: message.hid,
      token: message.token,
      reaction,
    },
  );
  const _message = convertMessage(origin);
  // batch(() => {
  //   syncMessages([_message]);
  // });

  return origin;
};

export const removeMessage = async ({message}: {message: IMessage}) => {
  if (message.isTemporaryMessage) {
    return deleteMessages([message]);
  }
  try {
    // This response nothing, so no need to update, the socket take care of it.
    await Fetch.postWithToken('@true/m/ajax/api/message/message/remove', {
      msgid: message.id,
    });
  } catch (error: any) {
    SimpleToast.show(error.toString());
  }
  return;
};

export const bookmarkMessage = async ({
  messageId,
  channelId,
}: {
  messageId: string;
  channelId: string;
}) => {
  try {
    const {
      data: {msg},
    } = await Fetch.postWithToken<{
      msg: IMessage;
    }>('@true/m/ajax/api/message/message/bookmark', {
      msgid: messageId,
      id: channelId,
    });
    return {
      message: msg,
    };
  } catch (error: any) {
    SimpleToast.show(error.toString());
  }
  return;
};

export const pinMessage = async ({
  messageId,
  channelId,
}: {
  messageId: string;
  channelId: string;
}) => {
  const {
    data: {msg},
  } = await Fetch.postWithToken<{
    msg: IMessage;
  }>('@true/m/ajax/api/message/message/pin', {
    msgid: messageId,
    id: channelId,
  });

  setMessagesQuery(prev => {
    const currentPins = prev[`pins_${channelId}`] || [];
    const messageIdExists = currentPins?.includes(messageId);

    let newPins;
    if (messageIdExists) {
      // MessageId exists, so we remove it
      newPins = currentPins.filter(item => item !== messageId);
    } else {
      // MessageId doesn't exist, so we add it
      newPins = [messageId, ...currentPins];
    }

    return {
      ...prev,
      [`pins_${channelId}`]: newPins,
    };
  });

  return {
    message: msg,
  };
};

export const fetchBookmarksMessages = async ({
  channelId,
  keyword = '',
}: {
  channelId: string;
  keyword: string;
}) => {
  const {
    data: {bookmarks},
  } = await Fetch.postWithToken<{
    bookmarks: IMessage[];
  }>('@true/m/ajax/api/channel/messages/bookmarks', {
    id: channelId,
    q: keyword,
  });

  const query = savedMessagesQueryBuilder({
    query: keyword,
    channelId: channelId,
  });
  syncMessages(convertMessagesArray(bookmarks));
  setMessagesQuery(prev => ({
    ...prev,
    [query]: bookmarks?.map(item => item.id.toString()),
  }));
  return {
    messages: bookmarks,
  };
};

export const fetchChannelFiles = async ({
  channelId,
  lastId,
  q,
}: {
  channelId: string;
  lastId?: string;
  q?: string;
}) => {
  const params = {
    id: channelId,
    last_id: lastId,
  };

  if (q) {
    // @ts-ignore
    params.q = q;
  }

  const {
    data: {files},
  } = await Fetch.postWithToken<{files: any[]}>(
    '@true/m/ajax/api/channel/messages/files',
    params,
  );
  return files;
};

export const savedMessagesQueryBuilder = ({
  channelId,
  query,
}: {
  channelId: string;
  query: string;
}) => {
  return `save?id=${channelId}&q=${query}`;
};

export const fetchChannelPhotos = async ({
  channelId,
  lastId,
  q,
  topicId,
}: {
  channelId: string;
  lastId?: string;
  q?: string;
  topicId?: string;
}) => {
  const params = {
    id: channelId,
    last_id: lastId,
    topic_id: topicId,
  };

  if (q) {
    // @ts-ignore
    params.q = q;
  }

  const {
    data: {photos},
  } = await Fetch.postWithToken<{photos: any[]}>(
    '@true/m/ajax/api/channel/messages/photos',
    params,
  );

  return photos;
};

export * from './sendFunctions';
