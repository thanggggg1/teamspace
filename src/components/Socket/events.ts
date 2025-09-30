export enum EMS_ON {
  MESSAGE_UPDATED = 'message.updated',
  MESSAGE_RECEIVED = 'message.received',
  MESSAGE_DELETED = 'message.deleted',
  TYPINGS = 'typings',
  CHANNEL = 'channel',
  CHANNEL_REMOVED = 'channel.removed',
  CHANNEL_CLOSED = 'channel.closed',
  CHANNEL_OPENED = 'channel.opened',
  CHANNEL_USER_ACTIVE = 'channel.user.active',
  CHANNEL_SEENS = 'channel.seens',
}

export enum EMS_EMIT {
  IMTYPING = 'imtyping',
  CHANNEL_SEENS = 'channel.seens',
  CHANNEL_ACTIVE = 'channel.active',
  CHANNELS_GET = 'channels.get',
  CHANNEL_TOPIC = 'channel_topic',
}

export enum ELIVE_ON {
  REMINDER = 'reminder',
  SERVER_REMINDER_REMOVE = 'server.reminder.remove',
  NOTIFICATION = 'notification',
  COUNTER = 'counter',
  IMBUSY = 'imbusy',
  NOBOX = 'nobox',
  USER_OFFLINE = 'user.offline',
  USER_ONLINE = 'user.online',
  LIVECHAT_MSG = 'livechat.msg',
}

export enum ELIVE_EMIT {
  NOTIFICATION_GET = 'notifications.get',
  JUSTME = 'justme',
  UPDATE = 'update',
  P2P = 'p2p',
  CUSTOM_ROOM = 'custom.room',
  LIVECHAT_MSG = 'livechat.msg',
  MARK_READ = 'notifications/mark.read',
  SYSTEM_GETONLINE = "system.getonline"
}
