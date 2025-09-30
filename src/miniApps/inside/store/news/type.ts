export interface IArticle {
  id: string;
  name: string;
  image: string;
  notify: number;
  notify_email: number;
  disable_comment: number;
  data: Data;
  seens: number[];
  since: number;
  last_update: number;
  system_id: number;
  hid: string;
  type: string;
  token: string;
  reactions: any[];
  files: any[];
  status: number;
  starred: number;
  user_id: number;
  category_id: number;
  link: string;
  content: string;
  raw_content: string;
  stats: Stats;
  comments: any[];
  managed: number;
}

export interface Data {
  notify: number;
  notify_email: number;
  published_at: number;
  disable_comment: number;
}

export interface Stats {
  comments: number;
  likes: number;
}
