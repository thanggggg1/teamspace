import {IReaction, IStats} from '@inside/store/updates/type';

export interface ILetter {
  id: number;
  metatype: string;
  user_id: number;
  status: number;
  name: string;
  content: string;
  files: any[];
  seens: number[];
  update_id: number;
  since: number;
  last_update: number;
  followers: number[];
  disable_comment: number;
  published_at: number;
  notify: number;
  notify_email: number;
  link: string;
  hid: string;
  token: string;
  image: string;
  type: 'companyletters';
  reactions: IReaction[];
  stats: IStats;
  managed: number;
}
export interface ICreateLetter {
  id?: number;
  image?: string;
  name: string;
  content: string;
  files?: any;
  draft?: number;
  notify?: number;
  notify_email?: number;
  disable_comment?: number;
}
export const initCreateLetter: ICreateLetter = {
  name: '',
  content: '',
};
