import {IReaction, IStats} from '@inside/store/updates/type';

export interface ICoreValue {
  id: number;
  metatype: string;
  user_id: number;
  status: number;
  name: string;
  content: string;
  image: string;
  icon: string;
  seens: number[];
  followers: number[];
  update_id: number;
  since: number;
  last_update: number;
  type: string;
  hid: string;
  token: string;
  reactions: IReaction[];
  files: any[];
  link: string;
  notify: number;
  notify_email: number;
  disable_comment: number;
  published_at: any;
  stats: IStats;
}
export interface ICreateCoreValue {
  id?: number;
  image?: string;
  name: string;
  content: string;
  files?: any;
  draft?: number;
  notify?: number;
  notify_email?: number;
  disable_comment?: number;
  icon?: any;
}
export const initCreateCoreValue: ICreateCoreValue = {
  name: '',
  content: '',
};
