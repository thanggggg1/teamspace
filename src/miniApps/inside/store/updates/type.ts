import {ReactionEnum} from '@inside/utils/helper';
import {IAttachmentFile} from '@inside/components/AttachmentFile/type';

export interface IStats {
  comments: number;
  likes: number;
}
export enum EOrderUpdate {
  UPDATE = 'updated',
  CREATED = 'created',
}
export interface IReaction {
  user_id: string;
  reaction: ReactionEnum;
}
export interface IPost {
  id: number;
  hid: string;
  token: string;
  image: string;
  type: string;
  user_id: number;
  username: string;
  channel_id: number;
  name: string;
  files: IAttachmentFile[];
  pinned: 0 | 1;
  metatype:
    | 'update'
    | 'styled'
    | 'welcome'
    | 'idea'
    | 'announcement'
    | 'external';
  status: number;
  followers: number[];
  editor: any;
  seens: number[];
  reactions: IReaction[];
  keywords: string;
  link: string;
  since: number;
  last_update: number;
  system_id: number;
  content: string;
  truetype: string;
  payload: any;
  attachment: any;
  gavatar: string;
  stats: IStats;
  actions: any[];
  cached_link: any;
  slogs: any;
}
export interface ICreatePost {
  id?: number | string;
  channel_id: number;
  metatype:
    | 'update'
    | 'styled'
    | 'welcome'
    | 'idea'
    | 'announcement'
    | 'external';
  content: string;
  'file[]'?: any;
  schedule?: number;
  schedule_date?: number;
  schedule_shift?: string;
  name: string;
  usernames?: string;
  image?: string;
  pinned?: 0 | 1;
  notify_email?: string;
  'image-color'?: string;
  'image-type'?: string;
  'image-bg'?: string;
  'image-opacity'?: number;
  'image-percent'?: number;
}
export interface IEditPost extends ICreatePost {
  id: number;
}
export const initParamCreatePost: ICreatePost = {
  channel_id: 0,
  metatype: 'update',
  content: '',
  name: '',
  'image-color': '',
  'image-type': 'image',
  'image-bg': '',
  'image-opacity': 1,
  'image-percent': 100,
};
export interface ICreatePoll {
  id?: string;
  name: string;
  channel_id: number;
  multi: boolean;
  has_etime: boolean;
  has_stime: boolean;
  with_other?: boolean;
  etime: number;
  stime: number;
  allow_update: boolean;
  allow_added: boolean;
  has_limit: boolean;
  limited_answers: number;
  options?: any;
}
export const initParamCreatePoll: ICreatePoll = {
  channel_id: 0,
  name: '',
  multi: false,
  has_etime: false,
  has_stime: false,
  etime: 0,
  stime: 0,
  allow_update: false,
  allow_added: false,
  has_limit: false,
  limited_answers: 3,
};

export interface IOptionPoll {
  id: string;
  name: string;
  content: string;
  since: number;
  user_id: number;
  metatype: string;
}
export interface IVotedPoll {
  user_id: number;
  since: number;
  votes: string[];
  note: string;
}
export interface IPollConfig {
  allow_added: 0 | 1;
  allow_update: 0 | 1;
  etime: number;
  has_etime: 0 | 1;
  has_limit: 0 | 1;
  has_stime: 0 | 1;
  limited_answers: number;
  multi: 0 | 1;
  stime: 0 | 1;
  with_other: 0 | 1;
}
export interface IPoll {
  id: number;
  name: string;
  content: string;
  user_id: number;
  channel_id: number;
  cached_options: IOptionPoll[];
  cached_votes: {
    any: IVotedPoll;
  };
  update_id: number;
  followers: number[];
  config: IPollConfig;
  last_update: number;
  since: number;
  type: 'polls';
  hid: string;
  token: string;
  link: string;
  reactions: IReaction[];
  unfollowers: number[];
  stats: IStats;
}

export interface IPollPost {
  id: number;
  hid: string;
  token: string;
  image: string;
  type: string;
  user_id: number;
  username: string;
  channel_id: number;
  name: string;
  files: IAttachmentFile[];
  pinned: 0 | 1;
  metatype: 'resource';
  status: number;
  followers: number[];
  editor: any;
  seens: number[];
  reactions: IReaction[];
  keywords: string;
  link: string;
  since: number;
  last_update: number;
  system_id: number;
  content: string;
  truetype: 'polls';
  payload: any;
  attachment: IPoll;
  gavatar: string;
  stats: IStats;
  actions: any[];
  cached_link: any;
  slogs: any;
}

export enum ETypeUpdate {
  UPDATE = 'update',
  STYLED = 'styled',
  WELCOME = 'welcome',
  TOPIC = 'topics',
  IDEA = 'idea',
  ANNOUNCEMENT = 'announcement',
  EXTERNAL = 'external',
  POLL = 'polls',
  EVENT = 'events',
  COMPANY_LETTER = 'companyletters',
  CORE_VALUE = 'companycorevalues',
}
