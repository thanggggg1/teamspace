import {FileType} from '@true/core';

export interface ICreateChannelParams {
  name: string;
  metatype: string;
  followers?: string[];
  file: FileType | null;
  folder_id?: string | number;
  content?: string;
  admin_mode?: number;
  admins?: string[];
  mam?: number;
  restricted_pin: number;
  restricted_tag_all: number;
  block_delete: number;
  editable: number;
  grace_edit: number;
  grace_delete: number;
  guests?: number;
}

export interface IChannel {
  hid: string;
  token: string;
  metatype: EChannelType;
  subtype: string;
  teams: any[];
  followers: number[];
  user_id: number;
  system_id: number;
  last_update: number;
  since: number;
  config: IConfig;
  invites: IInvite[];
  bg: IBg;
  stats: IStats;
  content: string;
  admins: any[];
  admin_mode: number;
  admin_only: number;
  closed: number;
  id: string;
  name: string;
  image: string;
  notis_opt: string;
  managed: number;
  labels: any[];
  latest: ILatest;
  apps: any;
  cached_topics: any[];
  seens?: number[];
  unread_count?: number;
  starred?: 1 | 0;
}

export interface IInvite {
  id: string | number;
  invited_by: string | number;
  since: number;
}

interface IConfig {
  mam: number;
  restricted_pin: number;
  restricted_tag_all: number;
  group_files: number;
  block_delete: number;
  editable: number;
  admin_mode: number;
  admin_only: number;
  guest: number;
  grace_delete: number;
  grace_edit: number;
  closed?: number;
}

interface IBg {
  status: number;
  blur: number;
  dark: number;
  image: number;
}

interface IStats {
  topics: number;
  files: number;
  messages: number;
}

export interface ILatest {
  message_id: string;
  user_id: number;
  username: string;
  content: string;
  type: string;
  topic_id?: string;
  since: number;
  bot?: {
    name: string;
    username: string;
    instant: number;
    image: string;
  };
}

export enum EChannelType {
  peer = 'peer',
  channel = 'channel',
  forum = 'forum',
  stack = 'stack',
  company = 'company',
  group = 'group',
}

export enum EManageChannel {
  CLOSE = 'close',
  REOPEN = 'open',
  REMOVE = 'remove',
  LEAVE = 'leave',
}
export interface RawTopic {
  channel_id: string;
  emoji?: any;
  followers: string[];
  id: string;
  name: string;
  restricted: string;
  system_id: string;
  latest: {
    content: string;
    message_id: string;
    since: number;
    topic_id: string;
    type: string;
    user_id: string;
    username: string;
  };
}
export const fakeTopic = {
  channel_id: '',
  emoji: '',
  followers: [],
  id: '',
  name: '',
  restricted: '',
  system_id: '',
  latest: {
    content: '',
    message_id: '',
    since: 0,
    topic_id: '',
    type: '',
    user_id: '',
    username: '',
  },
};
