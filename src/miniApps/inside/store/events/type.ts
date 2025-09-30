import {IReaction} from '@inside/store/updates/type';

export interface IEvent {
  id: number;
  name: string;
  content: string;
  cover: any;
  time: number;
  address: string;
  user_id: number;
  hid: string;
  token: string;
  type: string;
  reactions: IReaction[];
  files: any[];
  link: string;
  followers: number[];
  attendees: number[];
  invites: number[];
  owners: string[];
  update_id: number;
  channel_id: number;
  since: number;
  data: any;
  privacy: number;
  config: any;
  stats: any;
  acl: any;
}
export interface ICreateEvent {
  id?: number;
  channel_id: number;
  guests?: string;
  owners?: string;
  content?: string;
  name: string;
  'time-time': string;
  address?: string;
  privacy?: 1 | 0;
  added_by_guests?: 1 | 0;
  'file[]'?: any; //base64
  'time-date': string;
  'cover-color'?: string;
  'cover-type'?: 'image' | 'template' | '';
  'cover-bg'?: string;
  'cover-opacity'?: number;
  'cover-percent'?: number;
}

export const initCreateEvent: ICreateEvent = {
  channel_id: 0,
  name: '',
  'time-time': '',
  'time-date': '',
  owners: '',
  guests: '',
  added_by_guests: 1,
  privacy: 0,
  'cover-type': 'image',
  'cover-bg': '',
  'cover-opacity': 1,
  'cover-percent': 100,
};
