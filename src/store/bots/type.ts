export interface IRequestChannelBot {
  id: string;
  name: string;
  metatype: string;
  visible: string;
  username: string;
  image: string;
  content: string;
  context_url: any;
  cached_commands: CachedCommand[];
  since: number;
  linked_at: number;
}

export interface IChannelBot {
  metatype: string;
  visible: string;
  username: string;
  image: string;
  context_url: any;
  since: number;
  linked_at: number;
  id: number;
  name: string;
  content: string;
  bot_id: string;
  params: IBotParam[];
  optionals: IBotParam[];
}

interface CachedCommand {
  id: number;
  name: string;
  content: string;
  bot_id: string;
  params: IBotParam[];
  optionals: any[];
}

export interface IBotParam {
  key: string;
  type: 'text' | 'user' | 'users' | 'context' | 'number' | 'select';
  explain: string;
}


export interface IBotContext {
  [keyName: string]: (IBotContextTemplate|string)[];
}

export interface IBotContextTemplate {
  id: number
  user_id: number
  name: string
  code: string
  design: Design
  config: Config
  data: Data
  since: number
  last_update: number
  system_id: number
  hid: string
  image: string
}

interface Design {
  width: number
  height: number
  background: Background
  frames: Frame[]
}

interface Background {
  type: string
  static_value: string
}

interface Frame {
  id: string
  type: string
  metatype: string
  code: string
  width: number
  height: number
  left: number
  top: number
  scale_x?: number
  scale_y?: number
  angle: number
  coords: Coords
  formatting: Formatting
  value?: string
  static_value?: string
}

interface Coords {
  bl: Bl
  br: Br
  tl: Tl
  tr: Tr
}

interface Bl {
  x: number
  y: number
}

interface Br {
  x: number
  y: number
}

interface Tl {
  x: number
  y: number
}

interface Tr {
  x: number
  y: number
}

interface Formatting {
  color: string
  font_family: string
  font_size: any
  line_height: any
  font_weight: string
  text_align: string
  italic: number
  underline: number
}

interface Config {}

interface Data {}

