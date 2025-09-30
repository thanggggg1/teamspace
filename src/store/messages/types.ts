import {
  ChatMessagePosition,
  RawAttachmentBaseVideo,
  RawAttachmentFile,
  RawAttachmentLink,
  RawAttachmentLocation,
  RawAttachmentPoll,
  RawBlock,
} from '@/global';
import {EReaction, IReaction} from '@true/core';

export interface IMessage {
  id: string;
  token: string;
  hid: string;
  user_id: number;
  user: User;
  type: string;
  metatype: string;
  subtype: string;
  data: Data;
  content: string;
  intent?: string;
  plaintext: string;
  attachments: RawMessageAttachment[];
  bookmarked: number;
  channel_id: string;
  topic_id?: string;
  loadStatus: MessageLoadStatus;
  reactions: IReaction[];
  followers: number[];
  reply_to?: ReplyTo;
  stats: Stats;
  messengerType: MessageTypeEnum | string;
  since: number;
  pin?: RawPin;
  position: ChatMessagePosition; // only on mobile
  displayContent: string; // only on mobile
  uploadProgress?: string; // only on mobile
  isTemporaryMessage?: boolean; // only on mobile
  isFromMobile?: 1 | 0;
  isAnimating?: 1 | 0;
  __bot?: 1 | 0;
}

export interface User {
  user_export?: {
    id: number;
    image: string;
    name: string;
    username: string;
  };
  export: Record<string, unknown>;
  gavatar: string;
  id: string;
  username: string;
  name?: string;
}

export interface Export {}

export interface Data {
  liked?: string[];
  likes?: number;
  comments?: number;
  original_channel?: OriginalChannel;
  original_msg?: OriginalMsg;
  original_ts?: number;
}

interface OriginalChannel {
  id: number;
  metatype: string;
  type: string;
  link: string;
  name: string;
}

export interface OriginalMsg {
  id: number;
  user_id: number;
  type: string;
  link: string;
  system_id: number;
}

export interface Reaction {
  user_id: string;
  reaction: EReaction;
}

export interface ReplyTo {
  id?: string;
  content?: string;
  name?: string;
  user_id?: string;
}

export interface Stats {
  comments: number;
}
export type RawMessageAttachment =
  | RawAttachmentFile
  | RawBlock
  | RawAttachmentLink
  | RawAttachmentLocation
  | RawAttachmentPoll
  | RawAttachmentBaseVideo;
export enum MessageLoadStatus {
  DEFAULT = -1,
  FAILED = 0,
  SENDING = 1,
  SENT = 2,
}
export enum MessageTypeEnum {
  CODE = 'code',
  FORMATTED = 'formatted',
  LIKE = 'like',
  BUZZ = 'buzz',
  STICKER = 'sticker',
  FILE = 'file',
  SINGLE_EMOTICON = 'singleEmoticon',
  SYSTEM = 'system',
  CALL = 'call',
  TEXT = 'text',
  REMOVED_MESSAGE = 'removedMessage',
  LINK = 'link',
  REQUEST = 'request',
  TASK = 'task',
  REWARD = 'reward',
}
export interface RawPin {
  id: string;
  pin_by: string;
  pin_since: number;
  topic_id: string;
}
