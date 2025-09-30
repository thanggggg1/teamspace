import {createArrayRealm} from '@true/core';
import {IMessage} from '@/store/messages/types';
import {create} from 'zustand';

export const [
  useMessages,
  getMessages,
  useMessagesByQuery,
  getMessagesByQuery,
  syncMessages,
  setMessagesQuery,
  deleteMessages,
  deleteMessageQueries,
  resetMessages,
] = createArrayRealm<IMessage>('message', ['id']);

export const useChannelSeensStore = create<{channelSeen: number[]}>(() => ({
  channelSeen: [],
}));

export const CACHED_FILES_QUERY: {current: {[channelId: string]: string[]}} = {
  current: {},
};

export const CACHED_MESSAGE_SIZE: {current: {[channelId: string]: number}} = {
  current: {},
};

export * from './types';
