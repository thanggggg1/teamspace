import _ from 'lodash';
import {
  IMessage,
  MessageLoadStatus,
  MessageTypeEnum,
} from '@/store/messages/types';
import {ChatMessagePosition} from '@/global';

const now = Date.now();

export const fakeMessage: IMessage = {
  followers: [],
  messengerType: '',
  attachments: [],
  content: '',
  hid: _.random(0, 10000000000).toString(32),
  loadStatus: MessageLoadStatus.DEFAULT,
  metatype: 'message',
  plaintext: '',
  reactions: [],
  subtype: '',
  token: _.random().toString(32),
  id: (-_.random(0, 10000000000)).toString(),
  since: Math.floor(now / 1000),
  intent: '',
  position: ChatMessagePosition.RIGHT,
  user: {
    export: {},
    gavatar: '',
    id: '0',
    name: '',
    username: '',
  },
  user_id: 0,
  type: MessageTypeEnum.TEXT,
  data: {
    liked: [],
    likes: 0,
    comments: 0,
  },
  channel_id: '',
  bookmarked: 0,
  stats: {
    comments: 0,
  },
  displayContent: '',
};

export default fakeMessage;
