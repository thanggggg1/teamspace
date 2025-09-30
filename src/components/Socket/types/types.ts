export interface ICHANNEL_USER_ACTIVE {
  channel_id: number;
  user_id: number;
}

export interface ICHANNEL {
  intent: string;
  data: any;
  channel: Channel;
  channel_id: number;
  system_id: number;
}

export interface IMESSAGE_UPDATED {
  message: Message;
  channel: Channel;
  inspect: Inspect2;
  notis: Notis;
  seens: number[];
  actives: number[];
  notis_opt: string;
  update: {intent?: string};
}

export type IMESSAGE_RECEIVED = IMESSAGE_UPDATED;

export interface ITYPINGS {
  channel_id: string;
  users: {
    id: number;
    topic_id: number;
    ts: number;
  }[];
}

/* -- emit ms socket interface -- */
export type ICHANNEL_TOPIC = number;
export type ICHANNEL_ACTIVE = string | 0;

export interface ICHANNELS_GET {
  ids: number[];
}

export type IIMTYPING =
  | {
      channel_id: string;
      topic_id: number;
    }
  | 0;

export interface ICHANNEL_SEENS {
  channel_id: number;
  // channel_token: string;
}

export interface INOTIFICATION_MARK_READ {
  notis_id: number;
}

export interface INOTIFICATIONS_GET {
  last_update: number;
  tab: string;
}

export interface ISYSTEM_GETONLNE {
  id: number;
  last_active: number;
}

interface Message {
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
  plaintext: string;
  attachments: any[];
  bookmarked: string;
  channel_id: number;
  topic_id: string;
  reactions: any[];
  followers: number[];
  reply_to: ReplyTo;
  stats: Stats;
  since: string;
  state: string;
  is_videocall: number;
  channel_image: string;
  pin?: any;
  __tags: any[];
  __tagby: string;
}

interface User {
  id: number;
  username: string;
  gavatar: string;
  export: Export;
}

interface Export {}

interface Data {}

interface ReplyTo {}

interface Stats {
  comments: number;
}

interface Channel {
  hid: string;
  token: string;
  metatype: string;
  subtype: string;
  teams: any[];
  followers: number[];
  user_id: number;
  system_id: number;
  last_update: number;
  since: number;
  config: Config;
  invites: any[];
  bg: Bg;
  stats: Stats2;
  content: string;
  admins: number[];
  admin_mode: number;
  admin_only: number;
  closed: number;
  id: string;
  name: string;
  image: string;
  notis_opt: string;
  managed: number;
  labels: any[];
  inspect: Inspect;
  unread_count: number;
}

interface Config {
  mam: number;
  restricted_pin: number;
  restricted_tag_all: number;
  group_files: number;
  block_delete: number;
  editable: number;
  admin_mode: number;
  admin_only: number;
}

interface Bg {
  status: number;
  blur: number;
  dark: number;
  image: number;
}

interface Stats2 {
  topics: number;
  files: number;
  messages: number;
}

interface Inspect {
  online: number;
  active: number;
  push: number;
  notis: number;
  counting: number;
}

interface Inspect2 {
  online: number;
  active: number;
  push: number;
  notis: number;
  counting: number;
}

interface Notis {
  image: string;
  title: string;
  content: string;
  link: string;
  real_content: string;
}
