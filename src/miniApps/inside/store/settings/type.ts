export interface ISetting {
  appuser: IAppuser;
  darkmode: number;
  sysinfo: ISystemInfo;
}

export interface IAppuser {
  id: number;
  darkmode: number;
  config: Config;
  channels: any[];
  favs: any[];
  unlisted: any[];
  saved: ISaved[];
  data: Data;
  user_id: number;
  since: number;
  last_update: number;
  system_id: number;
  hid: string;
  token: string;
  type: string;
  cover: string;
}

interface Config {}

interface ISaved {
  id: number;
  name: string;
  type: string;
  hid: string;
  since: number;
  user_id: number;
  saved_at: number;
  metatype: string;
  content: string;
}

interface Data {}

export interface ISystemInfo {
  id: number;
  hid: string;
  image: string;
  logo: string;
  founded: number;
  address: string;
  root_network_id: string;
  name: string;
  title: string;
  mission: string;
  vision: string;
  config: Config2;
  ceo_letter: any;
  core_values: CoreValue[];
  cods: any;
  awards: Awards;
  anns: any[];
  dates: any[];
}

interface Config2 {
  mv_sticky: number;
  create_core_value: EPermissionChannels;
  create_core_value_extra: string;
  create_channel: EPermissionChannels;
  create_company_channel: EPermissionChannels;
  create_channel_extra: string;
  create_company_channel_extra: string;
  create_letter: EPermissionChannels;
  create_letter_extra: string;
  ceo_letter: string;
}

interface CoreValue {
  id: number;
  name: string;
  user_id: number;
  since: number;
  link: string;
}

interface Awards {}

export enum EPermissionChannels {
  EVERYONE = 'everyone',
  ADMIN = 'admin',
  OWNER = 'owner',
}
