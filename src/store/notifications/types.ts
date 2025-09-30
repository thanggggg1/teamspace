export interface INotification {
  id: number
  user_id: number
  thread: string
  metatype: string
  intent: string
  image: string
  title: string
  body: string
  link: string
  glink: string
  data: string
  lasts: string
  last_seen: number
  last_clicked: number
  token: string
  since: number
  last_update: number
  priority: number
  mentioned: number
  appkey: string
  system_id: number
}

export interface INotificationLast {
  last_update: number; // in microseconds
  since: number; // in microseconds
  title: string;
}

