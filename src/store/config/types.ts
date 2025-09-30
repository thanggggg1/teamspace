export interface ISystemConfig {
  app_user: IAppUser
  sysconfig: ISysconfig
}

export interface IAppUser {
  id: number
  user_id: number
  last_channels: any[]
  fav_channels: string[]
  data: Data
  config: Config
  since: number
  last_update: number
  system_id: number
  hid: string
  token: string
  type: string
  panel: Panel
}

export interface ISysconfig {
  id: number
  roles: any[]
  since: number
  last_update: number
  system_id: number
  secret_message: any
  secret_session: any
  create_channel: CreateChannel
  message: Message
}


interface Data {}

interface Config {}

interface Panel {}

interface CreateChannel {
  standard: string
  company: string
  cross_company: string
}

interface Message {
  edit: number
  remove: number
}
