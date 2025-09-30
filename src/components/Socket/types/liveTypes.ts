/* -- live_socket -- */
export interface IUSER_ONLINE {
  id: number;
}

export type IUSER_OFLLINE = IUSER_ONLINE

export interface INOTIFICATION {
  __state: string
  id: string
  type: string
  intent: string
  appkey: string
  priority: number
  mentions: any[]
  mention_flag: number
  image: string
  title: string
  titles: Titles
  body: string
  bodies: any[]
  link: string
  since: number
  data: Data
  extra: Extra
  work: number
  thread_hash: string
  user: User
  notis_id: number
}

export interface Titles {}

export interface Data {}

export interface Extra {
  event: string
  data: Data2
}

export interface Data2 {
  id: string
  hid: string
  user_id: number
  username: string
  gavatar: string
  since: number
  title: string
  content: string
  stats: Stats
  token: string
  liked: number
  reactions: any[]
  attachment: any
  type: string
  metatype: string
  origin_hid: string
  extra: any
  origin: Origin
}

export interface Stats {
  likes: number
  comments: number
}

export interface Origin {
  id: number
  type: string
  hid: string
  token: string
  stats: Stats2
}

export interface Stats2 {
  comments: number
}

export interface User {
  id: number
  user_id: number
  system_id: number
  devices: Device[]
  lang: string
  __existed: number
  last_seen: number
  notis_id: number
  num_notis: number
  num_reminders: number
}

export interface Device {
  id: string
  name: string
  metatype: any
  token: string
  os: string
  version: string
  uuid: string
  data: any
  since: number
  last_update: number
}
