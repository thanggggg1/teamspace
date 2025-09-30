import {Core, Fetch, FileType, getMe, interactManager} from '@true/core';
import {IMessage, MessageLoadStatus} from '@/store/messages/types';
import {
  CACHED_FILES_QUERY,
  getMessages,
  getMessagesByQuery,
  setMessagesQuery,
  syncMessages,
} from '@/store/messages/index';
import {ILatest} from '@/store/channels';
import moment from 'moment';
import {convertMessage} from '@/store/messages/functions';
import {RawAttachmentFile} from '@/global';

interface ISendMessageParams {
  channel_id: string | number;
  topic_id?: string | number;
  content: string;
  type: 'text' | 'sticker' | 'files';
  reply_to?: string;
}

let INDEX = -1;

export const sendMessage = async (
  params: ISendMessageParams,
  isLimited?: boolean,
) => {
  INDEX++;
  const cachedId = 'cached_' + INDEX;
  /* send cached message */
  cacheMessage({
    cachedMessage: cache_message({id: cachedId, ...params}),
    isLimited,
  });

  try {
    const {data} = await Fetch.postWithToken<{
      msg: IMessage;
    }>(`@${Core.systemPath}/m/ajax/api/message/message/save`, params);

    if (data.msg) {
      syncCachedMessage({
        cachedId,
        message: data.msg,
      });
    }
  } catch (e) {
    /* remove cache if error */
    handleErrorMessage({
      cachedId,
      channel_id: params.channel_id,
    });
    return e;
  }
};

interface IUploadFileParams {
  channel_id: string | number;
  topic_id?: string | number;
  file: FileType[];
}

export const uploadFile = async (
  params: IUploadFileParams,
  isLimited?: boolean,
) => {
  let cachedIds: string[] = [];

  for (let _file of params.file) {
    INDEX++;
    cachedIds.push('cached_' + INDEX);
  }

  for (let index = 0; index < cachedIds.length; index++) {
    const cachedId = cachedIds[index];
    /* send cached message */
    cacheMessage({
      cachedMessage: cache_message({
        id: cachedId,
        content: '',
        channel_id: params.channel_id,
        type: 'files',
        attachments: [params.file[index]],
      }),
      isFile: true,
      isLimited: isLimited,
    });
  }

  try {
    const {data} = await Fetch.postWithToken<{code: number}>(
      `@${Core.systemPath}/m/ajax/api/message/file/upload`,
      {...params, dnd: 1},
    );
    syncMessages(prev => {
      return cachedIds.map(cachedId => ({
        ...prev[cachedId],
        loadStatus: MessageLoadStatus.SENT,
      }));
    });
  } catch (e) {
    for (let cachedId of cachedIds) {
      handleErrorMessage({
        cachedId,
        channel_id: params.channel_id,
        isFile: true,
      });
    }
    return e;
  }
};

export const cache_message = ({
  id,
  content,
  channel_id,
  topic_id,
  type,
  reply_to,
  attachments = [],
}: ISendMessageParams & {id: string; attachments?: FileType[]}): IMessage => {
  const _type = () => {
    if (type == 'text') return 'message';
    if (type == 'files') return 'messages';
    return type;
  };

  const _metatype = () => {
    if (type == 'text' || type == 'sticker') return 'message';
    if (type == 'files') return 'attachments';
  };

  const replyMessage = reply_to ? getMessages(reply_to) : undefined;

  return {
    id: id,
    metatype: _metatype(),
    reply_to: {
      id: reply_to || '',
      content: replyMessage?.content,
      user_id: replyMessage?.user_id,
    },
    user_id: getMe()?.id || '',
    plaintext:
      content.trim().replace(/{{@(?<username>.*?)}}/g, '@$<username>') || '',
    reactions: [],
    hid: 'hNew',
    attachments: cached_attachments(attachments),
    followers: [getMe()?.id || ''],
    stats: {
      comments: 0,
    },
    user: {
      export: {},
      id: getMe()?.id || '',
      gavatar: getMe()?.gavatar || '',
      username: getMe()?.username || '',
    },
    type: _type(),
    data: {
      reply_to: {
        id: reply_to || '',
        content: replyMessage?.content,
        user_id: replyMessage?.user_id,
      },
    },
    token: 'tokenNew',
    subtype: type,
    topic_id: topic_id || 0,
    channel_id: channel_id,
    since: moment().unix(),
    content: content.trim(),
    bookmarked: 0,
    loadStatus: MessageLoadStatus.SENDING,
  } as unknown as IMessage;
};

const cached_attachments = (attachments: FileType[]): RawAttachmentFile[] => {
  return attachments.map(item => {
    const extArr = item.name?.split('.') || [];
    const ext = extArr[extArr.length - 1];

    const isImage = item.type?.indexOf('image') !== -1 ? 1 : 0;

    return {
      id: 'cached_file_id',
      user_id: 'cached_user_id',
      name: item.name,
      type: 'channelfiles',
      metatype: 'upload',
      topic_id: '0',
      tfile: {
        uuid: 'cached_uuid',
        name: item.name,
        type: item.type,
        ext: ext,
        dimension: isImage ? [item.width, item.height] : [],
        size: item.size,
        is_image: isImage,
        secured: 1,
        preview: item.uri,
        src: item.uri,
        thumb: item.uri,
      },
    };
  }) as any[];
};

interface ISendFormattedParams {
  channel_id: string;
  content: string;
  topic_id?: string;
}

export const sendFormatted = async (params: ISendFormattedParams) => {
  const {data} = await Fetch.postWithToken<{}>(
    `@${Core.systemPath}/m/ajax/api/message/message/v2`,
    {...params, subtype: 'formatted'},
  );
  return data;
};

export const convertLastSeen = (message: IMessage) => {
  return {
    message_id: message?.id,
    username: message?.user?.username,
    content: (!message?.attachments?.length ? ': ' : '') + message?.plaintext,
    type: message?.type,
    user_id: message?.user_id,
    topic_id: message?.topic_id,
    since: message?.since,
    bot: message?.__bot ? message?.user?.user_export : undefined,
  } as ILatest;
};

const cacheMessage = ({
  cachedMessage,
  isFile,
  isLimited,
}: {
  cachedMessage: IMessage;
  isFile?: boolean;
  isLimited?: boolean;
}) => {
  // CACHED_MESSAGE_SIZE.current[cachedMessage.channel_id] =
  //   (CACHED_MESSAGE_SIZE.current[cachedMessage.channel_id] || 0) + 1;

  if (isFile)
    CACHED_FILES_QUERY.current = {
      ...CACHED_FILES_QUERY.current,
      [cachedMessage.channel_id]: [
        cachedMessage.id,
        ...(CACHED_FILES_QUERY.current?.[cachedMessage.channel_id] || []),
      ],
    };

  interactManager(() => {
    syncMessages([convertMessage(cachedMessage)]);
    setMessagesQuery(prev => {
      const newList = [
        cachedMessage.id,
        ...(prev?.[cachedMessage.channel_id] || []),
      ];
      return {
        ...prev,
        [cachedMessage.channel_id]: isLimited ? newList.slice(0, 40) : newList,
      };
    });
  }, 1);
};

export const syncCachedMessage = ({
  cachedId,
  message,
  isFile,
  isLimited,
}: {
  cachedId?: string;
  message: IMessage;
  isFile?: boolean;
  isLimited?: boolean;
}) => {
  // if (CACHED_MESSAGE_SIZE.current[message.channel_id] > 0)
  //   interactManager(() => {
  //     CACHED_MESSAGE_SIZE.current[message.channel_id]--;
  //   }, 10);

  if (isFile) {
    let newCachedList = [
      ...(CACHED_FILES_QUERY.current?.[message.channel_id] || []),
    ];
    let newList = [...getMessagesByQuery(message.channel_id)];

    const lastCachedId = newCachedList.pop();
    const lastCachedIndex = newList.indexOf(lastCachedId || '');

    CACHED_FILES_QUERY.current = {
      ...CACHED_FILES_QUERY.current,
      [message.channel_id]: newCachedList,
    };

    syncMessages([{...convertMessage(message), isFromMobile: 1}]);

    newList[lastCachedIndex] = message.id;
    setMessagesQuery(prev => {
      return {
        ...prev,
        [message.channel_id]: isLimited ? newList.slice(0, 40) : newList,
      };
    });
    return;
  }

  if (!cachedId) return;

  syncMessages(prev => [
    {
      ...prev[cachedId],
      loadStatus: MessageLoadStatus.SENT,
    },
    {...convertMessage(message), isFromMobile: 1},
  ]);

  setMessagesQuery(prev => {
    const newList = [...(prev?.[message.channel_id] || [])];
    const cachedIndex = newList.indexOf(cachedId || '');
    newList[cachedIndex] = message.id;

    return {
      ...prev,
      [message.channel_id]: isLimited ? newList.slice(0, 40) : newList,
    };
  });
};

const handleErrorMessage = ({
  cachedId,
  channel_id,
  isFile,
}: {
  cachedId: string;
  channel_id: string | number;
  isFile?: boolean;
}) => {
  // if (CACHED_MESSAGE_SIZE.current[channel_id] > 0)
  // interactManager(() => {
  //   CACHED_MESSAGE_SIZE.current[channel_id]--;
  // }, 10);

  if (isFile) {
    let newCachedList = [...(CACHED_FILES_QUERY.current?.[channel_id] || [])];
    newCachedList.pop();

    CACHED_FILES_QUERY.current = {
      ...CACHED_FILES_QUERY.current,
      [channel_id]: newCachedList,
    };
  }

  syncMessages(prev => [
    {
      ...prev[cachedId],
      loadStatus: MessageLoadStatus.FAILED,
    },
  ]);
};
