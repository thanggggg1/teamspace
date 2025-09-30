import { ICreateEvent } from "@inside/store/events/type";
export enum ETypeChannel {
  COMPANY = 'company',
  TEAM = 'team'
}
export interface IConfigChannel{
  mam:number,
  leave:number,
  pin:number,
  required_review:number,
  post_sla:boolean,
  restricted_posting:number,
  restricted_tagall:number,
  delete_post:number,
  schedule_post:number,
  announcement_email:number,
  praise_email:number,
  announcement_extra:any[],
  announcement_restricted:number,
  praise_extra:any[],
  praise_restricted:number,
  topic_extra:any[],
  topic_restricted:number,
  event_extra:any[],
  event_restricted:number
}

export interface IChannel {
  id:number,
  hid:string,
  type:string,
  name:string,
  user_id:number,
  username:string,
  metatype:string,
  path:string,
  image:string,
  content:string,
  config:IConfigChannel,
  token:string,
  status:number,
  owners:number[],
  followers:number[],
  pins:number[],
  system_id:number,
  since:number,
  icon:string,
  invites:string[],
  num_reviews:number,
  reviews:any[]
}
export interface ICreateChannel {
  path:string,
  metatype:ETypeChannel,
  name:string;
  owners?:string;
  content?:string;
  followers?:string;
}
export const initCreateChannel:ICreateChannel = {
  path:'',
  metatype:ETypeChannel.COMPANY,
  name:'',
  owners:''
}

