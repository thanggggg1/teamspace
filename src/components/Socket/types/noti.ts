import { IMessage } from "@/store/messages";
import { IChannel } from "@/store/channels";

export interface IExtData {
  is_chat: number
  time: number
  type: string
  url: string
  user_id: number;
  username: string;
  message: IMessage;
  channel: IChannel;
}
