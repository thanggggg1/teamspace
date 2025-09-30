import {IReaction} from '@inside/store/updates/type';

export interface ITopic {
  id: string;
  name: string;
  content: string;
  metatype: 'topic';
  username: string;
  followers: number[];
  channel_id: number;
  since: number;
  last_update: number;
  user_id: number;
  seens: number[];
  link: string;
  files: any[];
  reactions: IReaction[];
  hid: string;
  token: string;
  type: 'topics';
  privacy: number;
  stats: any;
  liked: number;
}
export interface ICreateTopic {
  id?: string;
  name: string;
  content: string;
  channel_id: number;
  followers?: number[];
  privacy?: number;
  'file[]'?: any;
}
export const initCreateTopic: ICreateTopic = {
  name: '',
  content: '',
  channel_id: 0,
};
